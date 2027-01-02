/**
 * ЗАБАВА — Игра: СПОЈИ ТАЧКЕ (3 нивоа тежине)
 * - Клизеће нумерисање: почетна тачка је увек 1, а наредне 3 су редом 2, 3, 4.
 * - Када се споји 1 са 2, стара 2 постаје 1, 3 постаје 2, 4 постаје 3, а следећа тачка добија број 4!
 * - Подржава и превлачење прстом/мишем од 1 ка 2 И директан клик на тачку 2.
 */

import { appState } from '../core/state.js?v=30';
import { renderKidsIcon } from '../data/iconPack.js?v=30';
import { CONNECT_DOTS_LEVELS, CONNECT_DOTS_PICTURES } from '../data/connectDotsData.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { confetti3d } from '../effects/confetti3d.js?v=30';
import { escapeHtml, showToast, spawnFloatingScore } from '../core/ui.js?v=30';

export function mountConnectDotsGame(container, { onBackHome } = {}) {
  let currentLevel = 1;
  let currentIdxInLevel = 0;
  let step = 0; // колико сегмената је већ спојено (0 .. N)
  let completed = false;
  let destroyed = false;
  let dragging = false;
  let dragPoint = null;
  let hintPulse = false;

  function getLevelPictures(lvl = currentLevel) {
    return CONNECT_DOTS_PICTURES.filter((p) => p.level === lvl);
  }

  function getCurrentPicture() {
    const list = getLevelPictures();
    return list[currentIdxInLevel] || list[0];
  }

  function loadPicture(lvl, idx = 0) {
    speechEngine.stop();
    currentLevel = Math.min(3, Math.max(1, lvl));
    const list = getLevelPictures(currentLevel);
    currentIdxInLevel = ((idx % list.length) + list.length) % list.length;
    step = 0;
    completed = false;
    dragging = false;
    dragPoint = null;
    hintPulse = false;
    render();
  }

  function advanceSegment(anchorEl) {
    if (completed || destroyed) return;
    const pic = getCurrentPicture();
    const total = pic.points.length;
    step += 1;
    dragging = false;
    dragPoint = null;
    hintPulse = false;

    if (step >= total) {
      completed = true;
      const lvlCfg = CONNECT_DOTS_LEVELS.find((l) => l.level === currentLevel) || CONNECT_DOTS_LEVELS[0];
      const isNew = typeof appState.markConnectDotsSolved === 'function'
        ? appState.markConnectDotsSolved(pic.id)
        : false;
      appState.addScore(isNew ? lvlCfg.rewardPts : 10);
      if (isNew) appState.addStars(lvlCfg.rewardStars);
      soundEngine.win();
      confetti3d.celebrationRain();
      if (anchorEl) spawnFloatingScore(`+${isNew ? lvlCfg.rewardPts : 10} 🏆`, anchorEl, 'bonus');
      showToast(`Браво! Спојио/ла си: ${pic.title}!`, { type: 'success', icon: '🎨', duration: 3000 });
      if (appState.data.settings.soundEnabled) {
        speechEngine.speakText(`Браво! Спојио си ${pic.spokenName || pic.title}!`);
      }
    } else {
      soundEngine.correct();
    }
    renderBoardSvg();
    updateProgressDom();
  }

  function getSlideLabelForIndex(idx, total) {
    if (completed) return null;
    // Почетна тачка step -> 1, затим следеће 3 -> 2, 3, 4
    // На самом крају (затварање контуре), почетна тачка 0 добија ознаку следећег корака!
    for (let offset = 0; offset < 4; offset++) {
      const targetStep = step + offset;
      if (targetStep > total) break;
      const ptIdx = targetStep % total;
      if (ptIdx === idx) {
        // Не стављај број 3/4 на тачку 0 ако је тачка 0 већ имала 1 на истом кораку
        if (offset > 0 && targetStep === total && step === 0) continue;
        return offset + 1;
      }
    }
    return null;
  }

  function renderBoardSvg() {
    const svg = container.querySelector('#cd-board-svg');
    if (!svg) return;
    const pic = getCurrentPicture();
    const pts = pic.points;
    const total = pts.length;

    // 1. Позадина и обојена слика кад се заврши
    const revealLayer = completed
      ? `<g class="cd-reveal-group">${pic.revealSvg}</g>`
      : '';

    // 2. Бледа траг-контура или ништа? Остаје мистерија тачака, са веома благим воденим тачкицама
    let connectedLines = '';
    for (let i = 0; i < step; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % total];
      connectedLines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"
        stroke="${pic.strokeColor}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    // Линија уживо током превлачења од 1 ка показивачу
    let dragLine = '';
    if (dragging && dragPoint && !completed) {
      const a = pts[step];
      dragLine = `<line x1="${a[0]}" y1="${a[1]}" x2="${dragPoint.x.toFixed(1)}" y2="${dragPoint.y.toFixed(1)}"
        stroke="#3B82F6" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>`;
    }

    // Водиља за помоћ (ако је кликнуто Помоћ)
    let hintLine = '';
    if (hintPulse && !completed) {
      const a = pts[step];
      const b = pts[(step + 1) % total];
      hintLine = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"
        stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 6" stroke-linecap="round" class="cd-hint-line"/>`;
    }

    // 3. Тачке (већ спојене, ненумерисане будуће, и клизећих 1, 2, 3, 4!)
    const dotNodes = [];
    const labeledNodes = [];

    for (let i = 0; i < total; i++) {
      const [x, y] = pts[i];
      const num = getSlideLabelForIndex(i, total);
      if (num !== null) {
        const cls = num === 1 ? 'cd-dot-1' : num === 2 ? 'cd-dot-2' : num === 3 ? 'cd-dot-3' : 'cd-dot-4';
        const r = num === 1 ? 18 : num === 2 ? 19 : num === 3 ? 14 : 12.5;
        labeledNodes.push(`
          <g class="cd-dot-group ${cls} ${num === 2 && hintPulse ? 'cd-dot-hint' : ''}" data-dot-idx="${i}" data-dot-num="${num}">
            ${num === 2 ? `<circle cx="${x}" cy="${y}" r="26" class="cd-dot-pulse-ring"/>` : ''}
            <circle cx="${x}" cy="${y}" r="${r}" class="cd-dot-circle"/>
            <text x="${x}" y="${y + (num <= 2 ? 6 : 4.5)}" text-anchor="middle" class="cd-dot-num" font-size="${num <= 2 ? 17 : 13}">${num}</text>
          </g>
        `);
      } else if (!completed) {
        const isDone = i < step;
        dotNodes.push(`
          <circle cx="${x}" cy="${y}" r="${isDone ? 5.5 : 6.5}"
            class="${isDone ? 'cd-dot-done' : 'cd-dot-future'}"
            data-dot-idx="${i}"/>
        `);
      }
    }

    svg.innerHTML = `
      <rect x="4" y="4" width="552" height="392" rx="22" fill="${completed ? pic.fillColor : '#FFFFFF'}" stroke="#E2E8F0" stroke-width="2.5"/>
      ${revealLayer}
      ${hintLine}
      ${connectedLines}
      ${dragLine}
      ${dotNodes.join('')}
      ${labeledNodes.join('')}
    `;
  }

  function updateProgressDom() {
    const pic = getCurrentPicture();
    const total = pic.points.length;
    const pct = Math.round((step / total) * 100);
    const lbl = container.querySelector('#cd-progress-label');
    const fill = container.querySelector('#cd-progress-fill');
    const counter = container.querySelector('#cd-step-chip');
    const banner = container.querySelector('#cd-win-slot');

    if (lbl) lbl.textContent = `Спојено тачака: ${step} / ${total}`;
    if (fill) fill.style.width = `${pct}%`;
    if (counter) counter.textContent = completed ? `🎨 ${pic.title}!` : `✏️ Спој 1 → 2`;

    if (banner) {
      if (completed) {
        const list = getLevelPictures();
        const isLastInLvl = currentIdxInLevel + 1 >= list.length;
        banner.innerHTML = `
          <div class="maze-win-banner">
            <span>🎉 Браво! Открио/ла си слику: <strong>${escapeHtml(pic.title)}</strong>!</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-3d btn-3d-sun" id="btn-cd-win-replay" style="padding:8px 14px;font-size:14px;">↻ Опет</button>
              <button type="button" class="btn-3d btn-3d-mint" id="btn-cd-win-next" style="padding:8px 14px;font-size:14px;">
                ${isLastInLvl && currentLevel < 3 ? `Ниво ${currentLevel + 1} →` : 'Следећа слика →'}
              </button>
            </div>
          </div>
        `;
        banner.querySelector('#btn-cd-win-replay')?.addEventListener('click', () => {
          soundEngine.click();
          loadPicture(currentLevel, currentIdxInLevel);
        });
        banner.querySelector('#btn-cd-win-next')?.addEventListener('click', () => {
          soundEngine.click();
          if (isLastInLvl && currentLevel < 3) loadPicture(currentLevel + 1, 0);
          else loadPicture(currentLevel, currentIdxInLevel + 1);
        });
      } else {
        banner.innerHTML = '';
      }
    }

    const solved = appState.data.progress.connectDotsSolvedIds || [];
    container.querySelectorAll('.cd-pic-pill[data-pic-idx]').forEach((btn) => {
      const i = Number(btn.dataset.picIdx);
      const list = getLevelPictures();
      const item = list[i];
      if (!item) return;
      btn.classList.toggle('solved', solved.includes(item.id));
      btn.classList.toggle('active', i === currentIdxInLevel);
    });
  }

  function svgPointFromEvent(svg, ev) {
    const rect = svg.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 560;
    const y = ((ev.clientY - rect.top) / rect.height) * 400;
    return { x, y };
  }

  function dist(a, b) {
    return Math.hypot(a.x - b[0], a.y - b[1]);
  }

  function render() {
    const list = getLevelPictures();
    const pic = getCurrentPicture();
    const solved = appState.data.progress.connectDotsSolvedIds || [];
    const total = pic.points.length;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:#FFF1F2;box-shadow:0 4px 0 #FECDD3;" aria-hidden="true">${renderKidsIcon('ui_connect_dots', 'title-svg-icon')}</div>
              <div>
                <h1>Споји тачке</h1>
                <p class="game-subtitle">Повежи број 1 са бројем 2 (кликом на 2 или превлачењем од 1 ка 2) и откриј скривену слику!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Нивои тежине">
            ${CONNECT_DOTS_LEVELS.map((l) => {
              const lvlPics = getLevelPictures(l.level);
              const doneCnt = lvlPics.filter((p) => solved.includes(p.id)).length;
              return `
                <button type="button" class="level-pill ${l.level === currentLevel ? 'active' : ''}" data-cd-level="${l.level}">
                  ${doneCnt >= lvlPics.length ? '🏆' : '✏️'} ${l.title}: ${l.desc}
                </button>
              `;
            }).join('')}
          </div>

          <div class="cd-picture-pills" aria-label="Слике у нивоу">
            ${list.map((p, idx) => `
              <button type="button" class="math-topic-pill cd-pic-pill ${idx === currentIdxInLevel ? 'active' : ''} ${solved.includes(p.id) ? 'solved' : ''}" data-pic-idx="${idx}">
                ${solved.includes(p.id) ? `✓ ${escapeHtml(p.title)}` : `❓ Слика ${idx + 1} (${p.points.length} тачака)`}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="cd-progress-label">Спојено тачака: ${step} / ${total}</span>
          <div class="progress-track">
            <div class="progress-fill" id="cd-progress-fill" style="width:${Math.round((step / total) * 100)}%"></div>
          </div>
          <span class="streak-badge" id="cd-step-chip">✏️ Спој 1 → 2</span>
        </div>

        <div class="game-stage">
          <div id="cd-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

          <div class="cd-canvas-card">
            <svg id="cd-board-svg" class="cd-board-svg" viewBox="0 0 560 400" role="application" aria-label="Табла за спајање тачака"></svg>
          </div>

          <div class="game-tools-row">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-cd-hint">💡 Покажи следећу тачку</button>
            <button type="button" class="btn-3d btn-3d-neutral" id="btn-cd-reset">↻ Почни поново</button>
          </div>

          <nav class="game-nav-dock" aria-label="Претходна и следећа слика">
            <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-cd-prev">
              ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
              <span>Претходна</span>
            </button>
            <span class="nav-dock-counter">Слика ${currentIdxInLevel + 1} / ${list.length}</span>
            <button type="button" class="nav-dock-btn nav-dock-next" id="btn-cd-next">
              <span>Следећа слика</span>
              ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
            </button>
          </nav>
        </div>
      </section>
    `;

    renderBoardSvg();
    updateProgressDom();

    container.querySelector('#btn-game-back-menu')?.addEventListener('click', () => {
      if (onBackHome) onBackHome();
    });

    container.querySelectorAll('.level-pill[data-cd-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.cdLevel);
        if (lvl === currentLevel) return;
        soundEngine.click();
        loadPicture(lvl, 0);
      });
    });

    container.querySelectorAll('.cd-pic-pill[data-pic-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.click();
        loadPicture(currentLevel, Number(btn.dataset.picIdx));
      });
    });

    container.querySelector('#btn-cd-hint')?.addEventListener('click', () => {
      if (completed) return;
      soundEngine.click();
      hintPulse = true;
      renderBoardSvg();
    });

    container.querySelector('#btn-cd-reset')?.addEventListener('click', () => {
      soundEngine.click();
      loadPicture(currentLevel, currentIdxInLevel);
    });

    container.querySelector('#btn-cd-prev')?.addEventListener('click', () => {
      soundEngine.click();
      loadPicture(currentLevel, currentIdxInLevel - 1);
    });

    container.querySelector('#btn-cd-next')?.addEventListener('click', () => {
      soundEngine.click();
      loadPicture(currentLevel, currentIdxInLevel + 1);
    });

    const svg = container.querySelector('#cd-board-svg');
    if (svg) {
      svg.addEventListener('pointerdown', (ev) => {
        if (completed || destroyed) return;
        ev.preventDefault();
        const pt = svgPointFromEvent(svg, ev);
        const curPic = getCurrentPicture();
        const pts = curPic.points;
        const p1 = pts[step];
        const p2 = pts[(step + 1) % pts.length];

        // Директан клик на тачку 2 — одмах спој!
        if (dist(pt, p2) <= 32) {
          advanceSegment(svg);
          return;
        }
        // Притисак на тачку 1 — започни превлачење ка 2!
        if (dist(pt, p1) <= 34) {
          dragging = true;
          dragPoint = pt;
          if (svg.setPointerCapture) {
            try { svg.setPointerCapture(ev.pointerId); } catch {}
          }
          renderBoardSvg();
          return;
        }
        // Клик на погрешну тачку
        const hitWrong = pts.some((p, i) => i !== step && i !== ((step + 1) % pts.length) && dist(pt, p) <= 24);
        if (hitWrong) {
          soundEngine.wrong();
          showToast('Повежи број 1 са бројем 2!', { type: 'warning', icon: '✏️', duration: 1500 });
        }
      });

      svg.addEventListener('pointermove', (ev) => {
        if (!dragging || completed || destroyed) return;
        ev.preventDefault();
        const pt = svgPointFromEvent(svg, ev);
        dragPoint = pt;
        const curPic = getCurrentPicture();
        const p2 = curPic.points[(step + 1) % curPic.points.length];
        if (dist(pt, p2) <= 28) {
          advanceSegment(svg);
          return;
        }
        renderBoardSvg();
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        dragPoint = null;
        renderBoardSvg();
      };
      svg.addEventListener('pointerup', endDrag);
      svg.addEventListener('pointercancel', endDrag);
    }
  }

  render();

  return {
    refresh() {
      if (!destroyed) render();
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
    }
  };
}
