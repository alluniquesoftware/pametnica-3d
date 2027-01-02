/**
 * ИГРА 1: Слагање речи (3Д коцкице + слика)
 * Глатка, природна ажурирања DOM-а без треперења,
 * прогресивна помоћ након пар промашаја и понуда за прелазак на тежи ниво.
 */

import { SERBIAN_CYRILLIC_ALPHABET, CYRILLIC_LETTER_HINTS } from '../data/defaultData.js?v=27';
import { renderEnhancedMediaHtml, renderKidsIcon } from '../data/iconPack.js?v=27';
import { appState, UNLOCK_THRESHOLDS } from '../core/state.js?v=27';
import { soundEngine } from '../audio/soundEngine.js?v=27';
import { speechEngine } from '../audio/speechEngine.js?v=27';
import { confetti3d } from '../effects/confetti3d.js?v=27';
import {
  escapeHtml,
  showToast,
  showLevelUpOfferModal,
  spawnFloatingScore,
  animateTileFly,
  shuffleArray
} from '../core/ui.js?v=27';

const LEVEL_META = [
  { level: 1, title: 'Ниво 1', desc: '3 слова' },
  { level: 2, title: 'Ниво 2', desc: '4 слова' },
  { level: 3, title: 'Ниво 3', desc: '5 слова' },
  { level: 4, title: 'Ниво 4', desc: '6 слова' }
];

