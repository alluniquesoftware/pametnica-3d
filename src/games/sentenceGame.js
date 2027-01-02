/**
 * ИГРА 2: Слагање реченица (3Д плочице са речима + сметње)
 * Глатка DOM ажурирања без треперења, помоћ након пар промашаја и понуда за тежи ниво.
 */

import { renderEnhancedMediaHtml, renderKidsIcon } from '../data/iconPack.js?v=26';
import { renderSentenceSceneHtml } from '../data/sentenceScenes.js?v=26';
import { appState, UNLOCK_THRESHOLDS } from '../core/state.js?v=26';
import { soundEngine } from '../audio/soundEngine.js?v=26';
import { speechEngine } from '../audio/speechEngine.js?v=26';
import { confetti3d } from '../effects/confetti3d.js?v=26';
import {
  escapeHtml,
  showToast,
  showLevelUpOfferModal,
  spawnFloatingScore,
  animateTileFly,
  shuffleArray
} from '../core/ui.js?v=26';

const SENTENCE_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: '3 речи' },
  { level: 2, title: 'Ниво 2', desc: '4 речи' },
  { level: 3, title: 'Ниво 3', desc: '5+ речи' }
];

export function mountSentenceGame(container, { onBackHome } = {}) {
  let currentLevel = Math.min(appState.data.progress.sentenceUnlockedLevel, 3);
  let deck = [];
  let currentIndex = 0;
  let lastSentenceId = null;
  let targetTokens = [];
  let slots = [];
  let reservedSlots = [];
  let goldFlags = [];
  let tiles = [];
  let mistakes = 0;
  let consecutiveMistakes = 0;
  let hintRevealedTileId = null;
  let completed = false;
  let autoNextTimer = null;
  let destroyed = false;
  let firstRender = true;
  let offeredLevels = new Set();

  function clearTimers() {
    speechEngine.stop();
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  function getItemsForLevel(lvl) {
    return appState.data.sentences.filter((s) => s.level === lvl);
  }

  function tokenizeSentence(str) {
    return str.trim().split(/\s+/).filter(Boolean);
  }

  function buildShuffledDeck(lvl, avoidFirstId = null) {
    const items = getItemsForLevel(lvl);
    const solved = new Set(appState.data.progress.sentenceSolvedIds || []);
    const unsolved = shuffleArray(items.filter((s) => !solved.has(s.id)));
    const alreadySolved = shuffleArray(items.filter((s) => solved.has(s.id)));
    const nextDeck = [...unsolved, ...alreadySolved];

    if (avoidFirstId && nextDeck.length > 1 && nextDeck[0].id === avoidFirstId) {
      const swapIdx = nextDeck.findIndex((s, i) => i > 0 && s.id !== avoidFirstId);
      if (swapIdx > 0) {
        [nextDeck[0], nextDeck[swapIdx]] = [nextDeck[swapIdx], nextDeck[0]];
      }
    }
    return nextDeck;
  }

  function startLevel(lvl) {
    currentLevel = lvl;
    deck = buildShuffledDeck(lvl, lastSentenceId);
    startSentence(0);
  }

  function startSentence(index = 0) {
    clearTimers();
    if (deck.length === 0) {
      deck = buildShuffledDeck(currentLevel, lastSentenceId);
    }
    if (deck.length === 0) {
      renderFull();
      return;
    }

    if (index >= deck.length) {
      deck = buildShuffledDeck(currentLevel, lastSentenceId);
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = deck.length - 1;
    } else {
      currentIndex = index;
    }

    const item = deck[currentIndex];
    lastSentenceId = item.id;
    targetTokens = tokenizeSentence(item.sentence);
    slots = new Array(targetTokens.length).fill(null);
    reservedSlots = new Array(targetTokens.length).fill(null);
    goldFlags = new Array(targetTokens.length).fill(false);
    mistakes = 0;
    consecutiveMistakes = 0;
    hintRevealedTileId = null;
    completed = false;

    const cleanTargetUpper = new Set(targetTokens.map((t) => t.toUpperCase()));
    const rawTiles = targetTokens.map((word, idx) => ({
      id: `st-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      text: word,
      used: false,
      colorIdx: idx % 5
    }));

    const distractors = (item.distractors || [])
      .map((d) => String(d).trim())
      .filter((d) => d && !cleanTargetUpper.has(d.toUpperCase()));

    distractors.forEach((word, idx) => {
      rawTiles.push({
        id: `sd-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        text: word,
        used: false,
        colorIdx: (targetTokens.length + idx) % 5
      });
    });

    tiles = shuffleArray(rawTiles);
    renderFull();
  }

  function updateSlotDom(idx, word, isGold) {
    const slotEl = container.querySelector(`.sentence-slot[data-slot-idx="${idx}"]`);
    if (!slotEl) return;
    slotEl.textContent = word;
    slotEl.classList.remove('next-target');
    slotEl.classList.add('filled', 'just-placed');
    if (isGold) slotEl.classList.add('gold-hit');
    setTimeout(() => slotEl.classList.remove('just-placed'), 320);

    const nextIdx = reservedSlots.findIndex((s) => s === null);
    container.querySelectorAll('.sentence-slot').forEach((el) => {
      const i = Number(el.dataset.slotIdx);
      el.classList.toggle('next-target', !completed && i === nextIdx);
    });
  }

  function clearHintHighlights() {
    hintRevealedTileId = null;
    container.querySelectorAll('.word-tile-3d.hint-highlight').forEach((el) => {
      el.classList.remove('hint-highlight');
    });
  }

  function highlightMatchingTile() {
    clearHintHighlights();
    const nextIdx = reservedSlots.findIndex((s) => s === null);
    if (nextIdx === -1) return null;
    const needed = targetTokens[nextIdx];
    const match = tiles.find((t) => !t.used && t.text.toUpperCase() === needed.toUpperCase());
    if (!match) return null;
    hintRevealedTileId = match.id;
    const btn = container.querySelector(`.word-tile-3d[data-tile-id="${match.id}"]`);
    if (btn) btn.classList.add('hint-highlight');
    return needed;
  }

  function updateHintBannerDom() {
    const slotWrap = container.querySelector('#sent-hint-slot');
    if (!slotWrap) return;

    if (completed || consecutiveMistakes < 2) {
      slotWrap.innerHTML = '';
      return;
    }

    const nextIdx = reservedSlots.findIndex((s) => s === null);
    if (nextIdx === -1) {
      slotWrap.innerHTML = '';
      return;
    }

    const neededWord = targetTokens[nextIdx];
    const firstLetter = [...neededWord][0] || '';
    const pos = nextIdx + 1;

    if (consecutiveMistakes >= 3 || hintRevealedTileId) {
      highlightMatchingTile();
      slotWrap.innerHTML = `
        <div class="hint-banner" role="alert">
          <div class="hint-banner-body">
            <span class="hint-banner-icon" aria-hidden="true">💡</span>
            <div>
              <strong>Предлог за ${pos}. реч:</strong> Пробај реч <strong>„${escapeHtml(neededWord)}”</strong> — означили смо је златним оквиром!
            </div>
          </div>
        </div>
      `;
    } else {
      slotWrap.innerHTML = `
        <div class="hint-banner" role="alert">
          <div class="hint-banner-body">
            <span class="hint-banner-icon" aria-hidden="true">💡</span>
            <div>
              <strong>Полако, размисли шта се дешава на слици:</strong> Следећа (${pos}.) реч почиње на слово <strong>„${escapeHtml(firstLetter)}”</strong>!
            </div>
          </div>
          <button type="button" class="hint-reveal-btn" id="btn-sent-show-tile">Означи реч</button>
        </div>
      `;
      const btn = slotWrap.querySelector('#btn-sent-show-tile');
      if (btn) {
        btn.addEventListener('click', () => {
          soundEngine.click();
          highlightMatchingTile();
          updateHintBannerDom();
        });
      }
    }
  }

  function updateProgressDom() {
    const items = getItemsForLevel(currentLevel);
    const unlocked = appState.data.progress.sentenceUnlockedLevel;
    const solvedIds = appState.data.progress.sentenceSolvedIds;
    const solvedInLevel = items.filter((s) => solvedIds.includes(s.id)).length;
    const pct = items.length ? Math.round((solvedInLevel / items.length) * 100) : 0;

    const labelEl = container.querySelector('#sent-progress-label');
    const fillEl = container.querySelector('#sent-progress-fill');
    const rightEl = container.querySelector('#sent-progress-right');

    if (labelEl) labelEl.textContent = `Ниво ${currentLevel}: решено ${solvedInLevel} / ${items.length}`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    if (rightEl) {
      if (currentLevel < 3 && unlocked > currentLevel) {
        rightEl.innerHTML = `<button type="button" class="level-up-inline-btn" id="btn-sent-go-next-level">Пређи на Ниво ${currentLevel + 1} →</button>`;
        const goBtn = rightEl.querySelector('#btn-sent-go-next-level');
        if (goBtn) {
          goBtn.addEventListener('click', () => {
            soundEngine.click();
            startLevel(currentLevel + 1);
          });
        }
      } else if (currentLevel < 3) {
        const rem = Math.max(0, Math.min(UNLOCK_THRESHOLDS.sentences, items.length) - solvedInLevel);
        rightEl.innerHTML = `<span class="streak-badge">🔓 Још ${rem} за Ниво ${currentLevel + 1}</span>`;
      } else {
        rightEl.innerHTML = `<span class="streak-badge">📖 Реченица ${deck.length ? currentIndex + 1 : 0} од ${deck.length}</span>`;
      }
    }

    container.querySelectorAll('.level-pill[data-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.level);
      const isLocked = lvl > unlocked;
      pill.disabled = isLocked;
      pill.classList.toggle('locked', isLocked);
      const iconSpan = pill.querySelector('.lvl-icon');
      if (iconSpan) iconSpan.textContent = isLocked ? '🔒' : '⭐';
    });
  }

  function handleTileClick(tileId, btnEl) {
    if (completed || destroyed) return;
    const item = deck[currentIndex];
    if (!item) return;

    const tile = tiles.find((t) => t.id === tileId);
    if (!tile || tile.used) return;

    const nextEmptyIdx = reservedSlots.findIndex((s) => s === null);
    if (nextEmptyIdx === -1) return;

    let matchedIdx = -1;
    let isSequentialBonus = false;

    if (targetTokens[nextEmptyIdx].toUpperCase() === tile.text.toUpperCase()) {
      matchedIdx = nextEmptyIdx;
      isSequentialBonus = true;
    } else {
      for (let i = 0; i < targetTokens.length; i++) {
        if (reservedSlots[i] === null && targetTokens[i].toUpperCase() === tile.text.toUpperCase()) {
          matchedIdx = i;
          break;
        }
      }
    }

    if (matchedIdx !== -1) {
      tile.used = true;
      reservedSlots[matchedIdx] = targetTokens[matchedIdx];
      consecutiveMistakes = 0;
      clearHintHighlights();
      updateHintBannerDom();

      btnEl.classList.add('used');
      btnEl.disabled = true;

      const slotEl = container.querySelector(`.sentence-slot[data-slot-idx="${matchedIdx}"]`);
      const points = isSequentialBonus ? 15 : 10;
      appState.addScore(points);

      if (isSequentialBonus) {
        soundEngine.bonus();
        spawnFloatingScore('+15 ★', slotEl || btnEl, 'bonus');
        const rect = (slotEl || btnEl).getBoundingClientRect();
        confetti3d.sparkleAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
      } else {
        soundEngine.correct();
        spawnFloatingScore('+10', slotEl || btnEl, 'good');
      }

      animateTileFly(btnEl, slotEl, () => {
        if (destroyed) return;
        slots[matchedIdx] = targetTokens[matchedIdx];
        goldFlags[matchedIdx] = isSequentialBonus;
        updateSlotDom(matchedIdx, targetTokens[matchedIdx], isSequentialBonus);
        checkCompletion(item);
      });
    } else {
      mistakes += 1;
      consecutiveMistakes += 1;
      appState.addScore(-2);
      soundEngine.wrong();
      spawnFloatingScore('-2', btnEl, 'bad');
      btnEl.classList.remove('wrong-flash');
      void btnEl.offsetWidth;
      btnEl.classList.add('wrong-flash');
      setTimeout(() => btnEl.classList.remove('wrong-flash'), 440);
      updateHintBannerDom();
    }
  }

  function checkCompletion(item) {
    if (slots.some((s) => s === null)) return;
    completed = true;
    clearHintHighlights();
    updateHintBannerDom();

    container.querySelectorAll('.word-tile-3d').forEach((b) => { b.disabled = true; });
    const cardEl = container.querySelector('.picture-card-3d');
    if (cardEl) {
      cardEl.classList.add('celebrate');
      const banner = document.createElement('div');
      banner.className = 'word-complete-banner';
      banner.textContent = mistakes === 0 ? '🌟 САВРШЕНО! +30' : '🎉 БРАВО!';
      cardEl.appendChild(banner);
    }

    const flawless = mistakes === 0;
    if (flawless) {
      appState.addScore(30);
      appState.addStars(2);
      confetti3d.celebrationRain();
      showToast('Савршена реченица без грешке! +30 бонус!', { type: 'success', icon: '🌟' });
    } else {
      appState.addStars(1);
      confetti3d.burst({ count: 48 });
      showToast('Браво! Тачно си сложио/ла реченицу!', { type: 'success', icon: '🎉' });
    }
    soundEngine.win();

    const progressRes = appState.markSentenceSolved(item.id, currentLevel);
    updateProgressDom();

    const nextLvl = currentLevel + 1;
    const reachedThreshold =
      currentLevel < 3 &&
      (progressRes.unlockedNew === nextLvl ||
        (progressRes.solvedInLevel >= progressRes.requiredToUnlock && !offeredLevels.has(nextLvl)));

    if (reachedThreshold) {
      offeredLevels.add(nextLvl);
      autoNextTimer = setTimeout(async () => {
        if (destroyed) return;
        soundEngine.levelUp();
        confetti3d.celebrationRain();
        const nextMeta = SENTENCE_LEVELS.find((m) => m.level === nextLvl);
        const goHarder = await showLevelUpOfferModal({
          title: `Одлично! Откључан је Ниво ${nextLvl}!`,
          message: `Решио/ла си ${progressRes.solvedInLevel} реченице на Нивоу ${currentLevel}. Желиш ли да пређеш на тежи ниво (${nextMeta?.desc || ''})?`,
          nextLabel: `Пређи на Ниво ${nextLvl} →`,
          stayLabel: `Остани на Нивоу ${currentLevel}`
        });
        if (destroyed) return;
        if (goHarder) {
          startLevel(nextLvl);
        } else {
          startSentence(currentIndex + 1);
        }
      }, 1150);
    } else {
      autoNextTimer = setTimeout(() => {
        if (!destroyed) startSentence(currentIndex + 1);
      }, 2100);
    }
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;
    const unlocked = appState.data.progress.sentenceUnlockedLevel;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--mint-soft);box-shadow:0 4px 0 #97E5C8;" aria-hidden="true">${renderKidsIcon('ui_sentences', 'title-svg-icon')}</div>
              <div>
                <h1>Слагање реченица</h1>
                <p class="game-subtitle">Погледај анимирану сцену, сложи речи правим редоследом и избегни уљезе!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Нивои реченица">
            ${SENTENCE_LEVELS.map((m) => {
              const isLocked = m.level > unlocked;
              const isActive = m.level === currentLevel;
              return `
                <button
                  type="button"
                  class="level-pill ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''}"
                  data-level="${m.level}"
                  ${isLocked ? 'disabled' : ''}
                  aria-selected="${isActive}"
                >
                  <span class="lvl-icon">${isLocked ? '🔒' : '⭐'}</span>
                  <span>${m.title} (${m.desc})</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="sent-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="sent-progress-fill" style="width:0%"></div>
          </div>
          <div id="sent-progress-right"></div>
        </div>

        <div class="game-stage" id="sent-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.level);
        if (lvl === currentLevel) return;
        soundEngine.click();
        startLevel(lvl);
      });
    });
  }

  function renderFull() {
    ensureShell();
    const item = deck[currentIndex];
    const nextEmptyIdx = reservedSlots.findIndex((s) => s === null);
    const stageEl = container.querySelector('#sent-game-stage');
    if (!stageEl) return;

    // Ажурирај активни ниво и напредак на истој страници без освежавања
    container.querySelectorAll('.level-pill[data-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.level);
      const isActive = lvl === currentLevel;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });
    updateProgressDom();

    stageEl.innerHTML = !item ? `
      <div class="empty-state-box">
        <div class="empty-emoji">📝</div>
        <h3>Нема реченица за овај ниво</h3>
        <p>Додај нове реченице кроз Админ панел (⚙️).</p>
      </div>
    ` : `
      <div class="picture-card-wrap">
        <div class="picture-card-3d picture-card-wide picture-card-scene ${completed ? 'celebrate' : ''}">
          ${renderSentenceSceneHtml(item, renderEnhancedMediaHtml)}
        </div>
      </div>

      <div class="audio-controls-bar">
        <button type="button" class="btn-audio-3d" id="btn-sent-read-task">🔊 Прочитај задатак</button>
        <button type="button" class="btn-audio-3d btn-audio-spell" id="btn-sent-read-words">🗣️ Реч по реч</button>
      </div>

      <div class="sentence-slots-tray" aria-label="Места за речи у реченици">
        ${slots.map((word, idx) => {
          const isNext = !completed && idx === nextEmptyIdx;
          const filledCls = word ? `filled ${goldFlags[idx] ? 'gold-hit' : ''}` : '';
          return `
            <div class="sentence-slot ${filledCls} ${isNext ? 'next-target' : ''}" data-slot-idx="${idx}">
              ${word ? escapeHtml(word) : `${idx + 1}.`}
            </div>
          `;
        }).join('')}
      </div>

      <div id="sent-hint-slot" style="width:100%;display:flex;justify-content:center;"></div>

      <div class="sentence-tiles-rack" aria-label="Понуђене речи">
        ${tiles.map((tile) => `
          <button
            type="button"
            class="word-tile-3d cube-color-${tile.colorIdx} ${tile.used ? 'used' : ''}"
            data-tile-id="${tile.id}"
            ${tile.used || completed ? 'disabled' : ''}
          >
            ${escapeHtml(tile.text)}
          </button>
        `).join('')}
      </div>

      <div class="game-tools-row">
        <button type="button" class="btn-3d btn-3d-sun" id="btn-sent-reset">↻ Поново ова реченица</button>
      </div>

      <nav class="game-nav-dock" aria-label="Претходна и следећа реченица">
        <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-sent-prev">
          ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
          <span>Претходна</span>
        </button>
        <span class="nav-dock-counter">Реченица ${currentIndex + 1} / ${deck.length}</span>
        <button type="button" class="nav-dock-btn nav-dock-next" id="btn-sent-next">
          <span>Следећа</span>
          ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
        </button>
      </nav>
    `;

    stageEl.querySelectorAll('.word-tile-3d[data-tile-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleTileClick(btn.dataset.tileId, btn);
      });
    });

    const readTaskBtn = stageEl.querySelector('#btn-sent-read-task');
    const readWordsBtn = stageEl.querySelector('#btn-sent-read-words');

    if (readTaskBtn && item) {
      readTaskBtn.addEventListener('click', () => {
        if (readTaskBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(`Погледај слику и сложи реченицу од ${targetTokens.length} речи правим редоследом.`, {
          onStateChange: (active) => {
            readTaskBtn.classList.toggle('is-speaking', active);
            readTaskBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај задатак';
          }
        });
      });
    }

    if (readWordsBtn && item) {
      readWordsBtn.addEventListener('click', () => {
        if (readWordsBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakWordByWord(targetTokens, {
          onStateChange: (active, idx) => {
            readWordsBtn.classList.toggle('is-speaking', active);
            readWordsBtn.textContent = active ? '⏹️ Заустави' : '🗣️ Реч по реч';
            stageEl.querySelectorAll('.sentence-slot').forEach((el) => {
              const sIdx = Number(el.dataset.slotIdx);
              el.classList.toggle('speaking-cue', active && sIdx === idx && slots[sIdx] === null);
            });
          }
        });
      });
    }

    const prevBtn = stageEl.querySelector('#btn-sent-prev');
    const resetBtn = stageEl.querySelector('#btn-sent-reset');
    const nextBtn = stageEl.querySelector('#btn-sent-next');
    if (prevBtn) prevBtn.addEventListener('click', () => { soundEngine.click(); startSentence(currentIndex - 1); });
    if (resetBtn) resetBtn.addEventListener('click', () => { soundEngine.click(); startSentence(currentIndex); });
    if (nextBtn) nextBtn.addEventListener('click', () => { soundEngine.click(); startSentence(currentIndex + 1); });
  }

  startLevel(currentLevel);

  return {
    refresh() {
      if (!destroyed) startLevel(currentLevel);
    },
    destroy() {
      destroyed = true;
      clearTimers();
    }
  };
}
