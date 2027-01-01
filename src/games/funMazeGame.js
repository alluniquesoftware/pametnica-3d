/**
 * ЗАБАВА — Први модул: Лавиринти (10 прича за децу од 7–8 година)
 * - Прича изнад лавиринта + гласовно читање приче
 * - Иконица на улазу (која се креће) и иконица на излазу
 * - Ради глатко на телефону (превлачење прстом, додир, 3Д стрелице) и рачунару (миш, стрелице/WASD)
 * - Потпуно без треперења и блинкања
 */

import {
  MAZE_STORIES,
  WALL_TOP,
  WALL_RIGHT,
  WALL_BOTTOM,
  WALL_LEFT,
  buildMazeGrid,
  findShortestPath
} from '../data/mazesData.js';
import { appState } from '../core/state.js';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { confetti3d } from '../effects/confetti3d.js';
import { escapeHtml, showToast, spawnFloatingScore } from '../core/ui.js';

export function mountFunMazeGame(container, { onBackHome } = {}) {
  const solvedStart = appState.data.progress.mazeSolvedIds || [];
  const firstUnsolvedIdx = MAZE_STORIES.findIndex((m) => !solvedStart.includes(m.id));
  let currentIndex = firstUnsolvedIdx >= 0 ? firstUnsolvedIdx : 0;

  let maze = MAZE_STORIES[currentIndex];
  let walls = [];
  let player = { x: 0, y: 0 };
  let trail = [{ x: 0, y: 0 }];
  let hintPath = [];
  let solvedNow = false;
  let dragging = false;
  let destroyed = false;
  let firstRender = true;
  let cellSize = 48;
  let padX = 28;
  let padY = 20;

  let canvasEl = null;
  let ctx = null;
  let keyHandler = null;
  let resizeHandler = null;

  function loadMaze(index) {
    speechEngine.stop();
    currentIndex = ((index % MAZE_STORIES.length) + MAZE_STORIES.length) % MAZE_STORIES.length;
    maze = MAZE_STORIES[currentIndex];
    walls = buildMazeGrid(maze.cols, maze.rows, maze.seed, maze.extraOpenings);
    player = { x: 0, y: 0 };
    trail = [{ x: 0, y: 0 }];
    hintPath = [];
    solvedNow = false;
    dragging = false;
    renderView();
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

    // Ако се дете враћа уназад по свом трагу, уредно скрати траг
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
    const pts = isFirstTime ? 25 : 10;
    appState.addScore(pts);
    if (isFirstTime) appState.addStars(2);

    soundEngine.win();
    confetti3d.celebrationRain();
    spawnFloatingScore(isFirstTime ? '+25 🏆' : '+10 ⭐', canvasEl, isFirstTime ? 'bonus' : 'good');
    showToast(`Браво! ${maze.startLabel} је стигао/ла до циља (${maze.endLabel})!`, {
      type: 'success',
      icon: maze.endIcon
    });

    // Ажурирај пилуле, траку напретка и прикажи миран банер завршетка без блинкања целе стране
    updateMazeProgressDom();
    const bannerWrap = container.querySelector('#maze-win-slot');
    if (bannerWrap) {
      const hasNext = currentIndex < MAZE_STORIES.length - 1;
      bannerWrap.innerHTML = `
        <div class="maze-win-banner">
          <span>🎉 <strong>Одлично!</strong> ${escapeHtml(maze.startLabel)} ${maze.startIcon} → ${maze.endIcon} ${escapeHtml(maze.endLabel)}!</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-maze-replay-win" style="padding:8px 14px;font-size:14px;">↻ Поново</button>
            ${hasNext
              ? `<button type="button" class="btn-3d btn-3d-mint" id="btn-maze-next-win" style="padding:8px 16px;font-size:14px;">Следећи лавиринт →</button>`
              : `<button type="button" class="btn-3d btn-3d-mint" id="btn-maze-next-win" style="padding:8px 16px;font-size:14px;">Од почетка (1) →</button>`
            }
          </div>
        </div>
      `;
      bannerWrap.querySelector('#btn-maze-replay-win')?.addEventListener('click', () => {
        soundEngine.click();
        loadMaze(currentIndex);
      });
      bannerWrap.querySelector('#btn-maze-next-win')?.addEventListener('click', () => {
        soundEngine.click();
        loadMaze(currentIndex + 1);
      });
    }
  }

  function updateMazeProgressDom() {
    const solvedIds = appState.data.progress.mazeSolvedIds || [];
    const solvedCount = MAZE_STORIES.filter((m) => solvedIds.includes(m.id)).length;
    const pct = Math.round((solvedCount / MAZE_STORIES.length) * 100);
    const lbl = container.querySelector('#maze-progress-label');
    const fill = container.querySelector('#maze-progress-fill');
    if (lbl) lbl.textContent = `Решено лавирината: ${solvedCount} / ${MAZE_STORIES.length}`;
    if (fill) fill.style.width = `${pct}%`;

    container.querySelectorAll('.maze-num-pill[data-maze-idx]').forEach((pill) => {
      const idx = Number(pill.dataset.mazeIdx);
      const item = MAZE_STORIES[idx];
      const isSolved = solvedIds.includes(item.id);
      pill.classList.toggle('solved', isSolved);
      pill.innerHTML = `${item.number}${isSolved ? ' ✓' : ''}`;
    });
  }

  // === Прорачун величине и цртање 3Д лавиринта на Canvas-у ===
  function layoutCanvas() {
    if (!canvasEl) return;
    const stageWrap = canvasEl.parentElement;
    const availW = Math.min(540, Math.max(280, (stageWrap?.clientWidth || 420) - 8));
    padX = Math.max(22, Math.round(availW * 0.065));
    padY = 18;
    const rawCell = Math.floor((availW - padX * 2) / maze.cols);
    cellSize = Math.max(30, Math.min(54, rawCell));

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

    // Позадина табле лавиринта
    drawRoundedRect(ctx, padX - 6, padY - 6, gridW + 12, gridH + 12, 18);
    ctx.fillStyle = maze.theme.bg;
    ctx.fill();

    // Дискретна мрежа поља ради лакшег праћења оком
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

    // Ознака поља УЛАЗ (0, 0) и ИЗЛАЗ (cols-1, rows-1)
    drawRoundedRect(ctx, padX + 3, padY + 3, cellSize - 6, cellSize - 6, 10);
    ctx.fillStyle = 'rgba(36, 196, 142, 0.2)';
    ctx.fill();

    drawRoundedRect(
      ctx,
      padX + (maze.cols - 1) * cellSize + 3,
      padY + (maze.rows - 1) * cellSize + 3,
      cellSize - 6,
      cellSize - 6,
      10
    );
    ctx.fillStyle = 'rgba(255, 185, 48, 0.34)';
    ctx.fill();

    // Стрелице улаза и излаза споља
    ctx.fillStyle = '#16A34A';
    ctx.font = `900 ${Math.max(13, Math.round(cellSize * 0.34))}px Nunito, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('➜', padX / 2 - 2, padY + cellSize / 2);

    ctx.fillStyle = '#D68A00';
    ctx.fillText('➜', padX + gridW + padX / 2 + 2, padY + (maze.rows - 1) * cellSize + cellSize / 2);

    // Путоказ (помоћ: наредна 3 корака)
    if (hintPath.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#FFB930';
      ctx.lineWidth = Math.max(5, cellSize * 0.14);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      hintPath.forEach((pt, idx) => {
        const { cx, cy } = cellCenter(pt.x, pt.y);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Траг путање којом дете иде
    if (trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = maze.theme.trail;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = Math.max(7, cellSize * 0.22);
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

    // 3Д зидови лавиринта (прво сенка доле, па главни обојени зид)
    const wallWidth = Math.max(5, Math.round(cellSize * 0.13));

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
          // Остави отворен улаз са леве стране поља (0,0)
          if ((w & WALL_LEFT) && !(x === 0 && y === 0)) {
            ctx.moveTo(x0, y0);
            ctx.lineTo(x0, y1);
          }
          // Остави отворен излаз са десне стране последњег поља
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

    drawAllWallSegments(3, maze.theme.wallShadow);
    drawAllWallSegments(0, maze.theme.wall);

    // Иконица на ИЗЛАЗУ (циљ, нпр. 🧀)
    const goalPos = cellCenter(maze.cols - 1, maze.rows - 1);
    const iconFont = `${Math.round(cellSize * 0.6)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    ctx.font = iconFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (!solvedNow) {
      ctx.fillText(maze.endIcon, goalPos.cx, goalPos.cy + 1);
    }

    // Иконица играча (са улаза, нпр. 🐭) на тренутној позицији
    const pPos = cellCenter(player.x, player.y);
    ctx.beginPath();
    ctx.arc(pPos.cx, pPos.cy, cellSize * 0.37, 0, Math.PI * 2);
    ctx.fillStyle = solvedNow ? '#DFF9EF' : '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = solvedNow ? '#24C48E' : maze.theme.wall;
    ctx.stroke();

    ctx.font = iconFont;
    ctx.fillText(solvedNow ? `${maze.endIcon}` : maze.startIcon, pPos.cx, pPos.cy + 1);
  }

  // === Управљање прстом и мишем директно по лавиринту ===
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

    // Толерантно праћење прста/клика: ако је до 5 отворених корака (или праволинијски ходник), помери глатко!
    const path = findShortestPath(walls, player.x, player.y, target.x, target.y);
    const maxSteps = isDrag ? 4 : 6;
    if (path.length >= 2 && path.length - 1 <= maxSteps) {
      for (let i = 1; i < path.length; i++) {
        stepToCell(path[i].x, path[i].y, i === path.length - 1);
        if (solvedNow) break;
      }
    }
  }

  function renderView() {
    const solvedIds = appState.data.progress.mazeSolvedIds || [];
    const solvedCount = MAZE_STORIES.filter((m) => solvedIds.includes(m.id)).length;
    const pct = Math.round((solvedCount / MAZE_STORIES.length) * 100);
    const enterCls = firstRender ? 'game-view-enter' : '';
    firstRender = false;

    container.innerHTML = `
      <section class="game-view ${enterCls}">
        <div class="game-header-bar">
          <div class="game-title-group">
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">🏠 МЕНИ</button>
            <div class="game-title-icon" style="background:var(--berry-soft);box-shadow:0 4px 0 #F2B5D3;" aria-hidden="true">🎮</div>
            <div>
              <h1>Забава — Лавиринти</h1>
              <p class="game-subtitle">Превлачи прстом, кликћи по путу или користи стрелице да стигнеш до циља!</p>
            </div>
          </div>

          <div class="level-pills" role="tablist" aria-label="Игре у Забави">
            <button type="button" class="level-pill active" aria-selected="true">
              <span>🧭</span>
              <span>Лавиринти (${MAZE_STORIES.length})</span>
            </button>
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="maze-progress-label">Решено лавирината: ${solvedCount} / ${MAZE_STORIES.length}</span>
          <div class="progress-track">
            <div class="progress-fill" id="maze-progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="streak-badge">🧭 Лавиринт ${maze.number} од ${MAZE_STORIES.length}</span>
        </div>

        <!-- Избор 1–10 лавирината -->
        <div class="maze-selector-row" role="tablist" aria-label="Изабери лавиринт">
          ${MAZE_STORIES.map((m, idx) => {
            const isSolved = solvedIds.includes(m.id);
            const isActive = idx === currentIndex;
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
          }).join('')}
        </div>

        <div class="game-stage">
          <!-- Картица приче изнад лавиринта са иконицама улаза и излаза -->
          <div class="maze-story-card">
            <div class="maze-story-icons" aria-hidden="true">
              <div class="maze-endpoint-badge maze-start-badge">
                <span class="maze-ep-emoji">${maze.startIcon}</span>
                <span class="maze-ep-label">УЛАЗ: ${escapeHtml(maze.startLabel)}</span>
              </div>
              <span class="maze-story-arrow">➜</span>
              <div class="maze-endpoint-badge maze-end-badge">
                <span class="maze-ep-emoji">${maze.endIcon}</span>
                <span class="maze-ep-label">ИЗЛАЗ: ${escapeHtml(maze.endLabel)}</span>
              </div>
            </div>
            <p class="maze-story-text">${escapeHtml(maze.story)}</p>
            <div class="audio-controls-bar">
              <button type="button" class="btn-audio-3d" id="btn-maze-read-story">🔊 Прочитај причу</button>
              <button type="button" class="btn-audio-3d btn-audio-spell" id="btn-maze-hint">💡 Путоказ (3 корака)</button>
            </div>
          </div>

          <div id="maze-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

          <!-- Табла лавиринта + 3Д стрелице за управљање -->
          <div class="maze-play-layout">
            <div class="maze-board-wrap">
              <canvas id="maze-canvas" class="maze-canvas" aria-label="Лавиринт ${escapeHtml(maze.title)}"></canvas>
            </div>

            <div class="maze-dpad-panel" aria-label="Стрелице за кретање">
              <div class="maze-dpad-title">КРЕТАЊЕ</div>
              <div class="maze-dpad-grid">
                <div></div>
                <button type="button" class="dpad-btn" data-dir="up" aria-label="Горе">⬆️</button>
                <div></div>
                <button type="button" class="dpad-btn" data-dir="left" aria-label="Лево">⬅️</button>
                <button type="button" class="dpad-btn dpad-center" id="btn-maze-dpad-reset" aria-label="Почетак" title="Врати на улаз">↻</button>
                <button type="button" class="dpad-btn" data-dir="right" aria-label="Десно">➡️</button>
                <div></div>
                <button type="button" class="dpad-btn" data-dir="down" aria-label="Доле">⬇️</button>
                <div></div>
              </div>
            </div>
          </div>

          <div class="game-actions-row">
            <button type="button" class="btn-3d btn-3d-neutral" id="btn-maze-prev">← Претходни</button>
            <button type="button" class="btn-3d btn-3d-sun" id="btn-maze-reset">↻ Од почетка</button>
            <button type="button" class="btn-3d btn-3d-mint" id="btn-maze-next">Следећи лавиринт →</button>
          </div>
        </div>
      </section>
    `;

    canvasEl = container.querySelector('#maze-canvas');
    layoutCanvas();

    // Pointer (додир + миш) превлачење и клик по лавиринту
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

    // 3Д стрелице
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
      loadMaze(currentIndex);
    });

    // Избор 1–10
    container.querySelectorAll('.maze-num-pill[data-maze-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.mazeIdx);
        if (idx === currentIndex) return;
        soundEngine.click();
        loadMaze(idx);
      });
    });

    // Читање приче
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

    // Путоказ (показује следећа 3 корака од тренутне позиције)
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
      loadMaze(currentIndex - 1);
    });
    container.querySelector('#btn-maze-reset')?.addEventListener('click', () => {
      soundEngine.click();
      loadMaze(currentIndex);
    });
    container.querySelector('#btn-maze-next')?.addEventListener('click', () => {
      soundEngine.click();
      loadMaze(currentIndex + 1);
    });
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

  loadMaze(currentIndex);

  return {
    refresh() {
      if (!destroyed) loadMaze(currentIndex);
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
      if (keyHandler) window.removeEventListener('keydown', keyHandler);
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
    }
  };
}
