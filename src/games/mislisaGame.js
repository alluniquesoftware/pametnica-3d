/**
 * ИГРА 4: Мислиша — 1. разред (54 такмичарска и логичка задатка)
 * - Питања на српској штампаној ћирилици са 5 понуђених одговора (А–Д)
 * - Дугме за преслушавање питања (🔊 Преслушај питање)
 * - Дугме за приказ помоћне слике (🖼️ Прикажи слику) — слика је сакривена док се не кликне!
 * - Филтери по броју бодова (Сви / 3 бода / 4 бода / 5 бодова) и објашњење решења.
 */

import { MISLISA_LETTERS } from '../data/defaultData.js?v=26';
import { MISLISA_1_TASKS } from '../data/mislisaData.js?v=26';
import { renderMediaHtml } from '../data/illustrations.js?v=26';
import { renderKidsIcon } from '../data/iconPack.js?v=26';
import { appState } from '../core/state.js?v=26';
import { soundEngine } from '../audio/soundEngine.js?v=26';
import { speechEngine } from '../audio/speechEngine.js?v=26';
import { confetti3d } from '../effects/confetti3d.js?v=26';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js?v=26';

const MISLISA_FILTERS = [
  { id: 'all', label: 'Сви задаци', icon: '✨' },
  { id: '3', label: '3 бода', icon: '⭐' },
  { id: '4', label: '4 бода', icon: '🌟' },
  { id: '5', label: '5 бодова', icon: '🏆' }
];

