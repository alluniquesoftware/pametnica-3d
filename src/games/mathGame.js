/**
 * ИГРА 3: Математички квиз
 * Ниво 1: Сабирање и одузимање до 10 (+ визуелне тачкице)
 * Ниво 2: Сабирање и одузимање до 20
 * Ниво 3: Множење, дељење и бројевни низови
 */

import { appState, UNLOCK_THRESHOLDS } from '../core/state.js?v=18';
import { renderKidsIcon } from '../data/iconPack.js?v=18';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { confetti3d } from '../effects/confetti3d.js';
import { escapeHtml, showToast, showLevelUpOfferModal, spawnFloatingScore, shuffleArray } from '../core/ui.js';

const MATH_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: 'До 10' },
  { level: 2, title: 'Ниво 2', desc: 'До 20' },
  { level: 3, title: 'Ниво 3', desc: '×, ÷ и логика' }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeChoices(answer, minVal = 0, maxVal = 30) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 60) {
    guard++;
    const offset = randInt(1, 5) * (Math.random() < 0.5 ? -1 : 1);
    const candidate = answer + offset;
    if (candidate >= minVal && candidate <= maxVal && candidate !== answer) {
      set.add(candidate);
    }
  }
  while (set.size < 4) {
    set.add(answer + set.size);
  }
  return shuffleArray([...set]);
}

function generateQuestion(level) {
  if (level === 1) {
    const isAdd = Math.random() < 0.58;
    if (isAdd) {
      const a = randInt(1, 7);
      const b = randInt(1, 10 - a);
      const answer = a + b;
      return {
        tag: 'САБИРАЊЕ ДО 10',
        expression: `${a} + ${b} = ?`,
        answer,
        choices: makeChoices(answer, 1, 12),
        visual: { op: '+', a, b }
      };
    } else {
      const a = randInt(3, 10);
      const b = randInt(1, a - 1);
      const answer = a - b;
      return {
        tag: 'ОДУЗИМАЊЕ ДО 10',
        expression: `${a} − ${b} = ?`,
        answer,
        choices: makeChoices(answer, 0, 10),
        visual: { op: '−', a, b }
      };
    }
  }

  if (level === 2) {
    const isAdd = Math.random() < 0.55;
    if (isAdd) {
      const a = randInt(4, 14);
      const b = randInt(2, 20 - a);
      const answer = a + b;
      return {
        tag: 'САБИРАЊЕ ДО 20',
        expression: `${a} + ${b} = ?`,
        answer,
        choices: makeChoices(answer, 4, 24),
        visual: null
      };
    } else {
      const a = randInt(10, 20);
      const b = randInt(2, a - 1);
      const answer = a - b;
      return {
        tag: 'ОДУЗИМАЊЕ ДО 20',
        expression: `${a} − ${b} = ?`,
        answer,
        choices: makeChoices(answer, 0, 20),
        visual: null
      };
    }
  }

  // Ниво 3: множење, дељење, логички низ или непознати број
  const mode = randInt(1, 4);
  if (mode === 1) {
    const a = randInt(2, 6);
    const b = randInt(2, 6);
    const answer = a * b;
    return {
      tag: 'МНОЖЕЊЕ',
      expression: `${a} × ${b} = ?`,
      answer,
      choices: makeChoices(answer, 2, 42),
      visual: null
    };
  }
  if (mode === 2) {
    const b = randInt(2, 5);
    const answer = randInt(2, 7);
    const a = b * answer;
    return {
      tag: 'ДЕЉЕЊЕ',
      expression: `${a} ÷ ${b} = ?`,
      answer,
      choices: makeChoices(answer, 1, 12),
      visual: null
    };
  }
  if (mode === 3) {
    const start = randInt(1, 6);
    const step = randInt(2, 4);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const answer = start + step * 4;
    return {
      tag: 'ЛОГИЧКИ НИЗ',
      expression: `${seq.join(', ')}, ?`,
      answer,
      choices: makeChoices(answer, start, answer + 10),
      visual: null
    };
  }
  const x = randInt(3, 12);
  const b = randInt(3, 9);
  const sum = x + b;
  return {
    tag: 'ПРОНАЂИ БРОЈ',
    expression: `? + ${b} = ${sum}`,
    answer: x,
    choices: makeChoices(x, 1, 20),
    visual: null
  };
}

function buildSpokenMathText(q) {
  const expr = q.expression;
  if (q.tag === 'ЛОГИЧКИ НИЗ') {
    const nums = expr.replace(/,\s*\?$/, '');
    return `Који број долази следећи у низу: ${nums}?`;
  }
  if (q.tag === 'ПРОНАЂИ БРОЈ') {
    const m = expr.match(/\?\s*\+\s*(\d+)\s*=\s*(\d+)/);
    if (m) return `Који број плус ${m[1]} даје ${m[2]}?`;
  }
  const spoken = expr
    .replace('=', '')
    .replace('?', '')
    .replace('+', ' плус ')
    .replace('−', ' минус ')
    .replace('-', ' минус ')
    .replace('×', ' пута ')
    .replace('÷', ' подељено са ')
    .trim();
  return `Колико је ${spoken}?`;
}

