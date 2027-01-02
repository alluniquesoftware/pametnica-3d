/**
 * ЗАБАВА — Игра меморије (3Д картице, 4 нивоа тежине)
 * - Ниво 1 (Лако): 4×4 (16 картица — 8 парова)
 * - Ниво 2 (Средње): 5×4 (20 картица — 10 парова)
 * - Ниво 3 (Теже): 6×4 (24 картице — 12 парова)
 * - Ниво 4 (Мајстор): 6×5 (30 картица — 15 парова)
 * Глатка 3Д окретања без треперења (циљано ажурирање DOM-а), насумичан избор картица сваку партију.
 */

import { appState } from '../core/state.js?v=30';
import { renderKidsIcon } from '../data/iconPack.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { confetti3d } from '../effects/confetti3d.js?v=30';
import {
  escapeHtml,
  showToast,
  showLevelUpOfferModal,
  spawnFloatingScore,
  shuffleArray
} from '../core/ui.js?v=30';

export const MEMORY_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: '4×4', cols: 4, rows: 4, pairs: 8, rewardPts: 30, rewardStars: 1 },
  { level: 2, title: 'Ниво 2', desc: '5×4', cols: 5, rows: 4, pairs: 10, rewardPts: 45, rewardStars: 2 },
  { level: 3, title: 'Ниво 3', desc: '6×4', cols: 6, rows: 4, pairs: 12, rewardPts: 60, rewardStars: 2 },
  { level: 4, title: 'Ниво 4', desc: '6×5', cols: 6, rows: 5, pairs: 15, rewardPts: 80, rewardStars: 3 }
];

export const MEMORY_CARD_POOL = [
  { key: 'dog', icon: '🐶', label: 'КУЦА', tint: '#FFF2E6' },
  { key: 'cat', icon: '🐱', label: 'МАЦА', tint: '#FFF5EB' },
  { key: 'rabbit', icon: '🐰', label: 'ЗЕКА', tint: '#FFF0F6' },
  { key: 'bear', icon: '🐻', label: 'МЕДА', tint: '#FBF2E6' },
  { key: 'fox', icon: '🦊', label: 'ЛИЈА', tint: '#FFF1E6' },
  { key: 'lion', icon: '🦁', label: 'ЛАВ', tint: '#FFF7E0' },
  { key: 'panda', icon: '🐼', label: 'ПАНДА', tint: '#F0F6FA' },
  { key: 'frog', icon: '🐸', label: 'ЖАБА', tint: '#ECFFF2' },
  { key: 'butterfly', icon: '🦋', label: 'ЛЕПТИР', tint: '#EDF6FF' },
  { key: 'bee', icon: '🐝', label: 'ПЧЕЛА', tint: '#FFFBE6' },
  { key: 'turtle', icon: '🐢', label: 'КОРЊАЧА', tint: '#EBFFF3' },
  { key: 'dolphin', icon: '🐬', label: 'ДЕЛФИН', tint: '#EAF7FF' },
  { key: 'owl', icon: '🦉', label: 'СОВА', tint: '#F5F0FF' },
  { key: 'unicorn', icon: '🦄', label: 'ЈЕДНОРОГ', tint: '#FDF0FF' },
  { key: 'dino', icon: '🦖', label: 'ДИНО', tint: '#EEFFF2' },
  { key: 'apple', icon: '🍎', label: 'ЈАБУКА', tint: '#FFF0F0' },
  { key: 'strawberry', icon: '🍓', label: 'ЈАГОДА', tint: '#FFF0F4' },
  { key: 'watermelon', icon: '🍉', label: 'ЛУБЕНИЦА', tint: '#EEFFF4' },
  { key: 'banana', icon: '🍌', label: 'БАНАНА', tint: '#FFFCE6' },
  { key: 'sunflower', icon: '🌻', label: 'ЦВЕТ', tint: '#FFF9E3' },
  { key: 'rainbow', icon: '🌈', label: 'ДУГА', tint: '#F0F8FF' },
  { key: 'star', icon: '⭐', label: 'ЗВЕЗДА', tint: '#FFFCE5' },
  { key: 'rocket', icon: '🚀', label: 'РАКЕТА', tint: '#EEF4FF' },
  { key: 'train', icon: '🚂', label: 'ВОЗ', tint: '#FFF2EE' },
  { key: 'balloon', icon: '🎈', label: 'БАЛОН', tint: '#FFF0F2' },
  { key: 'ball', icon: '⚽', label: 'ЛОПТА', tint: '#F2F6FA' },
  { key: 'icecream', icon: '🍦', label: 'СЛАДОЛЕД', tint: '#FFF3F8' },
  { key: 'cake', icon: '🎂', label: 'ТОРТА', tint: '#FFF4EC' }
];