function formatTextForSpeech(raw) {
  return String(raw || '')
    .replace(/\s*[−-]\s*/g, ' минус ')
    .replace(/\s*\+\s*/g, ' плус ')
    .replace(/\s*=\s*/g, ' једнако ')
    .replace(/\s*\*\s*/g, ' звездица ')
    .replace(/\s*♥\s*/g, ' срце ')
    .replace(/\s*→\s*/g, ', добијамо ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pointsLabel(pts) {
  const n = Number(pts);
  if (n === 5) return '5 бодова';
  if (n === 4) return '4 бода';
  if (n === 3) return '3 бода';
  return '1. разред';
}

export function mountMislisaGame(container, { onOpenAdmin, onBackHome } = {}) {
  let activeFilter = 'all';
  let shuffledMode = false;
  let deck = [];
  let currentIndex = 0;
  let wrongIndices = new Set();
  let solvedNow = false;
  let showVisual = false;
  let showExplanation = false;
  let destroyed = false;

  function getFilteredTasks(filterId = activeFilter) {
    const all = appState.data.mislisa || [];
    if (filterId === 'all') return all;
    const pts = Number(filterId);
    return all.filter((t) => Number(t.points) === pts);
  }

  function buildDeck() {
    const filtered = [...getFilteredTasks()];
    if (shuffledMode) {
      return shuffleArray(filtered);
    }
    return filtered.sort((a, b) => (Number(a.num) || 999) - (Number(b.num) || 999));
  }

  function startFilter(filterId) {
    activeFilter = filterId;
    deck = buildDeck();
    loadTask(0);
  }

  function loadTask(index = 0) {
    speechEngine.stop();
    if (deck.length === 0) {
      deck = buildDeck();
    }
    if (deck.length === 0) {
      currentIndex = 0;
      render();
      return;
    }
    if (index >= deck.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = deck.length - 1;
    } else {
      currentIndex = index;
    }
    wrongIndices = new Set();
    solvedNow = false;
    showVisual = false; // Слика НИЈЕ приказана одмах — тек на клик дугмета!
    showExplanation = false;
    render();
  }

  function resolveTaskMedia(task) {
    if (!task) return task;
    if (task.imageData || task.imageUrl) return task;
    const seed = MISLISA_1_TASKS.find((s) => s.id === task.id);
    if (seed && seed.imageUrl) return { ...task, imageUrl: seed.imageUrl };
    return task;
  }

  function hasVisual(task) {
    const t = resolveTaskMedia(task);
    return Boolean(t && (t.imageData || t.imageUrl || t.svgKey));
  }

  function hasPhotoVisual(task) {
    const t = resolveTaskMedia(task);
    return Boolean(t && (t.imageData || t.imageUrl));
  }

  function openImageLightbox(src) {
    if (!src || destroyed) return;
    const existing = document.querySelector('.mislisa-lightbox');
    if (existing) existing.remove();
    const overlay = document.createElement('div');
    overlay.className = 'mislisa-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Увећана слика задатка');
    overlay.innerHTML = `
      <button type="button" class="mislisa-lightbox-close" aria-label="Затвори">✕ Затвори</button>
      <img src="${src}" alt="Помоћна слика задатка" class="mislisa-lightbox-img" />
    `;
    const close = () => {
      document.removeEventListener('keydown', onKey);
      overlay.remove();
    };
    const onKey = (ev) => {
      if (ev.key === 'Escape') close();
    };
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay || ev.target.closest('.mislisa-lightbox-close')) close();
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
  }

  function bindVisualZoom(slot) {
    const img = slot?.querySelector('img');
    if (!img) return;
    img.title = 'Кликни за увећање';
    img.addEventListener('click', () => {
      soundEngine.click();
      openImageLightbox(img.src);
    });
  }

  function buildVisualBoxHtml(task) {
    const resolved = resolveTaskMedia(task);
    const isPhoto = hasPhotoVisual(resolved);
    const caption = isPhoto
      ? '💡 Слика за размишљање • Кликни на слику да је увећаш'
      : '💡 Слика за размишљање (помаже ти да замислиш задатак)';
    return `
      <div class="mislisa-image-box mislisa-image-reveal ${isPhoto ? 'mislisa-image-photo' : ''}">
        <div class="mislisa-image-caption">${caption}</div>
        <div class="mislisa-image-canvas">${renderMediaHtml(resolved)}</div>
      </div>
    `;
  }

  function toggleVisualDom(task) {
    if (!hasVisual(task)) return;
    showVisual = !showVisual;
    const btn = container.querySelector('#btn-mis-toggle-image');
    const slot = container.querySelector('#mis-image-slot');
    if (btn) {
      btn.classList.toggle('active', showVisual);
      btn.setAttribute('aria-expanded', String(showVisual));
      btn.innerHTML = showVisual
        ? '🙈 Сакриј слику'
        : '🖼️ Прикажи слику (помоћ)';
    }
    if (slot) {
      if (showVisual) {
        slot.innerHTML = buildVisualBoxHtml(task);
        bindVisualZoom(slot);
      } else {
        slot.innerHTML = '';
      }
    }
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
        speechEngine.speakText(formatTextForSpeech(task.explanation), {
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
                <h1>Мислиша — 1. разред</h1>
                <p class="game-subtitle">Преслушај питање, погледај слику ако ти треба помоћ и изабери одговор (А–Д)</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Тежина задатака">
            ${MISLISA_FILTERS.map((f) => `
              <button type="button" class="level-pill" data-filter="${f.id}">
                ${f.icon} ${escapeHtml(f.label)}
              </button>
            `).join('')}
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

    container.querySelectorAll('.level-pill[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.click();
        startFilter(btn.dataset.filter);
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

    container.querySelectorAll('.level-pill[data-filter]').forEach((btn) => {
      const fId = btn.dataset.filter;
      const meta = MISLISA_FILTERS.find((x) => x.id === fId);
      const count = getFilteredTasks(fId).length;
      const isActive = fId === activeFilter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (meta) btn.textContent = `${meta.icon} ${meta.label} (${count})`;
    });

    const lbl = container.querySelector('#mis-progress-label');
    const fill = container.querySelector('#mis-progress-fill');
    const counter = container.querySelector('#mis-task-counter');
    if (lbl) lbl.textContent = `Решено задатака: ${solvedInFilter} / ${tasks.length}`;
    if (fill) fill.style.width = `${pct}%`;
    if (counter) counter.textContent = `🏅 Задатак ${tasks.length ? currentIndex + 1 : 0} од ${tasks.length}`;

    const stageEl = container.querySelector('#mis-game-stage');
    if (!stageEl) return;

    const taskNumText = task?.num ? `#${String(task.num).padStart(2, '0')}` : `#${currentIndex + 1}`;
    const isLongOpts = task && (task.options || []).some((o) => String(o || '').length > 4);
    const sourceBadge = task?.source === 'takmicenje'
      ? '🏆 Такмичење Мислиша'
      : task?.source === 'vezba'
        ? '✨ Додатни задатак'
        : '🧠 1. разред';

    stageEl.innerHTML = !task ? `
      <div class="empty-state-box">
        <div class="empty-emoji">💡</div>
        <h3>Нема задатака за овај филтер</h3>
        <p>Родитељ или учитељ може додати задатке кроз Админ панел.</p>
        <button type="button" class="btn-3d btn-3d-sun" id="btn-mislisa-open-admin">⚙️ Отвори Админ панел</button>
      </div>
    ` : `
      <article class="mislisa-card-3d">
        <div class="mislisa-meta-row">
          <div class="mislisa-meta-badges">
            <span class="mislisa-grade-tag">🏅 Задатак ${taskNumText} • ${escapeHtml(pointsLabel(task.points))}</span>
            <span class="mislisa-source-chip">${sourceBadge}</span>
            ${solvedIds.includes(task.id) ? `<span class="mislisa-solved-chip">✓ Решено</span>` : ''}
          </div>
        </div>

        <p class="mislisa-question-text">${escapeHtml(task.question)}</p>

        <div class="mislisa-helper-bar">
          <button type="button" class="btn-audio-3d mislisa-action-btn" id="btn-mis-read-task">
            🔊 Преслушај питање
          </button>
          ${hasVisual(task) ? `
            <button
              type="button"
              class="btn-mislisa-visual mislisa-action-btn ${showVisual ? 'active' : ''}"
              id="btn-mis-toggle-image"
              aria-expanded="${showVisual ? 'true' : 'false'}"
            >
              ${showVisual ? '🙈 Сакриј слику' : '🖼️ Прикажи слику (помоћ)'}
            </button>
          ` : ''}
        </div>

        <div id="mis-image-slot">
          ${(showVisual && hasVisual(task)) ? buildVisualBoxHtml(task) : ''}
        </div>

        <div class="mislisa-options-list ${isLongOpts ? 'mislisa-options-wide' : ''}" role="group" aria-label="Понуђени одговори А до Д">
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
                <span class="mislisa-opt-text">${escapeHtml(optText)}</span>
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
        <button type="button" class="btn-3d btn-3d-neutral" id="btn-mis-order">
          ${shuffledMode ? '🔢 Редом (1–54)' : '🔀 Измешај питања'}
        </button>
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
          .map((opt, idx) => `Под ${MISLISA_LETTERS[idx]}: ${formatTextForSpeech(opt)}.`)
          .join(' ');
        speechEngine.speakText(`${formatTextForSpeech(task.question)} Понуђени одговори су: ${optsSpoken}`, {
          onStateChange: (active) => {
            readTaskBtn.classList.toggle('is-speaking', active);
            readTaskBtn.textContent = active ? '⏹️ Заустави' : '🔊 Преслушај питање';
          }
        });
      });
    }

    const toggleImgBtn = stageEl.querySelector('#btn-mis-toggle-image');
    if (toggleImgBtn && task) {
      toggleImgBtn.addEventListener('click', () => {
        soundEngine.click();
        toggleVisualDom(task);
      });
    }

    if (showVisual) {
      bindVisualZoom(stageEl.querySelector('#mis-image-slot'));
    }

    const orderBtn = stageEl.querySelector('#btn-mis-order');
    if (orderBtn) {
      orderBtn.addEventListener('click', () => {
        soundEngine.click();
        shuffledMode = !shuffledMode;
        deck = buildDeck();
        loadTask(0);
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

  startFilter('all');

  return {
    refresh() {
      if (!destroyed) startFilter(activeFilter);
    },
    destroy() {
      destroyed = true;
      speechEngine.stop();
      document.querySelector('.mislisa-lightbox')?.remove();
    }
  };
}
