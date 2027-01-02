/**
 * ЗАБАВА — Игра: ПУЗЛЕ (4, 8 и 12 делова)
 * - 3 нивоа тежине: 4 дела (2×2), 8 делова (4×2) и 12 делова (4×3)
 * - Прави уклапајући облици слагалице (заобљени зупци и удубљења)
 * - Са стране је умањена слика како склопљена слагалица треба да изгледа
 * - Превлачење мишем или прстом преко целог радног простора; кад део дође на право место,
 *   магнетски се уклапа и остаје састављен!
 */

import { appState } from '../core/state.js?v=30';
import { renderKidsIcon } from '../data/iconPack.js?v=30';
import { PUZZLE_LEVELS, PUZZLE_SCENES } from '../data/puzzleScenesData.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { confetti3d } from '../effects/confetti3d.js?v=30';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js?v=30';

const SCENE_W = 640;
const SCENE_H = 480;

/**
 * Генерише SVG путању једног дела пузле са глатким зупцима (tabs: +1 споља, -1 унутра, 0 равно).
 */
function buildJigsawPiecePath(x, y, w, h, { top = 0, right = 0, bottom = 0, left = 0 }) {
  const tabH = Math.min(w, h) * 0.22;
  const tabW = Math.min(w, h) * 0.2;
  const neck = tabW * 0.55;

  let d = `M ${x} ${y}`;

  // Горња ивица (лево -> десно)
  if (top === 0) {
    d += ` L ${x + w} ${y}`;
  } else {
    const dir = -top; // +1 значи напоље (горе = -y)
    const mx = x + w / 2;
    d += ` L ${mx - neck} ${y}`;
    d += ` C ${mx - neck} ${y + dir * tabH * 0.45}, ${mx - tabW} ${y + dir * tabH}, ${mx} ${y + dir * tabH}`;
    d += ` C ${mx + tabW} ${y + dir * tabH}, ${mx + neck} ${y + dir * tabH * 0.45}, ${mx + neck} ${y}`;
    d += ` L ${x + w} ${y}`;
  }

  // Десна ивица (горе -> доле)
  if (right === 0) {
    d += ` L ${x + w} ${y + h}`;
  } else {
    const dir = right; // +1 напоље (десно = +x)
    const my = y + h / 2;
    d += ` L ${x + w} ${my - neck}`;
    d += ` C ${x + w + dir * tabH * 0.45} ${my - neck}, ${x + w + dir * tabH} ${my - tabW}, ${x + w + dir * tabH} ${my}`;
    d += ` C ${x + w + dir * tabH} ${my + tabW}, ${x + w + dir * tabH * 0.45} ${my + neck}, ${x + w} ${my + neck}`;
    d += ` L ${x + w} ${y + h}`;
  }

  // Доња ивица (десно -> лево)
  if (bottom === 0) {
    d += ` L ${x} ${y + h}`;
  } else {
    const dir = bottom; // +1 напоље (доле = +y)
    const mx = x + w / 2;
    d += ` L ${mx + neck} ${y + h}`;
    d += ` C ${mx + neck} ${y + h + dir * tabH * 0.45}, ${mx + tabW} ${y + h + dir * tabH}, ${mx} ${y + h + dir * tabH}`;
    d += ` C ${mx - tabW} ${y + h + dir * tabH}, ${mx - neck} ${y + h + dir * tabH * 0.45}, ${mx - neck} ${y + h}`;
    d += ` L ${x} ${y + h}`;
  }

  // Лева ивица (доле -> горе)
  if (left === 0) {
    d += ` L ${x} ${y}`;
  } else {
    const dir = -left; // +1 напоље (лево = -x)
    const my = y + h / 2;
    d += ` L ${x} ${my + neck}`;
    d += ` C ${x + dir * tabH * 0.45} ${my + neck}, ${x + dir * tabH} ${my + tabW}, ${x + dir * tabH} ${my}`;
    d += ` C ${x + dir * tabH} ${my - tabW}, ${x + dir * tabH * 0.45} ${my - neck}, ${x} ${my - neck}`;
    d += ` L ${x} ${y}`;
  }

  return d + ' Z';
}

