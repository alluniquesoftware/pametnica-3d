/**
 * ЗАБАВА — Игра: ПРОНАЂИ РАЗЛИКЕ (5, 10 и 15 разлика)
 * - 3 нивоа тежине: 5 разлика (Лако), 10 разлика (Средње) и 15 разлика (Теже)
 * - Клик на пронађену разлику на било којој од две слике заокружује то место на ОБЕ слике!
 */

import { appState } from '../core/state.js?v=30';
import { renderKidsIcon } from '../data/iconPack.js?v=30';
import { SPOT_DIFF_LEVELS, SPOT_DIFF_SCENES } from '../data/spotDiffData.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { confetti3d } from '../effects/confetti3d.js?v=30';
import { escapeHtml, showToast, spawnFloatingScore } from '../core/ui.js?v=30';

export function mountSpotDiffGame(container, { onBackHome } = {}) {
  let currentLevel = 1;
  let sceneIdxInLevel = 0;
  let foundIds = new Set();
  let hintDiffId = null;
  let completed = false;
  let destroyed = false;

  function getLevelScenes(lvl = currentLevel) {
    return SPOT_DIFF_SCENES.filter((s) => s.level === lvl);
  }

  function getScene() {
    const list = getLevelScenes();
    return list[sceneIdxInLevel] || list[0];
  }

  function loadScene(lvl, idx = 0) {
    speechEngine.stop();
    currentLevel = Math.min(3, Math.max(1, lvl));
    const list = getLevelScenes(currentLevel);
    sceneIdxInLevel = ((idx % list.length) + list.length) % list.length;
    foundIds = new Set();
    hintDiffId = null;
    completed = false;
    render();
  }

  function buildSceneSvgHtml(side) {
    const sc = getScene();
    const diffLayer = sc.differences
      .map((d) => (side === 'left' ? d.leftSvg : d.rightSvg))
      .join('');

    const rings = sc.differences
      .filter((d) => foundIds.has(d.id))
      .map((d) => `
        <g class="sd-found-ring-group" data-found-id="${d.id}">
          <circle cx="${d.cx}" cy="${d.cy}" r="${Math.max(24, d.r)}" class="sd-found-ring"/>
          <circle cx="${d.cx + Math.max(18, d.r * 0.72)}" cy="${d.cy - Math.max(18, d.r * 0.72)}" r="11" fill="#10B981" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${d.cx + Math.max(18, d.r * 0.72)}" y="${d.cy - Math.max(18, d.r * 0.72) + 4}" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">✓</text>
        </g>
      `)
      .join('');

    let hintRing = '';
    if (hintDiffId && !foundIds.has(hintDiffId)) {
      const hd = sc.differences.find((d) => d.id === hintDiffId);
      if (hd) {
        hintRing = `<circle cx="${hd.cx}" cy="${hd.cy}" r="${Math.max(28, hd.r + 4)}" class="sd-hint-ring"/>`;
      }
    }

    return `
      ${sc.baseSvg}
      ${diffLayer}
      ${hintRing}
      ${rings}
      <g class="sd-miss-layer"></g>
    `;
  }

  function syncBothSvgs() {
    const leftSvg = container.querySelector('#sd-svg-left');
    const rightSvg = container.querySelector('#sd-svg-right');
    if (leftSvg) leftSvg.innerHTML = buildSceneSvgHtml('left');
    if (rightSvg) rightSvg.innerHTML = buildSceneSvgHtml('right');
  }

  function showMissRipple(svgEl, x, y) {
    const layer = svgEl?.querySelector('.sd-miss-layer');
    if (!layer) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'sd-miss-mark');
    g.innerHTML = `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="rgba(239,68,68,0.18)" stroke="#EF4444" stroke-width="3"/>
      <line x1="${(x - 6).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(x + 6).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <line x1="${(x + 6).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(x - 6).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
    `;
    layer.appendChild(g);
    setTimeout(() => g.remove(), 550);
  }

  function updateHudDom() {
    const sc = getScene();
    const total = sc.differences.length;
    const found = foundIds.size;
    const pct = Math.round((found / total) * 100);
    const lbl = container.querySelector('#sd-progress-label');
    const fill = container.querySelector('#sd-progress-fill');
    const chip = container.querySelector('#sd-found-chip');
    const listWrap = container.querySelector('#sd-found-list');

    if (lbl) lbl.textContent = `Пронађене разлике: ${found} / ${total}`;
    if (fill) fill.style.width = `${pct}%`;
    if (chip) chip.textContent = completed ? '🏆 Све пронађено!' : `🔎 Остало још: ${total - found}`;

    if (listWrap) {
      const foundItems = sc.differences.filter((d) => foundIds.has(d.id));
      listWrap.innerHTML = foundItems.length
        ? foundItems.map((d) => `<span class="sd-found-chip">✓ ${escapeHtml(d.label)}</span>`).join('')
        : '<span class="sd-found-empty">Кликни на део где видиш разлику између леве и десне слике!</span>';
    }
  }

  function handleSceneWin(anchorEl) {
    completed = true;
    const sc = getScene();
    const lvlCfg = SPOT_DIFF_LEVELS.find((l) => l.level === currentLevel) || SPOT_DIFF_LEVELS[0];
    const isNew = typeof appState.markSpotDiffSolved === 'function'
      ? appState.markSpotDiffSolved(sc.id)
      : false;

    appState.addScore(isNew ? lvlCfg.rewardPts : 15);
    if (isNew) appState.addStars(lvlCfg.rewardStars);
    soundEngine.win();
    confetti3d.celebrationRain();
    if (anchorEl) spawnFloatingScore(`+${isNew ? lvlCfg.rewardPts : 15} 🏆`, anchorEl, 'bonus');
    showToast(`Око соколово! Пронашао/ла си свих ${sc.differences.length} разлика!`, {
      type: 'success',
      icon: '🔎',
      duration: 3400
    });
    if (appState.data.settings.soundEnabled) {
      speechEngine.speakText(`Браво! Пронашао си свих ${sc.differences.length} разлика!`);
    }

    const winSlot = container.querySelector('#sd-win-slot');
    if (winSlot) {
      const list = getLevelScenes();
      const isLastInLvl = sceneIdxInLevel + 1 >= list.length;
      winSlot.innerHTML = `
        <div class="maze-win-banner">
          <span>🎉 Браво! Свих <strong>${sc.differences.length}</strong> разлика на слици „${escapeHtml(sc.title)}“ је пронађено!</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-sd-win-replay" style="padding:8px 14px;font-size:14px;">↻ Опет</button>
            <button type="button" class="btn-3d btn-3d-mint" id="btn-sd-win-next" style="padding:8px 14px;font-size:14px;">
              ${isLastInLvl && currentLevel < 3 ? `Ниво ${currentLevel + 1} (${SPOT_DIFF_LEVELS[currentLevel].count} разлика) →` : 'Следећа слика →'}
            </button>
          </div>
        </div>
      `;
      winSlot.querySelector('#btn-sd-win-replay')?.addEventListener('click', () => {
        soundEngine.click();
        loadScene(currentLevel, sceneIdxInLevel);
      });
      winSlot.querySelector('#btn-sd-win-next')?.addEventListener('click', () => {
        soundEngine.click();
        if (isLastInLvl && currentLevel < 3) loadScene(currentLevel + 1, 0);
        else loadScene(currentLevel, sceneIdxInLevel + 1);
      });
    }
    updateHudDom();
  }

  function handleBoardClick(svgEl, ev) {
    if (completed || destroyed) return;
    const rect = svgEl.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 560;
    const y = ((ev.clientY - rect.top) / rect.height) * 400;
    const sc = getScene();

    // Пронађи најближу непронађену разлику у домету клика
    let best = null;
    let bestDist = Infinity;
    for (const d of sc.differences) {
      if (foundIds.has(d.id)) continue;
      const dist = Math.hypot(x - d.cx, y - d.cy);
      const hitRadius = Math.max(30, d.r + 6);
      if (dist <= hitRadius && dist < bestDist) {
        best = d;
        bestDist = dist;
      }
    }

    if (best) {
      foundIds.add(best.id);
      if (hintDiffId === best.id) hintDiffId = null;
      soundEngine.correct();
      appState.addScore(5);
      syncBothSvgs();
      updateHudDom();
      showToast(`✓ Пронађено: ${best.label}!`, { type: 'success', icon: '🔎', duration: 1900 });
      if (foundIds.size >= sc.differences.length) {
        handleSceneWin(svgEl);
      }
    } else {
      // Провери да ли је кликнуо на већ пронађену разлику (немој кажњавати)
      const alreadyHit = sc.differences.some((d) => foundIds.has(d.id) && Math.hypot(x - d.cx, y - d.cy) <= Math.max(28, d.r));
      if (alreadyHit) return;
      soundEngine.wrong();
      showMissRipple(svgEl, x, y);
    }
  }

  function render() {
    const list = getLevelScenes();
    const sc = getScene();
    const total = sc.differences.length;
    const solved = appState.data.progress.spotDiffSolvedIds || [];

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:#ECFDF5;box-shadow:0 4px 0 #A7F3D0;" aria-hidden="true">${renderKidsIcon('ui_spot_diff', 'title-svg-icon')}</div>
              <div>
                <h1>Пронађи разлике</h1>
                <p class="game-subtitle">Пажљиво упореди две слике и кликни на сваку разлику да је заокружиш!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Број разлика">
            ${SPOT_DIFF_LEVELS.map((l) => `
              <button type="button" class="level-pill ${l.level === currentLevel ? 'active' : ''}" data-sd-level="${l.level}">
                🔎 ${l.title}: ${l.desc}
              </button>
            `).join('')}
          </div>

          <div class="cd-picture-pills" aria-label="Слике у нивоу">
            ${list.map((s, idx) => `
              <button type="button" class="math-topic-pill cd-pic-pill ${idx === sceneIdxInLevel ? 'active' : ''} ${solved.includes(s.id) ? 'solved' : ''}" data-sd-scene="${idx}">
                ${solved.includes(s.id) ? '✓ ' : ''}${escapeHtml(s.title)} (${s.differences.length})
              </button>
            `).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="sd-progress-label">Пронађене разлике: 0 / ${total}</span>
          <div class="progress-track">
            <div class="progress-fill" id="sd-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="sd-found-chip">🔎 Остало још: ${total}</span>
        </div>

        <div class="game-stage">
          <div id="sd-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

          <div class="sd-compare-grid">
            <div class="sd-image-panel">
              <div class="sd-panel-label">Слика 1</div>
              <svg id="sd-svg-left" class="sd-scene-svg" viewBox="0 0 560 400" role="img" aria-label="Лева слика: ${escapeHtml(sc.title)}"></svg>
            </div>
            <div class="sd-image-panel">
              <div class="sd-panel-label">Слика 2</div>
              <svg id="sd-svg-right" class="sd-scene-svg" viewBox="0 0 560 400" role="img" aria-label="Десна слика: ${escapeHtml(sc.title)}"></svg>
            </div>
          </div>

          <div class="sd-found-list" id="sd-found-list"></div>

          <div class="game-tools-row">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-sd-hint">💡 Помоћ (покажи једну)</button>
            <button type="button" class="btn-3d btn-3d-neutral" id="btn-sd-reset">↻ Почни поново</button>
          </div>
        </div>
      </section>
    `;

    syncBothSvgs();
    updateHudDom();

    container.querySelector('#btn-game-back-menu')?.addEventListener('click', () => {
      if (onBackHome) onBackHome();
    });

    container.querySelectorAll('.level-pill[data-sd-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.sdLevel);
        if (lvl === currentLevel) return;
        soundEngine.click();
        loadScene(lvl, 0);
      });
    });

    container.querySelectorAll('.cd-pic-pill[data-sd-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.click();
        loadScene(currentLevel, Number(btn.dataset.sdScene));
      });
    });

    container.querySelector('#btn-sd-hint')?.addEventListener('click', () => {
      if (completed) return;
      const scNow = getScene();
      const unfound = scNow.differences.find((d) => !foundIds.has(d.id));
      if (!unfound) return;
      soundEngine.click();
      hintDiffId = unfound.id;
      syncBothSvgs();
      showToast(`Погледај где трепери жути круг: ${unfound.label}!`, { type: 'info', icon: '💡', duration: 2200 });
    });

    container.querySelector('#btn-sd-reset')?.addEventListener('click', () => {
      soundEngine.click();
      loadScene(currentLevel, sceneIdxInLevel);
    });

    const leftSvg = container.querySelector('#sd-svg-left');
    const rightSvg = container.querySelector('#sd-svg-right');
    if (leftSvg) leftSvg.addEventListener('click', (ev) => handleBoardClick(leftSvg, ev));
    if (rightSvg) rightSvg.addEventListener('click', (ev) => handleBoardClick(rightSvg, ev));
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
