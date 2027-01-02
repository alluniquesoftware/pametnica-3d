/**
 * ИГРА 4: Мислиша (Такмичарски задаци из математике)
 * Категорије: Предшколско, 1. разред, 2. разред, 3. разред
 * 5 понуђених одговора (А, Б, В, Г, Д) + опциона слика/цртеж + објашњење решења.
 */

import { MISLISA_GRADES, MISLISA_LETTERS } from '../data/defaultData.js';
import { renderMediaHtml } from '../data/illustrations.js';
import { renderKidsIcon } from '../data/iconPack.js?v=18';
import { appState } from '../core/state.js?v=18';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { confetti3d } from '../effects/confetti3d.js';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js';

export function mountMislisaGame(container, { onOpenAdmin, onBackHome } = {}) {
  let activeGrade = 'all';
  let deck = [];
  let currentIndex = 0;
  let lastTaskId = null;
  let wrongIndices = new Set();
  let solvedNow = false;
  let showExplanation = false;
  let destroyed = false;

  function getFilteredTasks() {
    if (activeGrade === 'all') return appState.data.mislisa;
    return appState.data.mislisa.filter((t) => t.grade === activeGrade);
  }

  function buildShuffledDeck(avoidFirstId = null) {
    const filtered = getFilteredTasks();
    const solved = new Set(appState.data.progress.mislisaSolvedIds || []);
    const unsolved = shuffleArray(filtered.filter((t) => !solved.has(t.id)));
    const alreadySolved = shuffleArray(filtered.filter((t) => solved.has(t.id)));
    const nextDeck = [...unsolved, ...alreadySolved];

    if (avoidFirstId && nextDeck.length > 1 && nextDeck[0].id === avoidFirstId) {
      const swapIdx = nextDeck.findIndex((t, i) => i > 0 && t.id !== avoidFirstId);
      if (swapIdx > 0) {
        [nextDeck[0], nextDeck[swapIdx]] = [nextDeck[swapIdx], nextDeck[0]];
      }
    }
    return nextDeck;
  }

  function getGradeLabel(gradeId) {
    return MISLISA_GRADES.find((g) => g.id === gradeId)?.label || 'Такмичење';
  }

  function startGrade(grade) {
    activeGrade = grade;
    deck = buildShuffledDeck(lastTaskId);
    loadTask(0);
  }

  function loadTask(index = 0) {
    speechEngine.stop();
    if (deck.length === 0) {
      deck = buildShuffledDeck(lastTaskId);
    }
    if (deck.length === 0) {
      currentIndex = 0;
      render();
      return;
    }
    if (index >= deck.length) {
      deck = buildShuffledDeck(lastTaskId);
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = deck.length - 1;
    } else {
      currentIndex = index;
    }
    lastTaskId = deck[currentIndex].id;
    wrongIndices = new Set();
    solvedNow = false;
    showExplanation = false;
    render();
  }

  function handleOptionClick(optIdx, btnEl) {
    if (solvedNow || destroyed) return;
    const task = deck[currentIndex];
    if (!task) return;

    if (optIdx === Number(task.correctIndex)) {
      solvedNow = true;
      showExplanation = true;
      const firstTry = wrongIndices.size === 0;
      const pts = firstTry ? 30 : 15;
      appState.addScore(pts);
      appState.addStars(firstTry ? 2 : 1);
      appState.markMislisaSolved(task.id);

      soundEngine.win();
      spawnFloatingScore(firstTry ? '+30 🏆' : '+15 ⭐', btnEl, firstTry ? 'bonus' : 'good');
      confetti3d.celebrationRain();
      showToast(
        firstTry ? 'Сјајно! Тачан одговор из првог покушаја!' : 'Браво! Пронашао/ла си тачан одговор!',
        { type: 'success', icon: '🧠' }
      );

      btnEl.classList.add('correct-hit');
      container.querySelectorAll('.mislisa-opt-btn').forEach((b) => { b.disabled = true; });
      revealExplanationDom(task);
      updateMislisaProgressDom();
    } else {
      wrongIndices.add(optIdx);
      appState.addScore(-2);
      soundEngine.wrong();
      spawnFloatingScore('-2', btnEl, 'bad');
      btnEl.classList.add('wrong-flash');
      btnEl.disabled = true;

      if (task.explanation && !showExplanation && !container.querySelector('#btn-mis-hint')) {
        const toolsRow = container.querySelector('#mis-tools-row');
        if (toolsRow) {
          const hintBtn = document.createElement('button');
          hintBtn.type = 'button';
          hintBtn.id = 'btn-mis-hint';
          hintBtn.className = 'btn-3d btn-3d-sun';
          hintBtn.textContent = '💡 Прикажи објашњење';
          hintBtn.addEventListener('click', () => {
            soundEngine.click();
            showExplanation = true;
            revealExplanationDom(task);
            hintBtn.remove();
          });
          toolsRow.appendChild(hintBtn);
        }
      }
    }
  }

  function revealExplanationDom(task) {
    if (!task.explanation) return;
    const card = container.querySelector('.mislisa-card-3d');
    if (!card || card.querySelector('.mislisa-explanation')) return;
    const box = document.createElement('div');
    box.className = 'mislisa-explanation';
    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
        <h3 style="margin:0;">💡 Објашњење решења</h3>
        <button type="button" class="btn-audio-3d" id="btn-mis-read-expl" style="padding:6px 12px;font-size:13px;">🔊 Прочитај објашњење</button>
      </div>
      <p>${escapeHtml(task.explanation)}</p>
    `;
    const explBtn = box.querySelector('#btn-mis-read-expl');
    if (explBtn) {
      explBtn.addEventListener('click', () => {
        if (explBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(task.explanation, {
          onStateChange: (active) => {
            explBtn.classList.toggle('is-speaking', active);
            explBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај објашњење';
          }
        });
      });
    }
    card.appendChild(box);
  }

  function updateMislisaProgressDom() {
    const tasks = getFilteredTasks();
    const solvedIds = appState.data.progress.mislisaSolvedIds;
    const solvedInFilter = tasks.filter((t) => solvedIds.includes(t.id)).length;
    const pct = tasks.length ? Math.round((solvedInFilter / tasks.length) * 100) : 0;
    const lbl = container.querySelector('#mis-progress-label');
    const fill = container.querySelector('#mis-progress-fill');
    if (lbl) lbl.textContent = `Решено задатака: ${solvedInFilter} / ${tasks.length}`;
    if (fill) fill.style.width = `${pct}%`;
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
              <div class="game-title-icon" style="background:var(--sun-soft);box-shadow:0 4px 0 #F2CA74;" aria-hidden="true">${renderKidsIcon('ui_mislisa', 'title-svg-icon')}</div>
              <div>
                <h1>Мислиша — Такмичарски задаци</h1>
                <p class="game-subtitle">Пажљиво прочитај задатак и изабери један од 5 одговора (А–Д)</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Разреди">
            <button type="button" class="level-pill" data-grade="all">Сви (${appState.data.mislisa.length})</button>
            ${MISLISA_GRADES.map((g) => {
              const count = appState.data.mislisa.filter((t) => t.grade === g.id).length;
              return `
                <button type="button" class="level-pill" data-grade="${g.id}">
                  ${escapeHtml(g.label)} (${count})
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="mis-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="mis-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="mis-task-counter"></span>
        </div>

        <div class="game-stage" id="mis-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.click();
        startGrade(btn.dataset.grade);
      });
    });
  }

  function render() {
    ensureShell();
    const tasks = getFilteredTasks();
    const task = deck[currentIndex];
    const solvedIds = appState.data.progress.mislisaSolvedIds;
    const solvedInFilter = tasks.filter((t) => solvedIds.includes(t.id)).length;
    const pct = tasks.length ? Math.round((solvedInFilter / tasks.length) * 100) : 0;

    container.querySelectorAll('.level-pill[data-grade]').forEach((btn) => {
      const g = btn.dataset.grade;
      const isActive = g === activeGrade;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (g === 'all') {
        btn.textContent = `Сви (${appState.data.mislisa.length})`;
      } else {
        const meta = MISLISA_GRADES.find((x) => x.id === g);
        const count = appState.data.mislisa.filter((t) => t.grade === g).length;
        if (meta) btn.textContent = `${meta.label} (${count})`;
      }
    });

    const lbl = container.querySelector('#mis-progress-label');
    const fill = container.querySelector('#mis-progress-fill');
    const counter = container.querySelector('#mis-task-counter');
    if (lbl) lbl.textContent = `Решено задатака: ${solvedInFilter} / ${tasks.length}`;
    if (fill) fill.style.width = `${pct}%`;
    if (counter) counter.textContent = `🏅 Задатак ${tasks.length ? currentIndex + 1 : 0} од ${tasks.length}`;

    const stageEl = container.querySelector('#mis-game-stage');
    if (!stageEl) return;

    stageEl.innerHTML = !task ? `
      <div class="empty-state-box">
        <div class="empty-emoji">💡</div>
        <h3>Још нема задатака за овај разред</h3>
        <p>Родитељ или учитељ може лако додати задатке кроз Админ панел.</p>
        <button type="button" class="btn-3d btn-3d-sun" id="btn-mislisa-open-admin">⚙️ Отвори Админ панел</button>
      </div>
    ` : `
      <article class="mislisa-card-3d">
        <div class="mislisa-meta-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="mislisa-grade-tag">🏅 ${escapeHtml(getGradeLabel(task.grade))} • Задатак ${currentIndex + 1}</span>
            ${solvedIds.includes(task.id) ? `<span class="mislisa-solved-chip">✓ Решено</span>` : ''}
          </div>
          <button type="button" class="btn-audio-3d" id="btn-mis-read-task">🔊 Прочитај задатак</button>
        </div>

        <p class="mislisa-question-text">${escapeHtml(task.question)}</p>

        ${(task.imageData || task.svgKey) ? `
          <div class="mislisa-image-box">
            ${renderMediaHtml(task)}
          </div>
        ` : ''}

        <div class="mislisa-options-list" role="group" aria-label="Понуђени одговори А до Д">
          ${(task.options || []).slice(0, 5).map((optText, idx) => {
            const isCorrectShown = solvedNow && idx === Number(task.correctIndex);
            const isWrong = wrongIndices.has(idx);
            return `
              <button
                type="button"
                class="mislisa-opt-btn ${isCorrectShown ? 'correct-hit' : ''} ${isWrong ? 'wrong-flash' : ''}"
                data-opt-idx="${idx}"
                ${isWrong || solvedNow ? 'disabled' : ''}
              >
                <span class="mislisa-opt-letter">${MISLISA_LETTERS[idx]}</span>
                <span>${escapeHtml(optText)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${(showExplanation && task.explanation) ? `
          <div class="mislisa-explanation">
            <h3>💡 Објашњење решења</h3>
            <p>${escapeHtml(task.explanation)}</p>
          </div>
        ` : ''}
      </article>

      <div class="game-tools-row" id="mis-tools-row">
        ${(!showExplanation && wrongIndices.size > 0 && task.explanation) ? `
          <button type="button" class="btn-3d btn-3d-sun" id="btn-mis-hint">💡 Прикажи објашњење</button>
        ` : ''}
      </div>

      <nav class="game-nav-dock" aria-label="Претходни и следећи задатак">
        <button type="button" class="nav-dock-btn nav-dock-prev" id="btn-mis-prev">
          ${renderKidsIcon('arrow_left', 'nav-dock-arrow')}
          <span>Претходни</span>
        </button>
        <span class="nav-dock-counter">Задатак ${currentIndex + 1} / ${deck.length}</span>
        <button type="button" class="nav-dock-btn nav-dock-next" id="btn-mis-next">
          <span>Следећи задатак</span>
          ${renderKidsIcon('arrow_right', 'nav-dock-arrow')}
        </button>
      </nav>
    `;

    stageEl.querySelectorAll('.mislisa-opt-btn[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleOptionClick(Number(btn.dataset.optIdx), btn);
      });
    });

    const readTaskBtn = stageEl.querySelector('#btn-mis-read-task');
    if (readTaskBtn && task) {
      readTaskBtn.addEventListener('click', () => {
        if (readTaskBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        const optsSpoken = (task.options || [])
          .slice(0, 5)
          .map((opt, idx) => `Под ${MISLISA_LETTERS[idx]}: ${opt}.`)
          .join(' ');
        speechEngine.speakText(`${task.question} Понуђени одговори су: ${optsSpoken}`, {
          onStateChange: (active) => {
            readTaskBtn.classList.toggle('is-speaking', active);
            readTaskBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај задатак';
          }
        });
      });
    }

    const prevBtn = stageEl.querySelector('#btn-mis-prev');
    const nextBtn = stageEl.querySelector('#btn-mis-next');
    const hintBtn = stageEl.querySelector('#btn-mis-hint');
    const adminBtn = stageEl.querySelector('#btn-mislisa-open-admin');

    if (prevBtn) prevBtn.addEventListener('click', () => { soundEngine.click(); loadTask(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { soundEngine.click(); loadTask(currentIndex + 1); });
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        soundEngine.click();
        showExplanation = true;
        revealExplanationDom(task);
        hintBtn.remove();
      });
    }
    if (adminBtn && onOpenAdmin) {
      adminBtn.addEventListener('click', () => {
        soundEngine.click();
        onOpenAdmin();
      });
    }
  }

  startGrade('all');

  return {
    refresh() {
      if (!destroyed) startGrade(activeGrade);
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
    }
  };
}