let activeMatchPopupCleanup = null;

export function dismissMatchedCardPopup() {
  if (typeof activeMatchPopupCleanup === 'function') {
    const fn = activeMatchPopupCleanup;
    activeMatchPopupCleanup = null;
    fn(false);
  }
}

/**
 * Приказује велику искачућу картицу када се споји пар у меморији и чита назив наглас.
 */
export function showMatchedCardPopup(
  card,
  {
    badgeText = '✨ Пронађен пар!',
    badgeStyle = 'default', // 'default' | 'bonus' | 'p0' | 'p1'
    spokenText = null,
    duration = 1600,
    onClose = null
  } = {}
) {
  dismissMatchedCardPopup();
  if (!card) {
    if (onClose) onClose();
    return;
  }

  const backdrop = document.createElement('div');
  backdrop.className = 'memory-match-popup-backdrop';
  backdrop.setAttribute('role', 'status');
  backdrop.setAttribute('aria-live', 'polite');
  backdrop.innerHTML = `
    <div class="memory-match-popup-card" style="background:${card.tint || '#FFFDF7'};">
      <div class="memory-match-popup-sparkles" aria-hidden="true">✨</div>
      <div class="memory-match-popup-icon">${renderKidsIcon(card.key, 'memory-popup-svg')}</div>
      <div class="memory-match-popup-label">${escapeHtml(card.label)}</div>
      ${badgeText ? `<div class="memory-match-popup-badge badge-${badgeStyle}">${escapeHtml(badgeText)}</div>` : ''}
    </div>
  `;

  document.body.appendChild(backdrop);

  const textToSpeak = spokenText !== null ? spokenText : card.label;
  if (textToSpeak) {
    speechEngine.speakText(textToSpeak, { rate: 0.92 });
  }

  let closed = false;
  let timerId = null;

  const close = (invokeCallback = true) => {
    if (closed) return;
    closed = true;
    if (timerId) clearTimeout(timerId);
    if (activeMatchPopupCleanup === close) activeMatchPopupCleanup = null;
    backdrop.classList.add('is-closing');
    setTimeout(() => {
      backdrop.remove();
    }, 180);
    if (invokeCallback && typeof onClose === 'function') {
      onClose();
    }
  };

  activeMatchPopupCleanup = close;
  backdrop.addEventListener('click', () => close(true));
  timerId = setTimeout(() => close(true), duration);
}

