/**
 * ЗАБАВА — Забавни квиз (ИЛИ — ИЛИ, 2 картице са неонским позадинским светлом)
 * - Питање + 2 визуелне картице (лева и десна страна се насумично мешају)
 * - Насумичан шпил без понављања (прво нерешена питања)
 * - Након одговора: тачна картица добија неонско ЗЕЛЕНО позадинско светло,
 *   а нетачна неонско ЦРВЕНО позадинско светло
 * - Исписује се јасно објашњење зашто је тај одговор тачан (+ гласовно читање)
 */

import { FUN_QUIZ_CATEGORIES, FUN_QUIZ_QUESTIONS } from '../data/funQuizData.js?v=27';
import { renderKidsIcon } from '../data/iconPack.js?v=27';
import { appState } from '../core/state.js?v=27';
import { soundEngine } from '../audio/soundEngine.js?v=27';
import { speechEngine } from '../audio/speechEngine.js?v=27';
import { confetti3d } from '../effects/confetti3d.js?v=27';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js?v=27';

export function mountFunQuizGame(container, { onBackHome, embeddedInFunHub = false } = {}) {
  let activeCategory = 'all';
  let deck = [];
  let currentIndex = 0;
  let lastQuestionId = null;
  let presentedOptions = [];
  let answered = false;
  let streak = 0;
  let destroyed = false;
  let firstRender = true;
  let keyHandler = null;
  let autoSpeakTimer = null;

  function clearAudioAndTimers() {
    if (autoSpeakTimer) {
      clearTimeout(autoSpeakTimer);
      autoSpeakTimer = null;
    }
    speechEngine.stop();
  }

  function getFilteredQuestions(cat = activeCategory) {
    if (cat === 'all') return FUN_QUIZ_QUESTIONS;
    return FUN_QUIZ_QUESTIONS.filter((q) => q.category === cat);
  }

  function getCategoryMeta(catId) {
    return FUN_QUIZ_CATEGORIES.find((c) => c.id === catId) || FUN_QUIZ_CATEGORIES[0];
  }

  function buildShuffledDeck(cat, avoidFirstId = null) {
    const pool = getFilteredQuestions(cat);
    const solved = new Set(appState.data.progress.funQuizSolvedIds || []);
    const unsolved = shuffleArray(pool.filter((q) => !solved.has(q.id)));
    const alreadySolved = shuffleArray(pool.filter((q) => solved.has(q.id)));
    const nextDeck = [...unsolved, ...alreadySolved];

    if (avoidFirstId && nextDeck.length > 1 && nextDeck[0].id === avoidFirstId) {
      const swapIdx = nextDeck.findIndex((q, i) => i > 0 && q.id !== avoidFirstId);
      if (swapIdx > 0) {
        [nextDeck[0], nextDeck[swapIdx]] = [nextDeck[swapIdx], nextDeck[0]];
      }
    }
    return nextDeck;
  }

  function markQuestionSolvedSafe(qId) {
    if (typeof appState.markFunQuizSolved === 'function') {
      return appState.markFunQuizSolved(qId);
    }
    if (!Array.isArray(appState.data.progress.funQuizSolvedIds)) {
      appState.data.progress.funQuizSolvedIds = [];
    }
    const solved = appState.data.progress.funQuizSolvedIds;
    const isNew = !solved.includes(qId);
    if (isNew) solved.push(qId);
    appState.persist();
    return isNew;
  }

  function startCategory(cat) {
    activeCategory = cat;
    deck = buildShuffledDeck(cat, lastQuestionId);
    loadQuestion(0);
  }

  function loadQuestion(index = 0) {
    clearAudioAndTimers();
    if (deck.length === 0) {
      deck = buildShuffledDeck(activeCategory, lastQuestionId);
    }
    if (deck.length === 0) {
      renderView();
      return;
    }

    if (index >= deck.length) {
      deck = buildShuffledDeck(activeCategory, lastQuestionId);
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = deck.length - 1;
    } else {
      currentIndex = index;
    }

    const q = deck[currentIndex];
    lastQuestionId = q.id;
    answered = false;

    // Насумично измешај леву и десну картицу да дете не памти позицију
    presentedOptions = shuffleArray(
      q.options.map((opt, origIdx) => ({
        ...opt,
        isCorrect: origIdx === q.correctIndex
      }))
    );

    renderView();
  }

  function updateProgressDom() {
    const pool = getFilteredQuestions(activeCategory);
    const solvedIds = appState.data.progress.funQuizSolvedIds || [];
    const solvedInCat = pool.filter((q) => solvedIds.includes(q.id)).length;
    const pct = pool.length ? Math.round((solvedInCat / pool.length) * 100) : 0;

    const labelEl = container.querySelector('#fq-progress-label');
    const fillEl = container.querySelector('#fq-progress-fill');
    const streakEl = container.querySelector('#fq-streak-chip');

    if (labelEl) labelEl.textContent = `Тачно решено: ${solvedInCat} / ${pool.length}`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (streakEl) {
      streakEl.textContent = streak >= 2
        ? `🔥 Серија ×${streak}`
        : `❓ Питање ${currentIndex + 1} од ${deck.length}`;
    }
  }

  function handleChoice(slotIdx, clickedBtn) {
    if (answered || destroyed) return;
    const q = deck[currentIndex];
    const chosen = presentedOptions[slotIdx];
    if (!q || !chosen) return;

    answered = true;
    clearAudioAndTimers();

    const cards = container.querySelectorAll('.fq-choice-card[data-slot-idx]');
    cards.forEach((cardEl) => {
      const idx = Number(cardEl.dataset.slotIdx);
      const opt = presentedOptions[idx];
      const badgeEl = cardEl.querySelector('.fq-result-badge');
      cardEl.disabled = true;

      if (opt.isCorrect) {
        cardEl.classList.add('fq-card-correct');
        if (idx === slotIdx) cardEl.classList.add('fq-card-picked-correct');
        if (badgeEl) {
          badgeEl.textContent = '✓ ТАЧНО!';
          badgeEl.classList.add('visible');
        }
      } else {
        cardEl.classList.add('fq-card-wrong');
        if (idx === slotIdx) cardEl.classList.add('fq-card-picked-wrong');
        if (badgeEl) {
          badgeEl.textContent = '✕ НЕТАЧНО';
          badgeEl.classList.add('visible');
        }
      }
    });

    const correctOpt = presentedOptions.find((o) => o.isCorrect);

    if (chosen.isCorrect) {
      streak += 1;
      const isStreakBonus = streak >= 3;
      const pts = isStreakBonus ? 20 : 15;
      appState.addScore(pts);
      const isNew = markQuestionSolvedSafe(q.id);
      if (isNew || streak % 3 === 0) {
        appState.addStars(1);
      }

      if (isStreakBonus) {
        soundEngine.bonus();
        spawnFloatingScore(`+${pts} ★`, clickedBtn, 'bonus');
      } else {
        soundEngine.correct();
        spawnFloatingScore(`+${pts}`, clickedBtn, 'good');
      }
      confetti3d.burst(
        clickedBtn.getBoundingClientRect().left + clickedBtn.offsetWidth / 2,
        clickedBtn.getBoundingClientRect().top + 30,
        28
      );
      showToast(
        isStreakBonus ? `Браво! Серија од ${streak} тачних одговора (+${pts})!` : `Тачно! ${correctOpt.label}!`,
        { type: 'success', icon: '✨', duration: 2400 }
      );
    } else {
      streak = 0;
      soundEngine.wrong();
      showToast(`Тачан одговор је: ${correctOpt.label}!`, {
        type: 'info',
        icon: '🔊',
        duration: 2800
      });
    }

    updateProgressDom();

    // Прикажи објашњење зашто је одговор тачан
    const factSlot = container.querySelector('#fq-fact-slot');
    if (factSlot) {
      factSlot.innerHTML = `
        <div class="fq-fact-card ${chosen.isCorrect ? 'fq-fact-win' : 'fq-fact-learn'}">
          <div class="fq-fact-header">
            <span class="fq-fact-title">
              ${chosen.isCorrect ? '🎉 Браво! ' : '💡 '}Зашто је „${escapeHtml(correctOpt.label)}“ тачан одговор?
            </span>
            <button type="button" class="btn-audio-3d" id="btn-fq-read-fact">🔊 Прочитај објашњење</button>
          </div>
          <p class="fq-fact-text">${escapeHtml(q.fact)}</p>
          <div class="fq-fact-actions">
            <button type="button" class="btn-3d btn-3d-mint" id="btn-fq-next-inline">Следеће питање →</button>
          </div>
        </div>
      `;

      const readFactBtn = factSlot.querySelector('#btn-fq-read-fact');
      const spokenPrefix = chosen.isCorrect
        ? `Браво! ${correctOpt.label}!`
        : `Тачан одговор је ${correctOpt.label}.`;
      const speakFactNow = () => {
        speechEngine.speakText(`${spokenPrefix} ${q.fact}`, {
          onStateChange: (active) => {
            if (readFactBtn) {
              readFactBtn.classList.toggle('is-speaking', active);
              readFactBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај објашњење';
            }
          }
        });
      };

      if (readFactBtn) {
        readFactBtn.addEventListener('click', () => {
          if (readFactBtn.classList.contains('is-speaking')) {
            speechEngine.stop();
            return;
          }
          speakFactNow();
        });
      }

      // Аутоматски прочитај објашњење одмах након одговора (и за тачан и за нетачан одговор!)
      if (appState.data.settings.soundEnabled) {
        const currentQId = q.id;
        autoSpeakTimer = setTimeout(() => {
          autoSpeakTimer = null;
          if (!destroyed && answered && lastQuestionId === currentQId) {
            speakFactNow();
          }
        }, chosen.isCorrect ? 380 : 320);
      }

      const inlineNextBtn = factSlot.querySelector('#btn-fq-next-inline');
      if (inlineNextBtn) {
        inlineNextBtn.addEventListener('click', () => {
          soundEngine.click();
          loadQuestion(currentIndex + 1);
        });
      }
    }
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sun-soft);box-shadow:0 4px 0 #F2CA74;" aria-hidden="true">${renderKidsIcon('ui_quiz', 'title-svg-icon')}</div>
              <div>
                <h1>Забавни квиз (ИЛИ — ИЛИ)</h1>
                <p class="game-subtitle">Изабери једну од две картице, сазнај занимљиву чињеницу и освоји поене!</p>
              </div>
            </div>
            ${embeddedInFunHub ? '' : `<button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>`}
          </div>

          <div class="level-pills" role="tablist" aria-label="Теме квиза">
            ${FUN_QUIZ_CATEGORIES.map((c) => {
              const cnt = c.id === 'all'
                ? FUN_QUIZ_QUESTIONS.length
                : FUN_QUIZ_QUESTIONS.filter((x) => x.category === c.id).length;
              const isActive = c.id === activeCategory;
              return `
                <button
                  type="button"
                  class="level-pill ${isActive ? 'active' : ''}"
                  data-fq-cat="${c.id}"
                  aria-selected="${isActive}"
                >
                  <span>${c.icon}</span>
                  <span>${escapeHtml(c.label)} (${cnt})</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="fq-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="fq-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="fq-streak-chip"></span>
        </div>

        <div class="game-stage fq-stage" id="fq-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-fq-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.dataset.fqCat;
        if (nextCat === activeCategory) return;
        soundEngine.click();
        startCategory(nextCat);
      });
    });
  }

  function renderView() {
    ensureShell();
    const pool = getFilteredQuestions(activeCategory);
    const solvedIds = appState.data.progress.funQuizSolvedIds || [];
    const solvedInCat = pool.filter((q) => solvedIds.includes(q.id)).length;
    const pct = pool.length ? Math.round((solvedInCat / pool.length) * 100) : 0;
    const q = deck[currentIndex];
    const qCatMeta = q ? getCategoryMeta(q.category) : getCategoryMeta(activeCategory);

    container.querySelectorAll('.level-pill[data-fq-cat]').forEach((btn) => {
      const isActive = btn.dataset.fqCat === activeCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    const lbl = container.querySelector('#fq-progress-label');
    const fill = container.querySelector('#fq-progress-fill');
    const chip = container.querySelector('#fq-streak-chip');
    if (lbl) lbl.textContent = `Тачно решено: ${solvedInCat} / ${pool.length}`;
    if (fill) fill.style.width = `${pct}%`;
    if (chip) chip.textContent = streak >= 2 ? `🔥 Серија ×${streak}` : `❓ Питање ${currentIndex + 1} од ${deck.length}`;

    const stageEl = container.querySelector('#fq-game-stage');
    if (!stageEl) return;

    stageEl.innerHTML = !q ? `
      <div class="empty-state-box">
        <div class="empty-emoji">❓</div>
        <h3>Нема питања у овој категорији</h3>
      </div>
    ` : `
      <div class="fq-question-banner">
        <div class="fq-question-meta">
          <span class="fq-cat-chip">${qCatMeta.icon} ${escapeHtml(qCatMeta.label)}</span>
          <button type="button" class="btn-audio-3d" id="btn-fq-read-question">🔊 Прочитај питање</button>
        </div>
        <h2 class="fq-question-text">${escapeHtml(q.question)}</h2>
      </div>

      <div class="fq-versus-arena" role="group" aria-label="Два понуђена одговора">
        ${presentedOptions.map((opt, idx) => `
          <div class="fq-choice-wrap">
            <button
              type="button"
              class="fq-choice-card fq-choice-side-${idx}"
              data-slot-idx="${idx}"
              aria-label="Одговор ${idx + 1}: ${escapeHtml(opt.label)}"
            >
              <span class="fq-result-badge" aria-live="polite"></span>
              <span class="fq-choice-emoji-circle" aria-hidden="true">
                ${renderKidsIcon(opt.icon, 'fq-choice-svg')}
              </span>
              <span class="fq-choice-label">${escapeHtml(opt.label)}</span>
            </button>
          </div>
        `).join('<div class="fq-or-badge" aria-hidden="true">ИЛИ</div>')}
      </div>

      <div id="fq-fact-slot" class="fq-fact-slot"></div>

      <nav class="game-nav-dock" aria-label="Претходно и следеће питање">
        <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-fq-prev">
          ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
          <span>Претходно</span>
        </button>
        <span class="nav-dock-counter">Питање ${currentIndex + 1} / ${deck.length}</span>
        <button type="button" class="nav-dock-btn nav-dock-next" id="btn-fq-next">
          <span>Следеће питање</span>
          ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
        </button>
      </nav>
    `;

    stageEl.querySelectorAll('.fq-choice-card[data-slot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleChoice(Number(btn.dataset.slotIdx), btn);
      });
    });

    const readQBtn = stageEl.querySelector('#btn-fq-read-question');
    if (readQBtn && q) {
      readQBtn.addEventListener('click', () => {
        if (readQBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        const opt1 = presentedOptions[0]?.label || '';
        const opt2 = presentedOptions[1]?.label || '';
        speechEngine.speakText(`${q.question} Да ли је то ${opt1}, или ${opt2}?`, {
          onStateChange: (active) => {
            readQBtn.classList.toggle('is-speaking', active);
            readQBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај питање';
          }
        });
      });
    }

    const prevBtn = stageEl.querySelector('#btn-fq-prev');
    const nextBtn = stageEl.querySelector('#btn-fq-next');
    if (prevBtn) prevBtn.addEventListener('click', () => { soundEngine.click(); loadQuestion(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { soundEngine.click(); loadQuestion(currentIndex + 1); });
  }

  keyHandler = (e) => {
    if (destroyed) return;
    if (document.querySelector('#modal-root:not(.hidden)')) return;
    if (!answered && (e.key === '1' || e.key === 'ArrowLeft')) {
      const btn = container.querySelector('.fq-choice-card[data-slot-idx="0"]');
      if (btn) handleChoice(0, btn);
    } else if (!answered && (e.key === '2' || e.key === 'ArrowRight')) {
      const btn = container.querySelector('.fq-choice-card[data-slot-idx="1"]');
      if (btn) handleChoice(1, btn);
    } else if (answered && e.key === 'Enter') {
      soundEngine.click();
      loadQuestion(currentIndex + 1);
    }
  };
  window.addEventListener('keydown', keyHandler);

  startCategory('all');

  return {
    refresh() {
      if (!destroyed) startCategory(activeCategory);
    },
    destroy() {
      destroyed = true;
      clearAudioAndTimers();
      if (keyHandler) {
        window.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    }
  };
}
