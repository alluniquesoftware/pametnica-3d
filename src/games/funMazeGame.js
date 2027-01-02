/**
 * ЗАБАВА — Лавиринти: 4 нивоа × 5 лавирината (укупно 20 прича)
 * - Ниво 1 (Лако), Ниво 2 (Средње), Ниво 3 (Теже), Ниво 4 (Мајстор)
 * - Прича изнад табле + иконица на улазу и излазу + гласовно читање приче
 * - Управљање прстом, мишем, 3Д стрелицама и тастатуром без треперења
 */

import {
  MAZE_LEVELS,
  MAZE_STORIES,
  WALL_TOP,
  WALL_RIGHT,
  WALL_BOTTOM,
  WALL_LEFT,
  buildMazeGrid,
  findShortestPath
} from '../data/mazesData.js?v=6';
import { renderKidsIcon, getKidsIconCanvasImage } from '../data/iconPack.js?v=14';
import { appState } from '../core/state.js?v=11';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { confetti3d } from '../effects/confetti3d.js';
import { escapeHtml, showToast, showLevelUpOfferModal, spawnFloatingScore } from '../core/ui.js';

export function mountFunMazeGame(container, { onBackHome, embeddedInFunHub = false } = {}) {
  const solvedStart = appState.data.progress.mazeSolvedIds || [];
  const firstUnsolved = MAZE_STORIES.find((m) => !solvedStart.includes(m.id)) || MAZE_STORIES[0];

  let currentLevel = firstUnsolved.level;
  let indexInLevel = Math.max(
    0,
    MAZE_STORIES.filter((m) => m.level === currentLevel).findIndex((m) => m.id === firstUnsolved.id)
  );

  let maze = firstUnsolved;
  let walls = [];
  let player = { x: 0, y: 0 };
  let trail = [{ x: 0, y: 0 }];
  let hintPath = [];
  let solvedNow = false;
  let dragging = false;
  let destroyed = false;
  let firstRender = true;
  let offeredLevels = new Set();

  let cellSize = 44;
  let padX = 24;
  let padY = 18;

  let canvasEl = null;
  let ctx = null;
  let keyHandler = null;
  let resizeHandler = null;

  let currentSeed = firstUnsolved.seed;

  function getMazesForLevel(lvl) {
    return MAZE_STORIES.filter((m) => m.level === lvl);
  }

  function generateFreshMazeLayout(targetMaze, prevKey = null) {
    let bestWalls = null;
    let bestSeed = currentSeed;
    let bestPathLen = -1;

    for (let attempt = 0; attempt < 8; attempt++) {
      const candidateSeed =
        ((Math.floor(Math.random() * 2147483000) + 1) ^ ((Date.now() + attempt * 9973) & 0x7fffffff)) >>> 0 ||
        (attempt + 77);
      if (candidateSeed === currentSeed) continue;
      const candidateWalls = buildMazeGrid(targetMaze.cols, targetMaze.rows, candidateSeed, targetMaze.extraOpenings);
      const path = findShortestPath(candidateWalls, 0, 0, targetMaze.cols - 1, targetMaze.rows - 1);
      if (!path || path.length < 4) continue;
      if (prevKey && JSON.stringify(candidateWalls) === prevKey) continue;
      if (path.length > bestPathLen) {
        bestPathLen = path.length;
        bestWalls = candidateWalls;
        bestSeed = candidateSeed;
      }
      if (path.length >= targetMaze.cols + targetMaze.rows) break;
    }

    if (bestWalls) {
      return { seed: bestSeed, walls: bestWalls };
    }
    return {
      seed: targetMaze.seed,
      walls: buildMazeGrid(targetMaze.cols, targetMaze.rows, targetMaze.seed, targetMaze.extraOpenings)
    };
  }

  function loadMaze(lvl, idx = 0) {
    speechEngine.stop();
    currentLevel = Math.min(4, Math.max(1, lvl));
    const list = getMazesForLevel(currentLevel);
    indexInLevel = ((idx % list.length) + list.length) % list.length;
    maze = list[indexInLevel];
    const fresh = generateFreshMazeLayout(maze);
    currentSeed = fresh.seed;
    walls = fresh.walls;
    player = { x: 0, y: 0 };
    trail = [{ x: 0, y: 0 }];
    hintPath = [];
    solvedNow = false;
    dragging = false;
    renderView();
  }

  function resetPlayerToStart() {
    player = { x: 0, y: 0 };
    trail = [{ x: 0, y: 0 }];
    hintPath = [];
    solvedNow = false;
    dragging = false;
    const winSlot = container.querySelector('#maze-win-slot');
    if (winSlot) winSlot.innerHTML = '';
    drawCanvas();
  }

  function shuffleCurrentMazeLayout() {
    const prevKey = JSON.stringify(walls);
    const fresh = generateFreshMazeLayout(maze, prevKey);
    currentSeed = fresh.seed;
    walls = fresh.walls;
    resetPlayerToStart();
    showToast('Нови облик лавиринта је спреман! Иста прича, потпуно нов пут.', {
      type: 'info',
      icon: '🔀',
      duration: 2200
    });
  }

  function goToNextMaze() {
    const list = getMazesForLevel(currentLevel);
    if (indexInLevel + 1 < list.length) {
      loadMaze(currentLevel, indexInLevel + 1);
    } else if (currentLevel < 4) {
      loadMaze(currentLevel + 1, 0);
    } else {
      loadMaze(1, 0);
    }
  }

  function goToPrevMaze() {
    const list = getMazesForLevel(currentLevel);
    if (indexInLevel > 0) {
      loadMaze(currentLevel, indexInLevel - 1);
    } else if (currentLevel > 1) {
      const prevList = getMazesForLevel(currentLevel - 1);
      loadMaze(currentLevel - 1, prevList.length - 1);
    } else {
      loadMaze(currentLevel, list.length - 1);
    }
  }

  function canMoveDir(x, y, dx, dy) {
    const w = walls[y]?.[x];
    if (w === undefined) return false;
    if (dx === 0 && dy === -1) return (w & WALL_TOP) === 0;
    if (dx === 1 && dy === 0) return (w & WALL_RIGHT) === 0;
    if (dx === 0 && dy === 1) return (w & WALL_BOTTOM) === 0;
    if (dx === -1 && dy === 0) return (w & WALL_LEFT) === 0;
    return false;
  }

  function stepToCell(nx, ny, playStepSound = true) {
    if (solvedNow || destroyed) return false;
    if (nx < 0 || nx >= maze.cols || ny < 0 || ny >= maze.rows) return false;
    const dx = nx - player.x;
    const dy = ny - player.y;
    if (Math.abs(dx) + Math.abs(dy) !== 1) return false;
    if (!canMoveDir(player.x, player.y, dx, dy)) return false;

    player = { x: nx, y: ny };
    hintPath = [];

    const prevIdx = trail.length >= 2 ? trail.length - 2 : -1;
    if (prevIdx >= 0 && trail[prevIdx].x === nx && trail[prevIdx].y === ny) {
      trail.pop();
    } else {
      trail.push({ x: nx, y: ny });
    }

    if (playStepSound) soundEngine.click();
    drawCanvas();

    if (nx === maze.cols - 1 && ny === maze.rows - 1) {
      handleMazeCompleted();
    }
    return true;
  }

  function moveByDelta(dx, dy) {
    if (solvedNow || destroyed) return;
    const moved = stepToCell(player.x + dx, player.y + dy, true);
    if (!moved) {
      soundEngine.wrong();
    }
  }

  function handleMazeCompleted() {
    solvedNow = true;
    dragging = false;
    const isFirstTime = appState.markMazeSolved(maze.id);
    const basePts = 15 + currentLevel * 10; // Ниво 1: +25, Ниво 2: +35, Ниво 3: +45, Ниво 4: +55!
    const pts = isFirstTime ? basePts : 10;
    appState.addScore(pts);
    if (isFirstTime) appState.addStars(currentLevel >= 3 ? 3 : 2);

    soundEngine.win();
    confetti3d.celebrationRain();
    spawnFloatingScore(`+${pts} 🏆`, canvasEl, isFirstTime ? 'bonus' : 'good');
    showToast(`Браво! ${maze.startLabel} је стигао/ла до циља (${maze.endLabel})!`, {
      type: 'success',
      icon: maze.endIcon
    });

    updateMazeProgressDom();

    const list = getMazesForLevel(currentLevel);
    const solvedIds = appState.data.progress.mazeSolvedIds || [];
    const solvedInLevel = list.filter((m) => solvedIds.includes(m.id)).length;
    const finishedWholeLevel = currentLevel < 4 && solvedInLevel >= list.length && !offeredLevels.has(currentLevel + 1);

    const bannerWrap = container.querySelector('#maze-win-slot');
    if (bannerWrap) {
      const nextBtnLabel =
        indexInLevel + 1 < list.length
          ? 'Следећи лавиринт →'
          : currentLevel < 4
            ? `Пређи на Ниво ${currentLevel + 1} →`
            : 'Поново од Нивоа 1 →';

      bannerWrap.innerHTML = `
        <div class="maze-win-banner">
          <span>🎉 <strong>Одлично!</strong> ${escapeHtml(maze.startLabel)} ${maze.startIcon} → ${maze.endIcon} ${escapeHtml(maze.endLabel)}!</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-maze-replay-win" style="padding:8px 14px;font-size:14px;">↻ Поново</button>
            <button type="button" class="btn-3d btn-3d-mint" id="btn-maze-next-win" style="padding:8px 16px;font-size:14px;">${nextBtnLabel}</button>
          </div>
        </div>
      `;
      bannerWrap.querySelector('#btn-maze-replay-win')?.addEventListener('click', () => {
        soundEngine.click();
        loadMaze(currentLevel, indexInLevel);
      });
      bannerWrap.querySelector('#btn-maze-next-win')?.addEventListener('click', () => {
        soundEngine.click();
        goToNextMaze();
      });
    }

    if (finishedWholeLevel) {
      const nextLvl = currentLevel + 1;
      offeredLevels.add(nextLvl);
      setTimeout(async () => {
        if (destroyed) return;
        soundEngine.levelUp();
        const nextMeta = MAZE_LEVELS.find((l) => l.level === nextLvl);
        const goNext = await showLevelUpOfferModal({
          title: `Сјајно! Завршен је Ниво ${currentLevel}!`,
          message: `Решио/ла си свих 5 лавирината на Нивоу ${currentLevel}. Желиш ли да пређеш на тежи Ниво ${nextLvl} (${nextMeta?.desc || ''})?`,
          nextLabel: `Пређи на Ниво ${nextLvl} →`,
          stayLabel: `Остани на Нивоу ${currentLevel}`
        });
        if (!destroyed && goNext) {
          loadMaze(nextLvl, 0);
        }
      }, 950);
    }
  }

  function updateMazeProgressDom() {
    const solvedIds = appState.data.progress.mazeSolvedIds || [];
    const list = getMazesForLevel(currentLevel);
    const solvedInLevel = list.filter((m) => solvedIds.includes(m.id)).length;
    const totalSolved = MAZE_STORIES.filter((m) => solvedIds.includes(m.id)).length;
    const pct = Math.round((solvedInLevel / list.length) * 100);

    const lbl = container.querySelector('#maze-progress-label');
    const fill = container.querySelector('#maze-progress-fill');
    const totalChip = container.querySelector('#maze-total-chip');
    if (lbl) lbl.textContent = `Ниво ${currentLevel}: решено ${solvedInLevel} / ${list.length}`;
    if (fill) fill.style.width = `${pct}%`;
    if (totalChip) totalChip.textContent = `🧭 Укупно: ${totalSolved} / ${MAZE_STORIES.length}`;

    container.querySelectorAll('.maze-num-pill[data-maze-idx]').forEach((pill) => {
      const idx = Number(pill.dataset.mazeIdx);
      const item = list[idx];
      if (!item) return;
      const isSolved = solvedIds.includes(item.id);
      pill.classList.toggle('solved', isSolved);
      pill.innerHTML = `${item.number}${isSolved ? ' ✓' : ''}`;
    });

    container.querySelectorAll('.level-pill[data-maze-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.mazeLevel);
      const lvlItems = getMazesForLevel(lvl);
      const lvlSolved = lvlItems.filter((m) => solvedIds.includes(m.id)).length;
      const cntEl = pill.querySelector('.maze-lvl-cnt');
      if (cntEl) cntEl.textContent = `${lvlSolved}/${lvlItems.length}`;
    });
  }

  // === Прорачун величине и цртање 3Д лавиринта на Canvas-у ===
  function layoutCanvas() {
    if (!canvasEl) return;
    const stageWrap = canvasEl.parentElement;
    const availW = Math.min(600, Math.max(280, (stageWrap?.clientWidth || 440) - 8));
    padX = Math.max(18, Math.round(availW * 0.05));
    padY = 16;
    const rawCell = Math.floor((availW - padX * 2) / maze.cols);
    cellSize = Math.max(22, Math.min(52, rawCell));

    const cssW = maze.cols * cellSize + padX * 2;
    const cssH = maze.rows * cellSize + padY * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasEl.style.width = `${cssW}px`;
    canvasEl.style.height = `${cssH}px`;
    canvasEl.width = Math.round(cssW * dpr);
    canvasEl.height = Math.round(cssH * dpr);

    ctx = canvasEl.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCanvas();
  }

  function cellCenter(x, y) {
    return {
      cx: padX + x * cellSize + cellSize / 2,
      cy: padY + y * cellSize + cellSize / 2
    };
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function drawCanvas() {
    if (!ctx || !canvasEl) return;
    const cssW = maze.cols * cellSize + padX * 2;
    const cssH = maze.rows * cellSize + padY * 2;
    const gridW = maze.cols * cellSize;
    const gridH = maze.rows * cellSize;

    ctx.clearRect(0, 0, cssW, cssH);

    drawRoundedRect(ctx, padX - 5, padY - 5, gridW + 10, gridH + 10, 16);
    ctx.fillStyle = maze.theme.bg;
    ctx.fill();

    ctx.strokeStyle = 'rgba(36, 48, 74, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 1; x < maze.cols; x++) {
      ctx.beginPath();
      ctx.moveTo(padX + x * cellSize, padY);
      ctx.lineTo(padX + x * cellSize, padY + gridH);
      ctx.stroke();
    }
    for (let y = 1; y < maze.rows; y++) {
      ctx.beginPath();
      ctx.moveTo(padX, padY + y * cellSize);
      ctx.lineTo(padX + gridW, padY + y * cellSize);
      ctx.stroke();
    }

    drawRoundedRect(ctx, padX + 2, padY + 2, cellSize - 4, cellSize - 4, 8);
    ctx.fillStyle = 'rgba(36, 196, 142, 0.22)';
    ctx.fill();

    drawRoundedRect(
      ctx,
      padX + (maze.cols - 1) * cellSize + 2,
      padY + (maze.rows - 1) * cellSize + 2,
      cellSize - 4,
      cellSize - 4,
      8
    );
    ctx.fillStyle = 'rgba(255, 185, 48, 0.36)';
    ctx.fill();

    ctx.fillStyle = '#16A34A';
    ctx.font = `900 ${Math.max(11, Math.round(cellSize * 0.36))}px Nunito, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('➜', padX / 2 - 1, padY + cellSize / 2);

    ctx.fillStyle = '#D68A00';
    ctx.fillText('➜', padX + gridW + padX / 2 + 1, padY + (maze.rows - 1) * cellSize + cellSize / 2);

    if (hintPath.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#FFB930';
      ctx.lineWidth = Math.max(4, cellSize * 0.14);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      hintPath.forEach((pt, idx) => {
        const { cx, cy } = cellCenter(pt.x, pt.y);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      ctx.restore();
    }

    if (trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = maze.theme.trail;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = Math.max(5, cellSize * 0.22);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      trail.forEach((pt, idx) => {
        const { cx, cy } = cellCenter(pt.x, pt.y);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      ctx.restore();
    }

    const wallWidth = Math.max(3.5, Math.min(6, Math.round(cellSize * 0.13)));

    const drawAllWallSegments = (offsetY, color) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = wallWidth;
      ctx.lineCap = 'round';
      ctx.beginPath();

      for (let y = 0; y < maze.rows; y++) {
        for (let x = 0; x < maze.cols; x++) {
          const w = walls[y][x];
          const x0 = padX + x * cellSize;
          const y0 = padY + y * cellSize + offsetY;
          const x1 = x0 + cellSize;
          const y1 = y0 + cellSize;

          if (w & WALL_TOP) {
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y0);
          }
          if ((w & WALL_LEFT) && !(x === 0 && y === 0)) {
            ctx.moveTo(x0, y0);
            ctx.lineTo(x0, y1);
          }
          if ((w & WALL_RIGHT) && !(x === maze.cols - 1 && y === maze.rows - 1)) {
            ctx.moveTo(x1, y0);
            ctx.lineTo(x1, y1);
          }
          if (w & WALL_BOTTOM) {
            ctx.moveTo(x0, y1);
            ctx.lineTo(x1, y1);
          }
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    drawAllWallSegments(2.5, maze.theme.wallShadow);
    drawAllWallSegments(0, maze.theme.wall);

    const drawCellIcon = (emoji, cx, cy, size) => {
      const img = getKidsIconCanvasImage(emoji, () => {
        if (!destroyed) drawCanvas();
      });
      if (img) {
        ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
      } else {
        ctx.font = `${Math.max(15, Math.round(size * 0.82))}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(emoji, cx, cy + 1);
      }
    };

    const goalPos = cellCenter(maze.cols - 1, maze.rows - 1);
    const iconDrawSize = Math.max(18, Math.round(cellSize * 0.72));
    if (!solvedNow) {
      drawCellIcon(maze.endIcon, goalPos.cx, goalPos.cy, iconDrawSize);
    }

    const pPos = cellCenter(player.x, player.y);
    ctx.beginPath();
    ctx.arc(pPos.cx, pPos.cy, cellSize * 0.41, 0, Math.PI * 2);
    ctx.fillStyle = solvedNow ? '#DFF9EF' : '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = solvedNow ? '#24C48E' : maze.theme.wall;
    ctx.stroke();

    drawCellIcon(solvedNow ? maze.endIcon : maze.startIcon, pPos.cx, pPos.cy, Math.max(16, Math.round(cellSize * 0.66)));
  }

  function pointerToCell(clientX, clientY) {
    if (!canvasEl) return null;
    const rect = canvasEl.getBoundingClientRect();
    const lx = clientX - rect.left - padX;
    const ly = clientY - rect.top - padY;
    const cx = Math.floor(lx / cellSize);
    const cy = Math.floor(ly / cellSize);
    if (cx < 0 || cx >= maze.cols || cy < 0 || cy >= maze.rows) return null;
    return { x: cx, y: cy };
  }

  function tryMoveTowardCell(target, isDrag = false) {
    if (!target || solvedNow) return;
    if (target.x === player.x && target.y === player.y) return;

    const dist = Math.abs(target.x - player.x) + Math.abs(target.y - player.y);
    if (dist === 1) {
      stepToCell(target.x, target.y, true);
      return;
    }

    // Ограничење: кликом или превлачењем може се направити највише 2 корака одједном
    // (да се не би једним кликом решило пола лавиринта!)
    const path = findShortestPath(walls, player.x, player.y, target.x, target.y);
    const maxSteps = 2;
    if (path.length >= 2 && path.length - 1 <= maxSteps) {
      for (let i = 1; i < path.length; i++) {
        stepToCell(path[i].x, path[i].y, i === path.length - 1);
        if (solvedNow) break;
      }
      return;
    }

    if (!isDrag && dist > maxSteps) {
      // Дозволи највише 2 корака само у правој, отвореној линији ка месту клика (без скретања и ауто-решавања!)
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const stepX = Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) : 0;
      const stepY = Math.abs(dy) > Math.abs(dx) ? Math.sign(dy) : 0;
      let movedCount = 0;
      for (let s = 0; s < maxSteps; s++) {
        if (stepToCell(player.x + stepX, player.y + stepY, s === 0)) {
          movedCount++;
          if (solvedNow) break;
        } else {
          break;
        }
      }
      if (movedCount === 0) {
        soundEngine.wrong();
      }
    }
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;
    const solvedIds = appState.data.progress.mazeSolvedIds || [];

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-title-group">
            ${embeddedInFunHub ? '' : `<button type="button" class="btn-game-menu" id="btn-game-back-menu">🏠 МЕНИ</button>`}
            <div class="game-title-icon" style="background:var(--berry-soft);box-shadow:0 4px 0 #F2B5D3;" aria-hidden="true">${renderKidsIcon('ui_maze', 'title-svg-icon')}</div>
            <div>
              <h1>Лавиринти</h1>
              <p class="game-subtitle">4 нивоа по 5 лавирината • Свако учитавање даје потпуно нов облик лавиринта!</p>
            </div>
          </div>

          <div class="level-pills" role="tablist" aria-label="Нивои лавирината">
            ${MAZE_LEVELS.map((m) => {
              const items = getMazesForLevel(m.level);
              const done = items.filter((x) => solvedIds.includes(x.id)).length;
              const isActive = m.level === currentLevel;
              return `
                <button
                  type="button"
                  class="level-pill ${isActive ? 'active' : ''}"
                  data-maze-level="${m.level}"
                  aria-selected="${isActive}"
                >
                  <span class="maze-lvl-icon">${done === items.length ? '🏆' : '🧭'}</span>
                  <span>${m.title} (${m.desc})</span>
                  <span class="maze-lvl-cnt" style="opacity:0.85;font-size:12px;">${done}/${items.length}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="maze-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="maze-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="maze-total-chip"></span>
        </div>

        <div class="maze-selector-row" id="maze-selector-row" role="tablist" aria-label="Лавиринти у нивоу"></div>

        <div class="game-stage">
          <div class="maze-story-card" id="maze-story-card">
            <div class="maze-story-icons" id="maze-story-icons" aria-hidden="true"></div>
            <p class="maze-story-text" id="maze-story-text"></p>
            <div class="audio-controls-bar">
              <button type="button" class="btn-audio-3d" id="btn-maze-read-story">🔊 Прочитај причу</button>
              <button type="button" class="btn-audio-3d btn-audio-spell" id="btn-maze-hint">💡 Путоказ (3 корака)</button>
            </div>
          </div>

          <div id="maze-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

          <div class="maze-play-layout">
            <div class="maze-board-wrap">
              <canvas id="maze-canvas" class="maze-canvas" aria-label="Лавиринт"></canvas>
            </div>

            <div class="maze-dpad-panel" aria-label="Стрелице за кретање">
              <div class="maze-dpad-title">КРЕТАЊЕ</div>
              <p class="maze-controls-guide">
                Крећи се кликом на <strong>стрелице испод</strong>, помоћу <strong>стрелица на тастатури</strong> (или W A S D), или <strong>кликом / превлачењем</strong> по лавиринту (до 2 корака по клику).
              </p>
              <div class="maze-dpad-grid">
                <div></div>
                <button type="button" class="dpad-btn" data-dir="up" aria-label="Горе">${renderKidsIcon('arrow_up', 'dpad-arrow-svg')}</button>
                <div></div>
                <button type="button" class="dpad-btn" data-dir="left" aria-label="Лево">${renderKidsIcon('arrow_left', 'dpad-arrow-svg')}</button>
                <button type="button" class="dpad-btn dpad-center" id="btn-maze-dpad-reset" aria-label="Почетак" title="Врати на улаз">${renderKidsIcon('ui_reset', 'dpad-arrow-svg')}</button>
                <button type="button" class="dpad-btn" data-dir="right" aria-label="Десно">${renderKidsIcon('arrow_right', 'dpad-arrow-svg')}</button>
                <div></div>
                <button type="button" class="dpad-btn" data-dir="down" aria-label="Доле">${renderKidsIcon('arrow_down', 'dpad-arrow-svg')}</button>
                <div></div>
              </div>
            </div>
          </div>

          <div class="game-tools-row">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-maze-reset">↻ Од почетка</button>
            <button type="button" class="btn-3d" id="btn-maze-shuffle" title="Иста прича, потпуно нов распоред путања!">🔀 Нови облик</button>
          </div>

          <nav class="game-nav-dock" aria-label="Претходни и следећи лавиринт">
            <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-maze-prev">
              ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
              <span>Претходни</span>
            </button>
            <span class="nav-dock-counter" id="maze-nav-counter"></span>
            <button type="button" class="nav-dock-btn nav-dock-next" id="btn-maze-next">
              <span>Следећи лавиринт</span>
              ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
            </button>
          </nav>
        </div>
      </section>
    `;

    canvasEl = container.querySelector('#maze-canvas');

    canvasEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      if (canvasEl.setPointerCapture) {
        try { canvasEl.setPointerCapture(e.pointerId); } catch {}
      }
      const cell = pointerToCell(e.clientX, e.clientY);
      tryMoveTowardCell(cell, false);
    });

    canvasEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      e.preventDefault();
      const cell = pointerToCell(e.clientX, e.clientY);
      tryMoveTowardCell(cell, true);
    });

    const stopDrag = () => { dragging = false; };
    canvasEl.addEventListener('pointerup', stopDrag);
    canvasEl.addEventListener('pointercancel', stopDrag);

    container.querySelectorAll('.dpad-btn[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = btn.dataset.dir;
        if (d === 'up') moveByDelta(0, -1);
        if (d === 'down') moveByDelta(0, 1);
        if (d === 'left') moveByDelta(-1, 0);
        if (d === 'right') moveByDelta(1, 0);
      });
    });

    container.querySelector('#btn-maze-dpad-reset')?.addEventListener('click', () => {
      soundEngine.click();
      resetPlayerToStart();
    });

    container.querySelectorAll('.level-pill[data-maze-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.mazeLevel);
        if (lvl === currentLevel) return;
        soundEngine.click();
        const sIds = appState.data.progress.mazeSolvedIds || [];
        const items = getMazesForLevel(lvl);
        const firstNew = items.findIndex((x) => !sIds.includes(x.id));
        loadMaze(lvl, firstNew >= 0 ? firstNew : 0);
      });
    });

    const readStoryBtn = container.querySelector('#btn-maze-read-story');
    if (readStoryBtn) {
      readStoryBtn.addEventListener('click', () => {
        if (readStoryBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(maze.story, {
          onStateChange: (active) => {
            readStoryBtn.classList.toggle('is-speaking', active);
            readStoryBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај причу';
          }
        });
      });
    }

    const hintBtn = container.querySelector('#btn-maze-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        if (solvedNow) return;
        soundEngine.click();
        const full = findShortestPath(walls, player.x, player.y, maze.cols - 1, maze.rows - 1);
        hintPath = full.slice(0, 4);
        drawCanvas();
      });
    }

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelector('#btn-maze-prev')?.addEventListener('click', () => {
      soundEngine.click();
      goToPrevMaze();
    });
    container.querySelector('#btn-maze-reset')?.addEventListener('click', () => {
      soundEngine.click();
      resetPlayerToStart();
    });
    container.querySelector('#btn-maze-shuffle')?.addEventListener('click', () => {
      soundEngine.click();
      shuffleCurrentMazeLayout();
    });
    container.querySelector('#btn-maze-next')?.addEventListener('click', () => {
      soundEngine.click();
      goToNextMaze();
    });
  }

  function renderView() {
    ensureShell();
    const solvedIds = appState.data.progress.mazeSolvedIds || [];
    const levelList = getMazesForLevel(currentLevel);
    const solvedInLevel = levelList.filter((m) => solvedIds.includes(m.id)).length;
    const totalSolved = MAZE_STORIES.filter((m) => solvedIds.includes(m.id)).length;
    const pct = Math.round((solvedInLevel / levelList.length) * 100);

    // Ажурирај активни ниво и напредак на истој страници без освежавања
    container.querySelectorAll('.level-pill[data-maze-level]').forEach((btn) => {
      const lvl = Number(btn.dataset.mazeLevel);
      const items = getMazesForLevel(lvl);
      const done = items.filter((x) => solvedIds.includes(x.id)).length;
      const isActive = lvl === currentLevel;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      const ic = btn.querySelector('.maze-lvl-icon');
      const cnt = btn.querySelector('.maze-lvl-cnt');
      if (ic) ic.textContent = done === items.length ? '🏆' : '🧭';
      if (cnt) cnt.textContent = `${done}/${items.length}`;
    });

    const lbl = container.querySelector('#maze-progress-label');
    const fill = container.querySelector('#maze-progress-fill');
    const tot = container.querySelector('#maze-total-chip');
    const navCnt = container.querySelector('#maze-nav-counter');
    if (lbl) lbl.textContent = `Ниво ${currentLevel}: решено ${solvedInLevel} / ${levelList.length}`;
    if (fill) fill.style.width = `${pct}%`;
    if (tot) tot.textContent = `🧭 Укупно: ${totalSolved} / ${MAZE_STORIES.length}`;
    if (navCnt) navCnt.textContent = `Лавиринт ${indexInLevel + 1} / ${levelList.length}`;

    const selectorRow = container.querySelector('#maze-selector-row');
    if (selectorRow) {
      selectorRow.innerHTML = levelList.map((m, idx) => {
        const isSolved = solvedIds.includes(m.id);
        const isActive = idx === indexInLevel;
        return `
          <button
            type="button"
            class="maze-num-pill ${isActive ? 'active' : ''} ${isSolved ? 'solved' : ''}"
            data-maze-idx="${idx}"
            title="${escapeHtml(m.title)}"
          >
            ${m.number}${isSolved ? ' ✓' : ''}
          </button>
        `;
      }).join('');
      selectorRow.querySelectorAll('.maze-num-pill[data-maze-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.mazeIdx);
          if (idx === indexInLevel) return;
          soundEngine.click();
          loadMaze(currentLevel, idx);
        });
      });
    }

    const iconsEl = container.querySelector('#maze-story-icons');
    const textEl = container.querySelector('#maze-story-text');
    const winSlot = container.querySelector('#maze-win-slot');
    const readStoryBtn = container.querySelector('#btn-maze-read-story');
    if (iconsEl) {
      iconsEl.innerHTML = `
        <div class="maze-endpoint-badge maze-start-badge">
          ${renderKidsIcon(maze.startIcon, 'maze-ep-svg')}
          <span class="maze-ep-label">УЛАЗ: ${escapeHtml(maze.startLabel)}</span>
        </div>
        <span class="maze-story-arrow">➜</span>
        <div class="maze-endpoint-badge maze-end-badge">
          ${renderKidsIcon(maze.endIcon, 'maze-ep-svg')}
          <span class="maze-ep-label">ИЗЛАЗ: ${escapeHtml(maze.endLabel)}</span>
        </div>
      `;
    }
    if (textEl) textEl.textContent = maze.story;
    if (winSlot) winSlot.innerHTML = '';
    if (readStoryBtn) {
      readStoryBtn.classList.remove('is-speaking');
      readStoryBtn.textContent = '🔊 Прочитај причу';
    }
    if (canvasEl) {
      canvasEl.setAttribute('aria-label', `Лавиринт ${maze.title}`);
      layoutCanvas();
    }
  }

  keyHandler = (e) => {
    if (destroyed || solvedNow) return;
    if (document.getElementById('modal-root') && !document.getElementById('modal-root').classList.contains('hidden')) {
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      moveByDelta(0, -1);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      moveByDelta(0, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      moveByDelta(-1, 0);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      moveByDelta(1, 0);
    }
  };
  window.addEventListener('keydown', keyHandler);

  resizeHandler = () => {
    if (!destroyed) layoutCanvas();
  };
  window.addEventListener('resize', resizeHandler);

  loadMaze(currentLevel, indexInLevel);

  return {
    refresh() {
      if (!destroyed) loadMaze(currentLevel, indexInLevel);
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
      if (keyHandler) window.removeEventListener('keydown', keyHandler);
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
    }
  };
}