export function mountMemoryGame(container, { onBackHome, embeddedInFunHub = false } = {}) {
  const solvedStart = appState.data.progress.memorySolvedLevels || [];
  const firstUnsolved = MEMORY_LEVELS.find((l) => !solvedStart.includes(l.level)) || MEMORY_LEVELS[0];

  let currentLevel = firstUnsolved.level;
  let cards = [];
  let flippedIndices = [];
  let matchedCount = 0;
  let moves = 0;
  let streak = 0;
  let boardLocked = false;
  let completed = false;
  let destroyed = false;
  let firstRender = true;
  let offeredLevels = new Set();
  let activeTimers = new Set();

  function scheduleTimer(fn, ms) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      if (!destroyed) fn();
    }, ms);
    activeTimers.add(id);
    return id;
  }

  function clearAllTimers() {
    dismissMatchedCardPopup();
    speechEngine.stop();
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers.clear();
  }

  function getLevelConfig(lvl) {
    return MEMORY_LEVELS.find((l) => l.level === lvl) || MEMORY_LEVELS[0];
  }

  function buildDeckForLevel(lvl) {
    const cfg = getLevelConfig(lvl);
    const chosen = shuffleArray(MEMORY_CARD_POOL).slice(0, cfg.pairs);
    const doubled = [];
    chosen.forEach((item, pairIdx) => {
      doubled.push({ uid: `${item.key}-a-${pairIdx}`, ...item, flipped: false, matched: false });
      doubled.push({ uid: `${item.key}-b-${pairIdx}`, ...item, flipped: false, matched: false });
    });
    return shuffleArray(doubled);
  }

  function startLevel(lvl) {
    clearAllTimers();
    currentLevel = Math.min(4, Math.max(1, lvl));
    cards = buildDeckForLevel(currentLevel);
    flippedIndices = [];
    matchedCount = 0;
    moves = 0;
    streak = 0;
    boardLocked = false;
    completed = false;
    renderView();
  }

  function getCardEl(idx) {
    return container.querySelector(`.memory-card-btn[data-card-idx="${idx}"]`);
  }

  function updateHudDom() {
    const cfg = getLevelConfig(currentLevel);
    const pct = Math.round((matchedCount / cfg.pairs) * 100);
    const solvedLevels = appState.data.progress.memorySolvedLevels || [];
    const bestMoves = appState.data.progress.memoryBestMoves?.[currentLevel] || 0;

    const progLabel = container.querySelector('#mem-progress-label');
    const progFill = container.querySelector('#mem-progress-fill');
    const movesChip = container.querySelector('#mem-moves-chip');
    const streakChip = container.querySelector('#mem-streak-chip');
    const bestChip = container.querySelector('#mem-best-chip');

    if (progLabel) progLabel.textContent = `Пронађени парови: ${matchedCount} / ${cfg.pairs}`;
    if (progFill) progFill.style.width = `${pct}%`;
    if (movesChip) movesChip.textContent = `👆 Потези: ${moves}`;
    if (streakChip) {
      streakChip.textContent = streak >= 2 ? `🔥 Серија ×${streak}` : `🃏 ${cfg.cols * cfg.rows} картица`;
    }
    if (bestChip) {
      bestChip.textContent = bestMoves > 0 ? `🏅 Рекорд: ${bestMoves} потеза` : `🎯 Ниво ${currentLevel}`;
    }

    container.querySelectorAll('.level-pill[data-mem-level]').forEach((btn) => {
      const lvl = Number(btn.dataset.memLevel);
      const isDone = solvedLevels.includes(lvl);
      const iconEl = btn.querySelector('.mem-lvl-icon');
      if (iconEl) iconEl.textContent = isDone ? '🏆' : '🃏';
    });
  }

  function renderWinBanner(isNewRecord) {
    const winSlot = container.querySelector('#mem-win-slot');
    if (!winSlot) return;
    const cfg = getLevelConfig(currentLevel);
    const hasNext = currentLevel < 4;
    winSlot.innerHTML = `
      <div class="maze-win-banner">
        <span>
          🎉 Браво! Сви парови су пронађени за <strong>${moves}</strong> потеза!
          ${isNewRecord ? ' 🏆 Нови рекорд!' : ''}
        </span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-3d btn-3d-sun" id="btn-mem-win-replay" style="padding:8px 14px;font-size:14px;">↻ Играј опет</button>
          ${hasNext
            ? `<button type="button" class="btn-3d btn-3d-mint" id="btn-mem-win-next" style="padding:8px 14px;font-size:14px;">Ниво ${currentLevel + 1} (${getLevelConfig(currentLevel + 1).desc}) →</button>`
            : ''
          }
        </div>
      </div>
    `;

    const replayBtn = winSlot.querySelector('#btn-mem-win-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        soundEngine.click();
        startLevel(currentLevel);
      });
    }
    const nextBtn = winSlot.querySelector('#btn-mem-win-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        soundEngine.click();
        startLevel(currentLevel + 1);
      });
    }
  }

  function handleWin(anchorEl) {
    completed = true;
    const cfg = getLevelConfig(currentLevel);
    let isNewRecord = false;
    if (typeof appState.markMemoryLevelSolved === 'function') {
      ({ isNewRecord } = appState.markMemoryLevelSolved(currentLevel, moves));
    } else {
      if (!Array.isArray(appState.data.progress.memorySolvedLevels)) {
        appState.data.progress.memorySolvedLevels = [];
      }
      if (!appState.data.progress.memorySolvedLevels.includes(currentLevel)) {
        appState.data.progress.memorySolvedLevels.push(currentLevel);
      }
      if (!appState.data.progress.memoryBestMoves) appState.data.progress.memoryBestMoves = {};
      const prev = Number(appState.data.progress.memoryBestMoves[currentLevel]) || 0;
      if (prev === 0 || moves < prev) {
        appState.data.progress.memoryBestMoves[currentLevel] = moves;
        isNewRecord = true;
      }
      appState.persist();
    }

    appState.addScore(cfg.rewardPts);
    appState.addStars(cfg.rewardStars);
    soundEngine.win();
    confetti3d.celebrationRain();

    spawnFloatingScore(`+${cfg.rewardPts} 🏆`, anchorEl, 'bonus');
    showToast(
      `Одлично памћење! Ниво ${currentLevel} (${cfg.desc}) решен за ${moves} потеза (+${cfg.rewardPts} поена)!`,
      { type: 'success', icon: '🃏', duration: 3600 }
    );

    updateHudDom();
    renderWinBanner(isNewRecord);

    if (currentLevel < 4 && !offeredLevels.has(currentLevel)) {
      offeredLevels.add(currentLevel);
      const nextCfg = getLevelConfig(currentLevel + 1);
      scheduleTimer(() => {
        showLevelUpOfferModal({
          title: `Ниво ${currentLevel} (${cfg.desc}) је освојен!`,
          message: `Сјајно си пронашао/ла свих ${cfg.pairs} парова! Да ли желиш да испробаш тежи Ниво ${nextCfg.level} са ${nextCfg.cols * nextCfg.rows} картица (${nextCfg.desc})?`,
          nextLabel: `Пређи на Ниво ${nextCfg.level} (${nextCfg.desc}) →`,
          stayLabel: `Остани на Нивоу ${currentLevel}`,
          onAccept: () => {
            if (!destroyed) startLevel(nextCfg.level);
          }
        });
      }, 950);
    }
  }

  function handleCardClick(idx, btnEl) {
    if (destroyed || boardLocked || completed) return;
    const card = cards[idx];
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    btnEl.classList.add('is-flipped');
    btnEl.setAttribute('aria-pressed', 'true');
    soundEngine.click();

    flippedIndices.push(idx);
    if (flippedIndices.length < 2) return;

    moves += 1;
    const [firstIdx, secondIdx] = flippedIndices;
    const firstCard = cards[firstIdx];
    const secondCard = cards[secondIdx];
    const firstEl = getCardEl(firstIdx);
    const secondEl = getCardEl(secondIdx);

    if (firstCard.key === secondCard.key) {
      // Погодак пара!
      firstCard.matched = true;
      secondCard.matched = true;
      matchedCount += 1;
      streak += 1;
      flippedIndices = [];
      boardLocked = true;

      const pts = streak >= 2 ? 15 : 10;
      appState.addScore(pts);
      if (streak >= 2) {
        soundEngine.bonus();
        spawnFloatingScore(`+${pts} ★`, btnEl, 'bonus');
      } else {
        soundEngine.correct();
        spawnFloatingScore(`+${pts}`, btnEl, 'good');
      }

      if (firstEl) {
        firstEl.classList.add('is-matched');
        firstEl.disabled = true;
      }
      if (secondEl) {
        secondEl.classList.add('is-matched');
        secondEl.disabled = true;
      }

      updateHudDom();

      const cfg = getLevelConfig(currentLevel);
      const isLastPair = matchedCount >= cfg.pairs;

      showMatchedCardPopup(firstCard, {
        badgeText: streak >= 2 ? `🔥 Серија ×${streak}!` : '✨ Пронађен пар!',
        badgeStyle: streak >= 2 ? 'bonus' : 'default',
        spokenText: firstCard.label,
        duration: 1550,
        onClose: () => {
          if (destroyed) return;
          boardLocked = false;
          if (isLastPair) {
            handleWin(btnEl);
          }
        }
      });
    } else {
      // Промашај — кратко прикажи обе картице да дете запамти, па их врати
      streak = 0;
      boardLocked = true;
      updateHudDom();

      scheduleTimer(() => {
        soundEngine.wrong();
        if (firstEl) firstEl.classList.add('is-mismatch');
        if (secondEl) secondEl.classList.add('is-mismatch');
      }, 180);

      scheduleTimer(() => {
        firstCard.flipped = false;
        secondCard.flipped = false;
        if (firstEl) {
          firstEl.classList.remove('is-flipped', 'is-mismatch');
          firstEl.setAttribute('aria-pressed', 'false');
        }
        if (secondEl) {
          secondEl.classList.remove('is-flipped', 'is-mismatch');
          secondEl.setAttribute('aria-pressed', 'false');
        }
        flippedIndices = [];
        boardLocked = false;
      }, 820);
    }
  }

  function showPairHint() {
    if (destroyed || boardLocked || completed) return;

    // Пронађи први неупарен пар чије обе картице нису окренуте
    const byKey = new Map();
    let pairIndices = null;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      if (c.matched || c.flipped) continue;
      if (byKey.has(c.key)) {
        pairIndices = [byKey.get(c.key), i];
        break;
      }
      byKey.set(c.key, i);
    }

    if (!pairIndices) {
      showToast('Све преостале картице су већ окренуте!', { type: 'info', icon: '💡' });
      return;
    }

    boardLocked = true;
    if (typeof soundEngine.hint === 'function') {
      soundEngine.hint();
    } else {
      soundEngine.click();
    }
    const [a, b] = pairIndices;
    const elA = getCardEl(a);
    const elB = getCardEl(b);

    [elA, elB].forEach((el) => {
      if (el) el.classList.add('is-flipped', 'is-hint-peek');
    });

    showToast('Погледај брзо овај пар и запамти где се налази!', { type: 'info', icon: '👀', duration: 2000 });

    scheduleTimer(() => {
      [elA, elB].forEach((el) => {
        if (el) el.classList.remove('is-flipped', 'is-hint-peek');
      });
      boardLocked = false;
    }, 1300);
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;
    const solvedLevels = appState.data.progress.memorySolvedLevels || [];

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sky-soft);box-shadow:0 4px 0 #B5D9FF;" aria-hidden="true">${renderKidsIcon('ui_memory', 'title-svg-icon')}</div>
              <div>
                <h1>Игра меморије</h1>
                <p class="game-subtitle">Окрећи по две 3Д картице и пронађи све исте парове • 4 нивоа тежине!</p>
              </div>
            </div>
            ${embeddedInFunHub ? '' : `<button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>`}
          </div>

          <div class="level-pills" role="tablist" aria-label="Нивои игре меморије">
            ${MEMORY_LEVELS.map((m) => {
              const isDone = solvedLevels.includes(m.level);
              const isActive = m.level === currentLevel;
              return `
                <button
                  type="button"
                  class="level-pill ${isActive ? 'active' : ''}"
                  data-mem-level="${m.level}"
                  aria-selected="${isActive}"
                >
                  <span class="mem-lvl-icon">${isDone ? '🏆' : '🃏'}</span>
                  <span>${m.title} (${m.desc})</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="mem-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="mem-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="mem-moves-chip"></span>
        </div>

        <div class="game-stage" id="mem-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-mem-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.memLevel);
        if (lvl === currentLevel) return;
        soundEngine.click();
        startLevel(lvl);
      });
    });
  }

  function renderView() {
    ensureShell();
    const cfg = getLevelConfig(currentLevel);
    const solvedLevels = appState.data.progress.memorySolvedLevels || [];
    const bestMoves = appState.data.progress.memoryBestMoves?.[currentLevel] || 0;
    const pct = Math.round((matchedCount / cfg.pairs) * 100);

    container.querySelectorAll('.level-pill[data-mem-level]').forEach((btn) => {
      const lvl = Number(btn.dataset.memLevel);
      const isDone = solvedLevels.includes(lvl);
      const isActive = lvl === currentLevel;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      const ic = btn.querySelector('.mem-lvl-icon');
      if (ic) ic.textContent = isDone ? '🏆' : '🃏';
    });

    const lbl = container.querySelector('#mem-progress-label');
    const fill = container.querySelector('#mem-progress-fill');
    const movesEl = container.querySelector('#mem-moves-chip');
    if (lbl) lbl.textContent = `Пронађени парови: ${matchedCount} / ${cfg.pairs}`;
    if (fill) fill.style.width = `${pct}%`;
    if (movesEl) movesEl.textContent = `👆 Потези: ${moves}`;

    const stageEl = container.querySelector('#mem-game-stage');
    if (!stageEl) return;

    stageEl.innerHTML = `
      <div class="memory-toolbar">
        <span class="memory-stat-chip" id="mem-streak-chip">🃏 ${cfg.cols * cfg.rows} картица</span>
        <span class="memory-stat-chip memory-stat-best" id="mem-best-chip">
          ${bestMoves > 0 ? `🏅 Рекорд: ${bestMoves} потеза` : `🎯 Ниво ${currentLevel}`}
        </span>
        <button type="button" class="btn-audio-3d" id="btn-mem-read-help">🔊 Прочитај упутство</button>
        <button type="button" class="btn-audio-3d btn-audio-spell" id="btn-mem-hint">💡 Откриј пар</button>
      </div>

      <div id="mem-win-slot" style="width:100%;display:flex;justify-content:center;"></div>

      <div
        class="memory-grid memory-grid-lvl-${currentLevel}"
        data-level="${currentLevel}"
        role="grid"
        aria-label="Табла меморије ${cfg.desc}"
      >
        ${cards.map((card, idx) => `
          <button
            type="button"
            class="memory-card-btn memory-theme-${currentLevel}"
            data-card-idx="${idx}"
            aria-label="Картица ${idx + 1}"
            aria-pressed="false"
          >
            <span class="memory-card-inner">
              <span class="memory-card-back" aria-hidden="true">
                <span class="memory-back-star">★</span>
              </span>
              <span class="memory-card-front" style="background:${card.tint};">
                ${renderKidsIcon(card.key, 'memory-svg-icon')}
                <span class="memory-front-label">${escapeHtml(card.label)}</span>
              </span>
            </span>
          </button>
        `).join('')}
      </div>

      <div class="game-actions-row">
        <button type="button" class="btn-3d btn-3d-sun" id="btn-mem-restart">↻ Нова игра (промешај)</button>
        ${currentLevel < 4
          ? `<button type="button" class="btn-3d btn-3d-mint" id="btn-mem-next-lvl">Тежи ниво (${getLevelConfig(currentLevel + 1).desc}) →</button>`
          : `<button type="button" class="btn-3d btn-3d-neutral" id="btn-mem-first-lvl">← Врати на Ниво 1 (4×4)</button>`
        }
      </div>
    `;

    stageEl.querySelectorAll('.memory-card-btn[data-card-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleCardClick(Number(btn.dataset.cardIdx), btn);
      });
    });

    const readBtn = stageEl.querySelector('#btn-mem-read-help');
    if (readBtn) {
      readBtn.addEventListener('click', () => {
        if (readBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(
          `Игра меморије, ниво ${currentLevel}. Окрећи по две картице и пронађи свих ${cfg.pairs} истих парова.`,
          {
            onStateChange: (active) => {
              readBtn.classList.toggle('is-speaking', active);
              readBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај упутство';
            }
          }
        );
      });
    }

    const hintBtn = stageEl.querySelector('#btn-mem-hint');
    if (hintBtn) hintBtn.addEventListener('click', showPairHint);

    const restartBtn = stageEl.querySelector('#btn-mem-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        soundEngine.click();
        startLevel(currentLevel);
      });
    }

    const nextLvlBtn = stageEl.querySelector('#btn-mem-next-lvl');
    if (nextLvlBtn) {
      nextLvlBtn.addEventListener('click', () => {
        soundEngine.click();
        startLevel(currentLevel + 1);
      });
    }

    const firstLvlBtn = stageEl.querySelector('#btn-mem-first-lvl');
    if (firstLvlBtn) {
      firstLvlBtn.addEventListener('click', () => {
        soundEngine.click();
        startLevel(1);
      });
    }
  }

  startLevel(currentLevel);

  return {
    refresh() {
      if (!destroyed) startLevel(currentLevel);
    },
    destroy() {
      destroyed = true;
      clearAllTimers();
    }
  };
}