export function mountWordGame(container, { onBackHome } = {}) {
  let currentLevel = Math.min(appState.data.progress.wordUnlockedLevel, 4);
  let deck = [];
  let currentIndex = 0;
  let lastWordId = null;
  let slots = [];
  let reservedSlots = [];
  let goldFlags = [];
  let cubes = [];
  let mistakes = 0;
  let consecutiveMistakes = 0;
  let hintRevealedCubeId = null;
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

  function getWordsForLevel(lvl) {
    return appState.data.words.filter((w) => w.level === lvl);
  }

  /**
   * Прави насумичан шпил речи за ниво без понављања (прво нерешене, па решене).
   */
  function buildShuffledDeck(lvl, avoidFirstId = null) {
    const words = getWordsForLevel(lvl);
    const solved = new Set(appState.data.progress.wordSolvedIds || []);
    const unsolved = shuffleArray(words.filter((w) => !solved.has(w.id)));
    const alreadySolved = shuffleArray(words.filter((w) => solved.has(w.id)));
    const nextDeck = [...unsolved, ...alreadySolved];

    if (avoidFirstId && nextDeck.length > 1 && nextDeck[0].id === avoidFirstId) {
      const swapIdx = nextDeck.findIndex((w, i) => i > 0 && w.id !== avoidFirstId);
      if (swapIdx > 0) {
        [nextDeck[0], nextDeck[swapIdx]] = [nextDeck[swapIdx], nextDeck[0]];
      }
    }
    return nextDeck;
  }

  function buildCubesForWord(wordStr) {
    const letters = [...wordStr.toUpperCase()];
    const totalCubes = 10;
    const result = letters.map((ch, i) => ({
      id: `c-${i}-${Math.random().toString(36).slice(2, 6)}`,
      letter: ch,
      used: false,
      colorIdx: i % 5
    }));

    const neededDistractors = Math.max(0, totalCubes - letters.length);
    const pool = shuffleArray(
      SERBIAN_CYRILLIC_ALPHABET.filter((ch) => !letters.includes(ch))
    );

    for (let i = 0; i < neededDistractors; i++) {
      const ch = pool[i % pool.length];
      result.push({
        id: `d-${i}-${Math.random().toString(36).slice(2, 6)}`,
        letter: ch,
        used: false,
        colorIdx: (letters.length + i) % 5
      });
    }

    return shuffleArray(result);
  }

  function startLevel(lvl) {
    currentLevel = lvl;
    deck = buildShuffledDeck(lvl, lastWordId);
    startWord(0);
  }

  function startWord(index = 0) {
    clearTimers();
    if (deck.length === 0) {
      deck = buildShuffledDeck(currentLevel, lastWordId);
    }
    if (deck.length === 0) {
      renderFull();
      return;
    }
    if (index >= deck.length) {
      // Кад се прођу све речи у шпилу, промешај нови шпил без понављања последње речи
      deck = buildShuffledDeck(currentLevel, lastWordId);
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = deck.length - 1;
    } else {
      currentIndex = index;
    }
    const wordObj = deck[currentIndex];
    lastWordId = wordObj.id;
    const letters = [...wordObj.word.toUpperCase()];
    slots = new Array(letters.length).fill(null);
    reservedSlots = new Array(letters.length).fill(null);
    goldFlags = new Array(letters.length).fill(false);
    cubes = buildCubesForWord(wordObj.word);
    mistakes = 0;
    consecutiveMistakes = 0;
    hintRevealedCubeId = null;
    completed = false;
    renderFull();
  }

  // === Циљано ажурирање DOM-а без поновног рендеровања целе стране ===
  function updateSlotDom(idx, letter, isGold) {
    const slotEl = container.querySelector(`.letter-slot[data-slot-idx="${idx}"]`);
    if (!slotEl) return;
    slotEl.textContent = letter;
    slotEl.classList.remove('next-target');
    slotEl.classList.add('filled', 'just-placed');
    if (isGold) slotEl.classList.add('gold-hit');
    setTimeout(() => slotEl.classList.remove('just-placed'), 320);

    // Помери мирну златну ознаку на следећи празан слот
    const nextIdx = reservedSlots.findIndex((s) => s === null);
    container.querySelectorAll('.letter-slot').forEach((el) => {
      const i = Number(el.dataset.slotIdx);
      el.classList.toggle('next-target', !completed && i === nextIdx);
    });
  }

  function clearHintHighlights() {
    hintRevealedCubeId = null;
    container.querySelectorAll('.cube-3d.hint-highlight').forEach((el) => {
      el.classList.remove('hint-highlight');
    });
  }

  function highlightMatchingCubeForNextLetter(wordObj) {
    clearHintHighlights();
    const targetLetters = [...wordObj.word.toUpperCase()];
    const nextIdx = reservedSlots.findIndex((s) => s === null);
    if (nextIdx === -1) return null;
    const neededLetter = targetLetters[nextIdx];
    const matchCube = cubes.find((c) => !c.used && c.letter === neededLetter);
    if (!matchCube) return null;
    hintRevealedCubeId = matchCube.id;
    const cubeBtn = container.querySelector(`.cube-3d[data-cube-id="${matchCube.id}"]`);
    if (cubeBtn) cubeBtn.classList.add('hint-highlight');
    return neededLetter;
  }

  function updateHintBannerDom(wordObj) {
    const slotWrap = container.querySelector('#word-hint-slot');
    if (!slotWrap) return;

    if (completed || consecutiveMistakes < 2 || !wordObj) {
      slotWrap.innerHTML = '';
      return;
    }

    const targetLetters = [...wordObj.word.toUpperCase()];
    const nextIdx = reservedSlots.findIndex((s) => s === null);
    if (nextIdx === -1) {
      slotWrap.innerHTML = '';
      return;
    }

    const nextLetter = targetLetters[nextIdx];
    const anchorWord = CYRILLIC_LETTER_HINTS[nextLetter] || '';
    const positionText = nextIdx === 0 ? 'прво (1.)' : `${nextIdx + 1}.`;

    if (consecutiveMistakes >= 3 || hintRevealedCubeId) {
      highlightMatchingCubeForNextLetter(wordObj);
      slotWrap.innerHTML = `
        <div class="hint-banner" role="alert">
          <div class="hint-banner-body">
            <span class="hint-banner-icon" aria-hidden="true">💡</span>
            <div>
              <strong>Мала помоћ за ${positionText} слово:</strong>
              Пробај слово <strong>„${escapeHtml(nextLetter)}”</strong>${anchorWord ? ` (као у речи <strong>${escapeHtml(anchorWord)}</strong>)` : ''} — означили смо ти коцкицу златним оквиром!
            </div>
          </div>
        </div>
      `;
    } else {
      const tipText = nextIdx === 0
        ? `Изговори полако наглас шта видиш на слици и ослушни почетни глас. Тражимо <strong>${positionText} слово</strong>${anchorWord ? ` — чује се као на почетку речи <strong>${escapeHtml(anchorWord)}</strong>` : ''}!`
        : `Изговори реч полако слог по слог. Следеће је <strong>${positionText} слово</strong>${anchorWord ? ` — исто слово којим почиње реч <strong>${escapeHtml(anchorWord)}</strong>` : ''}!`;

      slotWrap.innerHTML = `
        <div class="hint-banner" role="alert">
          <div class="hint-banner-body">
            <span class="hint-banner-icon" aria-hidden="true">💡</span>
            <div>
              <strong>Полако, пробај овако:</strong> ${tipText}
            </div>
          </div>
          <button type="button" class="hint-reveal-btn" id="btn-word-show-cube">Означи коцкицу</button>
        </div>
      `;

      const revealBtn = slotWrap.querySelector('#btn-word-show-cube');
      if (revealBtn) {
        revealBtn.addEventListener('click', () => {
          soundEngine.click();
          highlightMatchingCubeForNextLetter(wordObj);
          updateHintBannerDom(wordObj);
        });
      }
    }
  }

  function updateProgressDom() {
    const words = getWordsForLevel(currentLevel);
    const unlocked = appState.data.progress.wordUnlockedLevel;
    const solvedIds = appState.data.progress.wordSolvedIds;
    const solvedInLevel = words.filter((w) => solvedIds.includes(w.id)).length;
    const pct = words.length > 0 ? Math.round((solvedInLevel / words.length) * 100) : 0;

    const labelEl = container.querySelector('#word-progress-label');
    const fillEl = container.querySelector('#word-progress-fill');
    const rightEl = container.querySelector('#word-progress-right');

    if (labelEl) labelEl.textContent = `Ниво ${currentLevel}: решено ${solvedInLevel} / ${words.length}`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    if (rightEl) {
      if (currentLevel < 4 && unlocked > currentLevel) {
        rightEl.innerHTML = `<button type="button" class="level-up-inline-btn" id="btn-word-go-next-level">Пређи на Ниво ${currentLevel + 1} →</button>`;
        const goBtn = rightEl.querySelector('#btn-word-go-next-level');
        if (goBtn) {
          goBtn.addEventListener('click', () => {
            soundEngine.click();
            startLevel(currentLevel + 1);
          });
        }
      } else if (currentLevel < 4) {
        const rem = Math.max(0, Math.min(UNLOCK_THRESHOLDS.words, words.length) - solvedInLevel);
        rightEl.innerHTML = `<span class="streak-badge">🔓 Још ${rem} за Ниво ${currentLevel + 1}</span>`;
      } else {
        rightEl.innerHTML = `<span class="streak-badge">✨ Реч ${deck.length ? currentIndex + 1 : 0} од ${deck.length}</span>`;
      }
    }

    // Откључај дугме нивоа у заглављу без поновног цртања целе стране
    container.querySelectorAll('.level-pill[data-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.level);
      const isLocked = lvl > unlocked;
      pill.disabled = isLocked;
      pill.classList.toggle('locked', isLocked);
      const iconSpan = pill.querySelector('.lvl-icon');
      if (iconSpan) iconSpan.textContent = isLocked ? '🔒' : '⭐';
    });
  }

  function handleCubeClick(cubeId, btnEl) {
    if (completed || destroyed) return;
    const wordObj = deck[currentIndex];
    if (!wordObj) return;

    const cube = cubes.find((c) => c.id === cubeId);
    if (!cube || cube.used) return;

    const targetLetters = [...wordObj.word.toUpperCase()];
    const nextEmptyIdx = reservedSlots.findIndex((s) => s === null);
    if (nextEmptyIdx === -1) return;

    let matchedIdx = -1;
    let isSequentialBonus = false;

    if (targetLetters[nextEmptyIdx] === cube.letter) {
      matchedIdx = nextEmptyIdx;
      isSequentialBonus = true;
    } else {
      for (let i = 0; i < targetLetters.length; i++) {
        if (reservedSlots[i] === null && targetLetters[i] === cube.letter) {
          matchedIdx = i;
          break;
        }
      }
    }

    if (matchedIdx !== -1) {
      cube.used = true;
      reservedSlots[matchedIdx] = cube.letter;
      consecutiveMistakes = 0;
      clearHintHighlights();
      updateHintBannerDom(wordObj);

      btnEl.classList.add('used');
      btnEl.disabled = true;

      const slotEl = container.querySelector(`.letter-slot[data-slot-idx="${matchedIdx}"]`);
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
        slots[matchedIdx] = cube.letter;
        goldFlags[matchedIdx] = isSequentialBonus;
        updateSlotDom(matchedIdx, cube.letter, isSequentialBonus);
        checkCompletion(wordObj);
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
      updateHintBannerDom(wordObj);
    }
  }

  function checkCompletion(wordObj) {
    if (slots.some((s) => s === null)) return;
    completed = true;
    clearHintHighlights();
    updateHintBannerDom(wordObj);

    // Онемогући преостале коцкице без поновног рендеровања
    container.querySelectorAll('.cube-3d').forEach((b) => { b.disabled = true; });
    const cardEl = container.querySelector('.picture-card-3d');
    if (cardEl) {
      cardEl.classList.add('celebrate');
      const banner = document.createElement('div');
      banner.className = 'word-complete-banner';
      banner.textContent = mistakes === 0 ? '🌟 БЕЗ ГРЕШКЕ! +30' : '🎉 БРАВО!';
      cardEl.appendChild(banner);
    }

    const flawless = mistakes === 0;
    if (flawless) {
      appState.addScore(30);
      appState.addStars(2);
      confetti3d.celebrationRain();
      showToast(`Сјајно! Реч „${wordObj.word}” без грешке (+30 бонус)!`, { type: 'success', icon: '🌟' });
    } else {
      appState.addStars(1);
      confetti3d.burst({ count: 48 });
      showToast(`Браво! Сложио/ла си реч „${wordObj.word}”!`, { type: 'success', icon: '🎉' });
    }
    soundEngine.win();

    const progressRes = appState.markWordSolved(wordObj.id, currentLevel);
    updateProgressDom();

    const nextLvl = currentLevel + 1;
    const reachedThreshold =
      currentLevel < 4 &&
      (progressRes.unlockedNew === nextLvl ||
        (progressRes.solvedInLevel >= progressRes.requiredToUnlock && !offeredLevels.has(nextLvl)));

    if (reachedThreshold) {
      offeredLevels.add(nextLvl);
      autoNextTimer = setTimeout(async () => {
        if (destroyed) return;
        soundEngine.levelUp();
        confetti3d.celebrationRain();
        const nextMeta = LEVEL_META.find((m) => m.level === nextLvl);
        const goHarder = await showLevelUpOfferModal({
          title: `Браво! Откључан је Ниво ${nextLvl}!`,
          message: `Успешно си решио/ла ${progressRes.solvedInLevel} речи на Нивоу ${currentLevel}. Желиш ли да пређеш на тежи ниво (${nextMeta?.desc || ''}) или да наставиш овде?`,
          nextLabel: `Пређи на Ниво ${nextLvl} →`,
          stayLabel: `Остани на Нивоу ${currentLevel}`
        });
        if (destroyed) return;
        if (goHarder) {
          startLevel(nextLvl);
        } else {
          startWord(currentIndex + 1);
        }
      }, 1150);
    } else {
      autoNextTimer = setTimeout(() => {
        if (!destroyed) startWord(currentIndex + 1);
      }, 1850);
    }
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;
    const unlocked = appState.data.progress.wordUnlockedLevel;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" aria-hidden="true">${renderKidsIcon('ui_words', 'title-svg-icon')}</div>
              <div>
                <h1>Слагање речи</h1>
                <p class="game-subtitle">Изабери 3Д коцкице са словима • Тачан редослед доноси +15 ★</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>
          <div class="level-pills" role="tablist" aria-label="Нивои тежине">
            ${LEVEL_META.map((m) => {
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
          <span class="progress-label" id="word-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="word-progress-fill" style="width: 0%"></div>
          </div>
          <div id="word-progress-right"></div>
        </div>

        <div class="game-stage" id="word-game-stage"></div>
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
    const wordObj = deck[currentIndex];
    const nextEmptyIdx = reservedSlots.findIndex((s) => s === null);
    const stageEl = container.querySelector('#word-game-stage');
    if (!stageEl) return;

    // Ажурирај активни ниво и траку напретка на истој страници без освежавања
    container.querySelectorAll('.level-pill[data-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.level);
      const isActive = lvl === currentLevel;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });
    updateProgressDom();

    stageEl.innerHTML = !wordObj ? `
      <div class="empty-state-box">
        <div class="empty-emoji">📦</div>
        <h3>Нема речи за овај ниво</h3>
        <p>Додај нове речи кроз Админ панел (⚙️).</p>
      </div>
    ` : `
      <div class="picture-card-wrap">
        <div class="picture-card-3d ${completed ? 'celebrate' : ''}">
          ${renderEnhancedMediaHtml(wordObj)}
        </div>
      </div>

      <div class="audio-controls-bar">
        <button type="button" class="btn-audio-3d" id="btn-word-read-task">🔊 Прочитај задатак</button>
        <button type="button" class="btn-audio-3d btn-audio-spell" id="btn-word-read-letters">🗣️ Слово по слово</button>
      </div>

      <div class="slots-tray" aria-label="Слотови за слова">
        ${slots.map((ch, idx) => {
          const isNext = !completed && idx === nextEmptyIdx;
          const filledCls = ch ? `filled ${goldFlags[idx] ? 'gold-hit' : ''}` : '';
          return `
            <div class="letter-slot ${filledCls} ${isNext ? 'next-target' : ''}" data-slot-idx="${idx}">
              ${ch ? escapeHtml(ch) : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div id="word-hint-slot" style="width:100%;display:flex;justify-content:center;"></div>

      <div class="cubes-rack" aria-label="Понуђене 3Д коцкице са словима">
        ${cubes.map((cube) => `
          <button
            type="button"
            class="cube-3d cube-color-${cube.colorIdx} ${cube.used ? 'used' : ''}"
            data-cube-id="${cube.id}"
            ${cube.used || completed ? 'disabled' : ''}
            aria-label="Слово ${escapeHtml(cube.letter)}"
          >
            ${escapeHtml(cube.letter)}
          </button>
        `).join('')}
      </div>

      <div class="game-tools-row">
        <button type="button" class="btn-3d btn-3d-sun" id="btn-word-reset">↻ Поново ова реч</button>
      </div>

      <nav class="game-nav-dock" aria-label="Претходна и следећа реч">
        <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-word-prev">
          ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
          <span>Претходна</span>
        </button>
        <span class="nav-dock-counter">Реч ${currentIndex + 1} / ${deck.length}</span>
        <button type="button" class="nav-dock-btn nav-dock-next" id="btn-word-next">
          <span>Следећа реч</span>
          ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
        </button>
      </nav>
    `;

    stageEl.querySelectorAll('.cube-3d[data-cube-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleCubeClick(btn.dataset.cubeId, btn);
      });
    });

    const readTaskBtn = stageEl.querySelector('#btn-word-read-task');
    const readLettersBtn = stageEl.querySelector('#btn-word-read-letters');

    if (readTaskBtn && wordObj) {
      readTaskBtn.addEventListener('click', () => {
        if (readTaskBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        const len = [...wordObj.word].length;
        speechEngine.speakText(`Погледај пажљиво слику и сложи реч од ${len} слова.`, {
          onStateChange: (active) => {
            readTaskBtn.classList.toggle('is-speaking', active);
            readTaskBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај задатак';
          }
        });
      });
    }

    if (readLettersBtn && wordObj) {
      readLettersBtn.addEventListener('click', () => {
        if (readLettersBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakLetterByLetter(wordObj.word, {
          onStateChange: (active, idx) => {
            readLettersBtn.classList.toggle('is-speaking', active);
            readLettersBtn.textContent = active ? '⏹️ Заустави' : '🗣️ Слово по слово';
            stageEl.querySelectorAll('.letter-slot').forEach((el) => {
              const sIdx = Number(el.dataset.slotIdx);
              el.classList.toggle('speaking-cue', active && sIdx === idx && slots[sIdx] === null);
            });
          }
        });
      });
    }

    const prevBtn = stageEl.querySelector('#btn-word-prev');
    const resetBtn = stageEl.querySelector('#btn-word-reset');
    const nextBtn = stageEl.querySelector('#btn-word-next');

    if (prevBtn) prevBtn.addEventListener('click', () => { soundEngine.click(); startWord(currentIndex - 1); });
    if (resetBtn) resetBtn.addEventListener('click', () => { soundEngine.click(); startWord(currentIndex); });
    if (nextBtn) nextBtn.addEventListener('click', () => { soundEngine.click(); startWord(currentIndex + 1); });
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