export function mountMathGame(container, { onBackHome } = {}) {
  let currentLevel = Math.min(appState.data.progress.mathUnlockedLevel, 3);
  const seenByLevel = { 1: new Set(), 2: new Set(), 3: new Set() };
  let lastExpression = '';

  function generateUniqueQuestion(lvl) {
    const seen = seenByLevel[lvl] || (seenByLevel[lvl] = new Set());
    let candidate = generateQuestion(lvl);
    for (let attempt = 0; attempt < 90; attempt++) {
      if (!seen.has(candidate.expression) && candidate.expression !== lastExpression) {
        break;
      }
      candidate = generateQuestion(lvl);
    }
    if (seen.has(candidate.expression)) {
      // Кад су сви могући задаци на нивоу искоришћени, ресетуј скуп али избегни последњи задатак
      seen.clear();
      for (let attempt = 0; attempt < 30 && candidate.expression === lastExpression; attempt++) {
        candidate = generateQuestion(lvl);
      }
    }
    seen.add(candidate.expression);
    lastExpression = candidate.expression;
    return candidate;
  }

  let question = generateUniqueQuestion(currentLevel);
  let streak = 0;
  let answered = false;
  let wrongChoices = new Set();
  let nextTimer = null;
  let destroyed = false;

  function clearTimer() {
    speechEngine.stop();
    if (nextTimer) {
      clearTimeout(nextTimer);
      nextTimer = null;
    }
  }

  function nextQuestion() {
    clearTimer();
    question = generateUniqueQuestion(currentLevel);
    answered = false;
    wrongChoices = new Set();
    render();
  }

  function handleAnswer(val, btnEl) {
    if (answered || destroyed) return;

    if (val === question.answer) {
      answered = true;
      streak += 1;
      const bonus = Math.min(20, (streak - 1) * 5);
      const totalPts = 10 + bonus;
      appState.addScore(totalPts);
      appState.addStars(streak >= 3 ? 2 : 1);

      btnEl.classList.add('correct-hit');

      if (bonus > 0) {
        soundEngine.bonus();
        spawnFloatingScore(`+${totalPts} 🔥`, btnEl, 'bonus');
        confetti3d.burst({ count: 55 });
      } else {
        soundEngine.correct();
        spawnFloatingScore('+10', btnEl, 'good');
        const rect = btnEl.getBoundingClientRect();
        confetti3d.sparkleAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
      }

      if (streak > 0 && streak % 5 === 0) {
        soundEngine.win();
        confetti3d.celebrationRain();
        showToast(`Невероватна серија од ${streak} тачних одговора!`, { type: 'success', icon: '🔥' });
      }

      const res = appState.recordMathSolved(currentLevel);
      container.querySelectorAll('.math-answer-btn').forEach((b) => { b.disabled = true; });
      if (res.unlockedNew) {
        const nextLvl = res.unlockedNew;
        nextTimer = setTimeout(async () => {
          if (destroyed) return;
          soundEngine.levelUp();
          confetti3d.celebrationRain();
          const meta = MATH_LEVELS.find((m) => m.level === nextLvl);
          const goNext = await showLevelUpOfferModal({
            title: `Одлично! Откључан је Ниво ${nextLvl}!`,
            message: `Имаш ${res.count} тачних одговора на Нивоу ${currentLevel}. Желиш ли да пређеш на тежи ниво (${meta?.desc || ''})?`,
            nextLabel: `Пређи на Ниво ${nextLvl} →`,
            stayLabel: `Остани на Нивоу ${currentLevel}`
          });
          if (destroyed) return;
          if (goNext) {
            currentLevel = nextLvl;
            streak = 0;
          }
          nextQuestion();
        }, 850);
      } else {
        nextTimer = setTimeout(() => {
          if (!destroyed) nextQuestion();
        }, 1050);
      }
    } else {
      streak = 0;
      wrongChoices.add(val);
      appState.addScore(-2);
      soundEngine.wrong();
      spawnFloatingScore('-2', btnEl, 'bad');
      btnEl.classList.add('wrong-flash');
      btnEl.disabled = true;
      renderStreakHeader();
    }
  }

  function renderStreakHeader() {
    const el = container.querySelector('#math-streak-badge');
    if (el) {
      el.textContent = `🔥 Серија: ${streak}`;
    }
  }

  function renderVisualAid(visual) {
    if (!visual) return '';
    if (visual.op === '+') {
      return `
        <div class="math-visual-dots" aria-hidden="true">
          <div class="math-dot-group">${'🟡'.repeat(visual.a)}</div>
          <span style="font-weight:900;color:var(--sky)">+</span>
          <div class="math-dot-group">${'🔵'.repeat(visual.b)}</div>
        </div>
      `;
    }
    return `
      <div class="math-visual-dots" aria-hidden="true">
        <div class="math-dot-group">
          ${'🟢'.repeat(visual.a - visual.b)}${'⚪'.repeat(visual.b)}
        </div>
      </div>
    `;
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;
    const unlocked = appState.data.progress.mathUnlockedLevel;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sky-soft);box-shadow:0 4px 0 #9ED0FA;" aria-hidden="true">${renderKidsIcon('ui_math', 'title-svg-icon')}</div>
              <div>
                <h1>Математички квиз</h1>
                <p class="game-subtitle">Изабери тачан одговор • Серија тачних одговора доноси бонус поене!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Нивои математике">
            ${MATH_LEVELS.map((m) => {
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
          <span class="progress-label" id="math-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="math-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="math-streak-badge">🔥 Серија: 0</span>
        </div>

        <div class="game-stage" id="math-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.level);
        if (lvl === currentLevel) return;
        soundEngine.click();
        currentLevel = lvl;
        streak = 0;
        nextQuestion();
      });
    });
  }

  function render() {
    ensureShell();
    const unlocked = appState.data.progress.mathUnlockedLevel;
    const solvedCount = appState.data.progress.mathSolvedCountByLevel[currentLevel] || 0;
    const req = UNLOCK_THRESHOLDS.math;
    const pct = Math.min(100, Math.round((solvedCount / req) * 100));

    container.querySelectorAll('.level-pill[data-level]').forEach((pill) => {
      const lvl = Number(pill.dataset.level);
      const isLocked = lvl > unlocked;
      const isActive = lvl === currentLevel;
      pill.disabled = isLocked;
      pill.classList.toggle('locked', isLocked);
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
      const iconSpan = pill.querySelector('.lvl-icon');
      if (iconSpan) iconSpan.textContent = isLocked ? '🔒' : '⭐';
    });

    const lbl = container.querySelector('#math-progress-label');
    const fill = container.querySelector('#math-progress-fill');
    const streakEl = container.querySelector('#math-streak-badge');
    if (lbl) lbl.textContent = currentLevel < 3 && unlocked <= currentLevel
      ? `Ниво ${currentLevel}: тачних ${solvedCount} / ${req} за Ниво ${currentLevel + 1}`
      : `Ниво ${currentLevel}: тачних одговора ${solvedCount}`;
    if (fill) fill.style.width = `${pct}%`;
    if (streakEl) streakEl.textContent = `🔥 Серија: ${streak}`;

    const stageEl = container.querySelector('#math-game-stage');
    if (!stageEl) return;

    stageEl.innerHTML = `
      <div class="math-card-3d">
        <div class="math-kind-tag">${escapeHtml(question.tag)}</div>
        <div class="math-expression">${escapeHtml(question.expression)}</div>
        ${renderVisualAid(question.visual)}
        <div class="audio-controls-bar" style="margin-top:14px;">
          <button type="button" class="btn-audio-3d" id="btn-math-read-task">🔊 Прочитај задатак</button>
        </div>
      </div>

      <div class="math-answers-grid" aria-label="Понуђени одговори">
        ${question.choices.map((choice, idx) => {
          const isWrong = wrongChoices.has(choice);
          return `
            <button
              type="button"
              class="math-answer-btn cube-color-${idx % 4} ${isWrong ? 'wrong-flash' : ''}"
              data-choice="${choice}"
              ${isWrong || answered ? 'disabled' : ''}
            >
              ${choice}
            </button>
          `;
        }).join('')}
      </div>

      <div class="game-actions-row">
        <button type="button" class="btn-3d btn-3d-neutral" id="btn-math-skip">Нови задатак ↻</button>
      </div>
    `;

    stageEl.querySelectorAll('.math-answer-btn[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleAnswer(Number(btn.dataset.choice), btn);
      });
    });

    const readBtn = stageEl.querySelector('#btn-math-read-task');
    if (readBtn) {
      readBtn.addEventListener('click', () => {
        if (readBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(buildSpokenMathText(question), {
          onStateChange: (active) => {
            readBtn.classList.toggle('is-speaking', active);
            readBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај задатак';
          }
        });
      });
    }

    const skipBtn = stageEl.querySelector('#btn-math-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        soundEngine.click();
        nextQuestion();
      });
    }
  }

  render();

  return {
    refresh() {
      if (!destroyed) nextQuestion();
    },
    destroy() {
      destroyed = true;
      clearTimer();
    }
  };
}