export function mountPuzzleGame(container, { onBackHome } = {}) {
  let currentLevel = 1; // 1 (4 дела) | 2 (8 делова) | 3 (12 делова)
  let sceneIdx = 0;
  let showGhostGuide = true;
  let pieces = [];
  let snappedCount = 0;
  let completed = false;
  let destroyed = false;
  let topZ = 20;
  let activeResize = null;

  function getLevelCfg(lvl = currentLevel) {
    return PUZZLE_LEVELS.find((l) => l.level === lvl) || PUZZLE_LEVELS[0];
  }

  function getScene() {
    return PUZZLE_SCENES[sceneIdx] || PUZZLE_SCENES[0];
  }

  function getSolveKey(lvl = currentLevel, sIdx = sceneIdx) {
    const sc = PUZZLE_SCENES[sIdx] || PUZZLE_SCENES[0];
    return `${sc.id}-l${lvl}`;
  }

  function buildPiecesForCurrent() {
    const cfg = getLevelCfg();
    const { cols, rows } = cfg;
    const cw = SCENE_W / cols;
    const ch = SCENE_H / rows;
    const pad = Math.ceil(Math.min(cw, ch) * 0.25) + 4;

    // Детерминистички уклапајући шавови
    const hSeams = Array.from({ length: rows - 1 }, (_, r) =>
      Array.from({ length: cols }, (_, c) => ((r + c) % 2 === 0 ? 1 : -1))
    );
    const vSeams = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols - 1 }, (_, c) => ((r + c) % 2 === 0 ? -1 : 1))
    );

    const list = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tabs = {
          top: r === 0 ? 0 : -hSeams[r - 1][c],
          bottom: r === rows - 1 ? 0 : hSeams[r][c],
          left: c === 0 ? 0 : -vSeams[r][c - 1],
          right: c === cols - 1 ? 0 : vSeams[r][c]
        };
        const x0 = c * cw;
        const y0 = r * ch;
        const pathD = buildJigsawPiecePath(x0, y0, cw, ch, tabs);
        list.push({
          id: `p-${r}-${c}`,
          row: r,
          col: c,
          x0,
          y0,
          cw,
          ch,
          pad,
          vbX: x0 - pad,
          vbY: y0 - pad,
          vbW: cw + pad * 2,
          vbH: ch + pad * 2,
          pathD,
          locked: false,
          // релативне координате унутар арене (0..1) за респонзивност
          nx: 0,
          ny: 0
        });
      }
    }
    return list;
  }

  function startPuzzle(lvl = currentLevel, nextSceneIdx = sceneIdx) {
    speechEngine.stop();
    currentLevel = Math.min(3, Math.max(1, lvl));
    sceneIdx = ((nextSceneIdx % PUZZLE_SCENES.length) + PUZZLE_SCENES.length) % PUZZLE_SCENES.length;
    pieces = buildPiecesForCurrent();
    snappedCount = 0;
    completed = false;
    topZ = 20;
    render();
  }

  function getLayoutMetrics() {
    const arena = container.querySelector('#puzzle-arena');
    const board = container.querySelector('#puzzle-board-target');
    if (!arena || !board) return null;
    const aRect = arena.getBoundingClientRect();
    const bRect = board.getBoundingClientRect();
    const scale = bRect.width / SCENE_W;
    return {
      arenaW: aRect.width,
      arenaH: aRect.height,
      boardLeft: bRect.left - aRect.left,
      boardTop: bRect.top - aRect.top,
      boardW: bRect.width,
      boardH: bRect.height,
      scale
    };
  }

  function positionPieceElement(p, metrics) {
    const el = container.querySelector(`.puzzle-piece[data-piece-id="${p.id}"]`);
    if (!el || !metrics) return;
    const pw = p.vbW * metrics.scale;
    const ph = p.vbH * metrics.scale;
    el.style.width = `${pw}px`;
    el.style.height = `${ph}px`;

    if (p.locked) {
      const tx = metrics.boardLeft + p.vbX * metrics.scale;
      const ty = metrics.boardTop + p.vbY * metrics.scale;
      el.style.left = `${tx}px`;
      el.style.top = `${ty}px`;
    } else {
      const maxX = Math.max(8, metrics.arenaW - pw - 8);
      const maxY = Math.max(8, metrics.arenaH - ph - 8);
      const px = Math.min(maxX, Math.max(8, p.nx * maxX));
      const py = Math.min(maxY, Math.max(8, p.ny * maxY));
      el.style.left = `${px}px`;
      el.style.top = `${py}px`;
    }
  }

  function scatterLoosePieces() {
    const metrics = getLayoutMetrics();
    if (!metrics) return;
    const loose = shuffleArray(pieces.filter((p) => !p.locked));
    const trayTop = metrics.boardTop + metrics.boardH + 18;
    const trayH = Math.max(220, metrics.arenaH - trayTop - 12);
    const colsTray = currentLevel === 1 ? 2 : 4;
    const rowsTray = Math.ceil(loose.length / colsTray);

    loose.forEach((p, idx) => {
      const pw = p.vbW * metrics.scale;
      const ph = p.vbH * metrics.scale;
      const maxX = Math.max(10, metrics.arenaW - pw - 10);
      const maxY = Math.max(10, metrics.arenaH - ph - 10);
      const tc = idx % colsTray;
      const tr = Math.floor(idx / colsTray);
      const cellW = (metrics.arenaW - 24) / colsTray;
      const cellH = trayH / Math.max(1, rowsTray);
      const jitterX = (Math.random() - 0.5) * Math.min(18, cellW * 0.18);
      const jitterY = (Math.random() - 0.5) * Math.min(14, cellH * 0.18);
      const px = Math.min(maxX, Math.max(8, 12 + tc * cellW + (cellW - pw) / 2 + jitterX));
      const py = Math.min(maxY, Math.max(trayTop - 6, trayTop + tr * cellH + (cellH - ph) / 2 + jitterY));
      p.nx = maxX > 0 ? px / maxX : 0;
      p.ny = maxY > 0 ? py / maxY : 0;
      positionPieceElement(p, metrics);
    });
  }

  function relayoutAllPieces() {
    const metrics = getLayoutMetrics();
    if (!metrics) return;
    pieces.forEach((p) => positionPieceElement(p, metrics));
  }

  function updateHudDom() {
    const cfg = getLevelCfg();
    const pct = Math.round((snappedCount / cfg.pieces) * 100);
    const lbl = container.querySelector('#pz-progress-label');
    const fill = container.querySelector('#pz-progress-fill');
    const chip = container.querySelector('#pz-count-chip');
    const refBadge = container.querySelector('#pz-ref-count');
    if (lbl) lbl.textContent = `Спојени делови: ${snappedCount} / ${cfg.pieces}`;
    if (fill) fill.style.width = `${pct}%`;
    if (chip) chip.textContent = completed ? '🏆 Сложено!' : `🧩 ${cfg.pieces} делова`;
    if (refBadge) refBadge.textContent = `${snappedCount} / ${cfg.pieces}`;
  }

  function handlePuzzleWin() {
    completed = true;
    const cfg = getLevelCfg();
    const sc = getScene();
    const key = getSolveKey();
    const isNew = typeof appState.markPuzzleSolved === 'function'
      ? appState.markPuzzleSolved(key)
      : false;
    appState.addScore(isNew ? cfg.rewardPts : 15);
    if (isNew) appState.addStars(cfg.rewardStars);

    soundEngine.win();
    confetti3d.celebrationRain();
    const board = container.querySelector('#puzzle-board-target');
    if (board) {
      board.classList.add('puzzle-solved-glow');
      spawnFloatingScore(`+${isNew ? cfg.rewardPts : 15} 🏆`, board, 'bonus');
    }
    showToast(`Браво! Сложио/ла си пузлу „${sc.title}“ (${cfg.pieces} делова)!`, {
      type: 'success',
      icon: '🧩',
      duration: 3400
    });
    if (appState.data.settings.soundEnabled) {
      speechEngine.speakText(`Браво! Сложио си пузлу ${sc.title}!`);
    }

    const winSlot = container.querySelector('#pz-win-slot');
    if (winSlot) {
      winSlot.innerHTML = `
        <div class="maze-win-banner">
          <span>🎉 Одлично! Пузла <strong>${escapeHtml(sc.title)}</strong> (${cfg.pieces} делова) је сложена!</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-pz-win-next-img" style="padding:8px 14px;font-size:14px;">🖼️ Следећа слика →</button>
            ${currentLevel < 3
              ? `<button type="button" class="btn-3d btn-3d-mint" id="btn-pz-win-next-lvl" style="padding:8px 14px;font-size:14px;">Ниво ${currentLevel + 1} (${getLevelCfg(currentLevel + 1).pieces} делова) →</button>`
              : ''
            }
          </div>
        </div>
      `;
      winSlot.querySelector('#btn-pz-win-next-img')?.addEventListener('click', () => {
        soundEngine.click();
        startPuzzle(currentLevel, sceneIdx + 1);
      });
      winSlot.querySelector('#btn-pz-win-next-lvl')?.addEventListener('click', () => {
        soundEngine.click();
        startPuzzle(currentLevel + 1, sceneIdx);
      });
    }
    updateHudDom();
  }

  function render() {
    if (activeResize) {
      window.removeEventListener('resize', activeResize);
      activeResize = null;
    }

    const cfg = getLevelCfg();
    const sc = getScene();
    const solved = appState.data.progress.puzzleSolvedIds || [];

    // Скелет пузла-мреже на табли да се лепо виде контуре делова
    const guidePaths = pieces.map((p) => `<path d="${p.pathD}" fill="none" stroke="rgba(100,116,139,0.45)" stroke-width="2" stroke-dasharray="6 4"/>`).join('');

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:#EEF2FF;box-shadow:0 4px 0 #C7D2FE;" aria-hidden="true">${renderKidsIcon('ui_puzzle', 'title-svg-icon')}</div>
              <div>
                <h1>Пузле</h1>
                <p class="game-subtitle">Превуци делове пузле на право место — када се уклопе, остају састављени!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Број делова пузле">
            ${PUZZLE_LEVELS.map((l) => `
              <button type="button" class="level-pill ${l.level === currentLevel ? 'active' : ''}" data-pz-level="${l.level}">
                🧩 ${l.title}: ${l.desc}
              </button>
            `).join('')}
          </div>

          <div class="cd-picture-pills" aria-label="Избор слике за пузлу">
            ${PUZZLE_SCENES.map((s, idx) => {
              const isDone = solved.includes(`${s.id}-l${currentLevel}`);
              return `
                <button type="button" class="math-topic-pill cd-pic-pill ${idx === sceneIdx ? 'active' : ''} ${isDone ? 'solved' : ''}" data-pz-scene="${idx}">
                  ${isDone ? '✓ ' : ''}${escapeHtml(s.title)}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="pz-progress-label">Спојени делови: 0 / ${cfg.pieces}</span>
          <div class="progress-track">
            <div class="progress-fill" id="pz-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="pz-count-chip">🧩 ${cfg.pieces} делова</span>
        </div>

        <div class="game-stage">
          <div id="pz-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

          <div class="puzzle-workspace-layout">
            <div class="puzzle-arena" id="puzzle-arena" aria-label="Радна површина за слагање пузли">
              <div class="puzzle-board-target" id="puzzle-board-target">
                <svg viewBox="0 0 ${SCENE_W} ${SCENE_H}" class="puzzle-board-bg-svg" aria-hidden="true">
                  <g class="puzzle-ghost-layer ${showGhostGuide ? '' : 'hidden'}" id="pz-ghost-layer" opacity="0.24">${sc.svgContent}</g>
                  <g class="puzzle-guide-lines">${guidePaths}</g>
                </svg>
              </div>

              ${pieces.map((p) => {
                const clipId = `pz-clip-${sc.id}-${currentLevel}-${p.id}`;
                return `
                  <div class="puzzle-piece" data-piece-id="${p.id}" role="button" tabindex="0" aria-label="Део пузле ${p.row + 1}-${p.col + 1}">
                    <svg viewBox="${p.vbX} ${p.vbY} ${p.vbW} ${p.vbH}" class="puzzle-piece-svg">
                      <defs>
                        <clipPath id="${clipId}">
                          <path d="${p.pathD}"/>
                        </clipPath>
                      </defs>
                      <g clip-path="url(#${clipId})">${sc.svgContent}</g>
                      <path d="${p.pathD}" class="puzzle-piece-stroke" fill="none"/>
                    </svg>
                  </div>
                `;
              }).join('')}
            </div>

            <aside class="puzzle-ref-sidebar" aria-label="Узор склопљене слике">
              <div class="puzzle-ref-header">
                <h3>🖼️ Готова слика</h3>
                <span class="puzzle-ref-badge" id="pz-ref-count">0 / ${cfg.pieces}</span>
              </div>
              <div class="puzzle-ref-frame">
                <svg viewBox="0 0 ${SCENE_W} ${SCENE_H}" class="puzzle-ref-svg" role="img" aria-label="${escapeHtml(sc.title)}">
                  ${sc.svgContent}
                </svg>
              </div>
              <div class="puzzle-ref-title">${escapeHtml(sc.title)}</div>
              <p class="puzzle-ref-hint">Превуци сваки део на право место на табли. Када га приближиш, сам ће се уклопити!</p>
              <button type="button" class="btn-3d btn-3d-neutral" id="btn-pz-ghost" style="width:100%;padding:9px 12px;font-size:13.5px;">
                ${showGhostGuide ? '🙈 Сакриј бледу помоћ' : '👁️ Прикажи бледу помоћ'}
              </button>
              <button type="button" class="btn-3d btn-3d-sun" id="btn-pz-shuffle" style="width:100%;padding:9px 12px;font-size:13.5px;">
                ↻ Промешај делове
              </button>
            </aside>
          </div>
        </div>
      </section>
    `;

    container.querySelector('#btn-game-back-menu')?.addEventListener('click', () => {
      if (onBackHome) onBackHome();
    });

    container.querySelectorAll('.level-pill[data-pz-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.pzLevel);
        if (lvl === currentLevel) return;
        soundEngine.click();
        startPuzzle(lvl, sceneIdx);
      });
    });

    container.querySelectorAll('.cd-pic-pill[data-pz-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.click();
        startPuzzle(currentLevel, Number(btn.dataset.pzScene));
      });
    });

    container.querySelector('#btn-pz-ghost')?.addEventListener('click', (e) => {
      soundEngine.click();
      showGhostGuide = !showGhostGuide;
      container.querySelector('#pz-ghost-layer')?.classList.toggle('hidden', !showGhostGuide);
      e.currentTarget.textContent = showGhostGuide ? '🙈 Сакриј бледу помоћ' : '👁️ Прикажи бледу помоћ';
    });

    container.querySelector('#btn-pz-shuffle')?.addEventListener('click', () => {
      soundEngine.click();
      scatterLoosePieces();
    });

    // Повежи превлачење за сваки део пузле
    const arena = container.querySelector('#puzzle-arena');
    pieces.forEach((p) => {
      const el = container.querySelector(`.puzzle-piece[data-piece-id="${p.id}"]`);
      if (!el || !arena) return;

      let dragging = false;
      let offsetX = 0;
      let offsetY = 0;

      el.addEventListener('pointerdown', (ev) => {
        if (p.locked || completed || destroyed) return;
        ev.preventDefault();
        dragging = true;
        topZ += 1;
        el.style.zIndex = String(topZ);
        el.classList.add('is-dragging');
        if (el.setPointerCapture) {
          try { el.setPointerCapture(ev.pointerId); } catch {}
        }
        const aRect = arena.getBoundingClientRect();
        const curLeft = parseFloat(el.style.left) || 0;
        const curTop = parseFloat(el.style.top) || 0;
        offsetX = ev.clientX - aRect.left - curLeft;
        offsetY = ev.clientY - aRect.top - curTop;
        soundEngine.click();
      });

      el.addEventListener('pointermove', (ev) => {
        if (!dragging || p.locked || destroyed) return;
        ev.preventDefault();
        const metrics = getLayoutMetrics();
        if (!metrics) return;
        const aRect = arena.getBoundingClientRect();
        const pw = p.vbW * metrics.scale;
        const ph = p.vbH * metrics.scale;
        const maxX = Math.max(4, metrics.arenaW - pw - 4);
        const maxY = Math.max(4, metrics.arenaH - ph - 4);
        const nextX = Math.min(maxX, Math.max(4, ev.clientX - aRect.left - offsetX));
        const nextY = Math.min(maxY, Math.max(4, ev.clientY - aRect.top - offsetY));
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
      });

      const finishDrag = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove('is-dragging');
        const metrics = getLayoutMetrics();
        if (!metrics) return;

        const curLeft = parseFloat(el.style.left) || 0;
        const curTop = parseFloat(el.style.top) || 0;
        const targetX = metrics.boardLeft + p.vbX * metrics.scale;
        const targetY = metrics.boardTop + p.vbY * metrics.scale;
        const snapRadius = Math.max(36, Math.min(p.cw, p.ch) * metrics.scale * 0.42);

        if (Math.hypot(curLeft - targetX, curTop - targetY) <= snapRadius) {
          p.locked = true;
          snappedCount += 1;
          el.classList.add('is-locked');
          el.style.zIndex = '5';
          el.style.left = `${targetX}px`;
          el.style.top = `${targetY}px`;
          soundEngine.correct();
          updateHudDom();
          if (snappedCount >= pieces.length) {
            handlePuzzleWin();
          }
        } else {
          const pw = p.vbW * metrics.scale;
          const ph = p.vbH * metrics.scale;
          const maxX = Math.max(8, metrics.arenaW - pw - 8);
          const maxY = Math.max(8, metrics.arenaH - ph - 8);
          p.nx = maxX > 0 ? curLeft / maxX : 0;
          p.ny = maxY > 0 ? curTop / maxY : 0;
        }
      };

      el.addEventListener('pointerup', finishDrag);
      el.addEventListener('pointercancel', finishDrag);
    });

    requestAnimationFrame(() => {
      if (!destroyed) scatterLoosePieces();
    });

    activeResize = () => {
      if (!destroyed) relayoutAllPieces();
    };
    window.addEventListener('resize', activeResize);
  }

  startPuzzle(1, 0);

  return {
    refresh() {
      if (!destroyed) relayoutAllPieces();
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
      if (activeResize) {
        window.removeEventListener('resize', activeResize);
        activeResize = null;
      }
    }
  };
}
