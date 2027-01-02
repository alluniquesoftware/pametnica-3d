/**
 * ПАМЕТНИЦА 3Д — Главни модул, рутер и почетни 3Д екран
 */

import { appState } from './core/state.js?v=28';
import { soundEngine } from './audio/soundEngine.js?v=28';
import { speechEngine } from './audio/speechEngine.js?v=28';
import { confetti3d } from './effects/confetti3d.js?v=28';
import { attach3DTilt } from './core/ui.js?v=28';
import { mountWordGame } from './games/wordGame.js?v=28';
import { mountSentenceGame } from './games/sentenceGame.js?v=28';
import { mountMathGame } from './games/mathGame.js?v=28';
import { mountMislisaGame } from './games/mislisaGame.js?v=28';
import { mountFunHub } from './games/funHub.js?v=28';
import { mountDuelGame } from './games/duelGame.js?v=28';
import { MEMORY_LEVELS } from './games/funMemoryGame.js?v=28';
import { MAZE_STORIES } from './data/mazesData.js?v=28';
import { FUN_QUIZ_QUESTIONS } from './data/funQuizData.js?v=28';
import { renderKidsIcon } from './data/iconPack.js?v=28';
import { openAdminFlow } from './admin/adminPanel.js?v=28';
import { openAuthModal } from './auth/authModal.js?v=28';
import { showToast, showConfirmModal } from './core/ui.js?v=28';

let currentRoute = 'home';
let activeController = null;

const mainEl = document.getElementById('app-main');
const scoreEl = document.getElementById('header-score');
const starsEl = document.getElementById('header-stars');
const scorePillEl = document.getElementById('stat-points-pill');
const starsPillEl = document.getElementById('stat-stars-pill');
const authProfileBtn = document.getElementById('btn-auth-profile');
const headerUserNameEl = document.getElementById('header-user-name');
const resetScoreBtn = document.getElementById('btn-reset-score-pin');
const soundBtn = document.getElementById('btn-sound');
const soundIcon = document.getElementById('sound-icon');
const adminBtn = document.getElementById('btn-admin');
const homeBtn = document.getElementById('btn-home');

function hydrateHeaderIcons() {
  const ptIcon = scorePillEl?.querySelector('.stat-icon');
  const stIcon = starsPillEl?.querySelector('.stat-icon');
  const userIcon = authProfileBtn?.querySelector('.user-pill-icon');
  const resetIcon = resetScoreBtn?.querySelector('span');
  const adminIcon = adminBtn?.querySelector('span');
  if (ptIcon) ptIcon.innerHTML = renderKidsIcon('ui_trophy', 'header-svg-icon');
  if (stIcon) stIcon.innerHTML = renderKidsIcon('ui_star', 'header-svg-icon');
  if (userIcon) userIcon.innerHTML = renderKidsIcon('ui_user', 'header-svg-icon-sm');
  if (resetIcon) resetIcon.innerHTML = renderKidsIcon('ui_reset', 'header-svg-icon-sm');
  if (adminIcon) adminIcon.innerHTML = renderKidsIcon('ui_gear', 'header-svg-icon-sm');
}

function syncHeader(data, meta = {}) {
  scoreEl.textContent = data.progress.score;
  starsEl.textContent = data.progress.stars;

  if (meta.scoreChanged) {
    scorePillEl.classList.remove('bump');
    void scorePillEl.offsetWidth;
    scorePillEl.classList.add('bump');
  }
  if (meta.starsChanged) {
    starsPillEl.classList.remove('bump');
    void starsPillEl.offsetWidth;
    starsPillEl.classList.add('bump');
  }

  const user = appState.getCurrentUser();
  if (authProfileBtn && headerUserNameEl) {
    authProfileBtn.classList.toggle('logged-in', Boolean(user));
    headerUserNameEl.textContent = user ? user.displayName : 'Пријава';
    authProfileBtn.title = user
      ? `Пријављен: ${user.displayName} (кликни за профил или одјаву)`
      : 'Дефолтни профил (Гост) — кликни за пријаву';
  }

  const enabled = data.settings.soundEnabled;
  soundIcon.innerHTML = renderKidsIcon(enabled ? 'ui_sound_on' : 'ui_sound_off', 'header-svg-icon-sm');
  soundBtn.classList.toggle('muted', !enabled);
  soundBtn.setAttribute('aria-pressed', String(enabled));
}

function goHome() {
  soundEngine.click();
  navigate('home');
}

function navigate(route) {
  speechEngine.stop();
  if (activeController && activeController.destroy) {
    activeController.destroy();
    activeController = null;
  }
  currentRoute = route;

  if (route === 'home') {
    renderHome();
  } else if (route === 'words') {
    activeController = mountWordGame(mainEl, { onBackHome: goHome });
  } else if (route === 'sentences') {
    activeController = mountSentenceGame(mainEl, { onBackHome: goHome });
  } else if (route === 'math') {
    activeController = mountMathGame(mainEl, { onBackHome: goHome });
  } else if (route === 'mislisa') {
    activeController = mountMislisaGame(mainEl, { onOpenAdmin: openAdmin, onBackHome: goHome });
  } else if (route === 'fun') {
    activeController = mountFunHub(mainEl, { onBackHome: goHome });
  } else if (route === 'duel') {
    activeController = mountDuelGame(mainEl, { onBackHome: goHome });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHome() {
  const { progress, words, sentences, mislisa } = appState.data;
  const solvedWords = progress.wordSolvedIds.length;
  const solvedSents = progress.sentenceSolvedIds.length;
  const totalMath =
    (progress.mathSolvedCountByLevel[1] || 0) +
    (progress.mathSolvedCountByLevel[2] || 0) +
    (progress.mathSolvedCountByLevel[3] || 0);
  const solvedMis = progress.mislisaSolvedIds.length;
  const solvedMazes = (progress.mazeSolvedIds || []).length;
  const solvedMem = (progress.memorySolvedLevels || []).length;
  const solvedFunQuiz = (progress.funQuizSolvedIds || []).length;

  mainEl.innerHTML = `
    <section class="home-view">
      <div class="home-hero">
        <h1>Здраво! Шта данас играмо?</h1>
        <p>Изабери једну од 3Д образовних и забавних авантура, скупљај звездице и откључавај нове нивое!</p>
      </div>

      <div class="menu-grid">
        <button type="button" class="menu-card-3d menu-card-words" data-route="words" id="card-words">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_words', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">Решено: ${solvedWords} / ${words.length}</span>
          </div>
          <h2 class="menu-card-title">Слагање речи (Слова)</h2>
          <p class="menu-card-desc">Погледај 3Д сличицу и сложи реч од веселих ћириличних коцкица кроз 4 нивоа.</p>
          <span class="menu-card-cta">Играј сада →</span>
        </button>

        <button type="button" class="menu-card-3d menu-card-sentences" data-route="sentences" id="card-sentences">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_sentences', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">Решено: ${solvedSents} / ${sentences.length}</span>
          </div>
          <h2 class="menu-card-title">Слагање реченица</h2>
          <p class="menu-card-desc">Споји 3Д плочице са речима у правилну реченицу и пронађи скривене сметње.</p>
          <span class="menu-card-cta">Играј сада →</span>
        </button>

        <button type="button" class="menu-card-3d menu-card-math" data-route="math" id="card-math">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_math', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">Тачних: ${totalMath} • 1–3. разред</span>
          </div>
          <h2 class="menu-card-title">Математички квиз</h2>
          <p class="menu-card-desc">Подељено по разредима: скупови, сабирање, одузимање, облици, множење и сат!</p>
          <span class="menu-card-cta">Играј сада →</span>
        </button>

        <button type="button" class="menu-card-3d menu-card-mislisa" data-route="mislisa" id="card-mislisa">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_mislisa', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">Решено: ${solvedMis} / ${mislisa.length}</span>
          </div>
          <h2 class="menu-card-title">Мислиша (1. разред)</h2>
          <p class="menu-card-desc">54 логичка задатка са преслушавањем питања и помоћном сликом на клик!</p>
          <span class="menu-card-cta">Вежбај сада →</span>
        </button>

        <button type="button" class="menu-card-3d menu-card-fun" data-route="fun" id="card-fun">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_fun', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">Лавиринти ${solvedMazes}/${MAZE_STORIES.length} • Меморија ${solvedMem}/${MEMORY_LEVELS.length} • Квиз ${solvedFunQuiz}/${FUN_QUIZ_QUESTIONS.length}</span>
          </div>
          <h2 class="menu-card-title">Забава (Лавиринти, Меморија и Квиз)</h2>
          <p class="menu-card-desc">Изабери 20 лавирината, 3Д меморију или 45 забавних ИЛИ-ИЛИ питања!</p>
          <span class="menu-card-cta">Отвори забаву →</span>
        </button>

        <button type="button" class="menu-card-3d menu-card-duel" data-route="duel" id="card-duel">
          <div class="menu-card-top">
            <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_duel', 'menu-svg-icon')}</div>
            <span class="menu-badge-pill">2 играча • Уживо</span>
          </div>
          <h2 class="menu-card-title">Дуел мод (2 играча)</h2>
          <p class="menu-card-desc">Упишите два имена и такмичите се у Меморији, Лавиринтима на време или по 5 питања!</p>
          <span class="menu-card-cta">Започни дуел →</span>
        </button>
      </div>
    </section>
  `;

  const cards = mainEl.querySelectorAll('.menu-card-3d');
  attach3DTilt(cards, 9);

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      soundEngine.click();
      navigate(card.dataset.route);
    });
  });
}

function refreshCurrentView() {
  if (currentRoute === 'home') {
    renderHome();
  } else if (activeController && activeController.refresh) {
    activeController.refresh();
  }
}

function openProfileModal(options = {}) {
  speechEngine.stop();
  openAuthModal({
    ...options,
    onAuthChanged: () => {
      syncHeader(appState.data);
      refreshCurrentView();
      if (options.onAfterAuth) options.onAfterAuth();
    },
    onOpenAdmin: () => openAdmin()
  });
}

function openAdmin() {
  speechEngine.stop();
  if (!appState.isLoggedIn()) {
    openProfileModal({
      initialMode: 'login',
      reasonText: 'Дефолтни профил (Гост) користи основна питања. Пријавите се или направите налог да бисте мењали питања само за свог корисника.',
      onAfterAuth: () => {
        if (appState.isLoggedIn()) {
          openAdminFlow({ onContentUpdated: refreshCurrentView });
        }
      }
    });
    return;
  }

  openAdminFlow({
    onContentUpdated: refreshCurrentView
  });
}

async function openScoreResetConfirm() {
  speechEngine.stop();
  const ok = await showConfirmModal({
    title: 'Ресетовање поена',
    message: 'Да ли желиш да вратиш све поене и звездице на 0?',
    confirmLabel: 'Да, ресетуј',
    danger: true
  });
  if (!ok) return;
  appState.resetProgress();
  soundEngine.correct();
  showToast('Сви поени и звездице су враћени на 0!', { type: 'success', icon: '↺' });
  refreshCurrentView();
}

// Иницијализација
function bootstrap() {
  confetti3d.init(document.getElementById('confetti-canvas'));
  hydrateHeaderIcons();
  syncHeader(appState.data);

  appState.subscribe((data, meta) => {
    syncHeader(data, meta);
  });

  homeBtn.addEventListener('click', goHome);

  if (authProfileBtn) {
    authProfileBtn.addEventListener('click', () => {
      soundEngine.click();
      openProfileModal();
    });
  }

  if (resetScoreBtn) {
    resetScoreBtn.addEventListener('click', () => {
      soundEngine.click();
      openScoreResetConfirm();
    });
  }

  soundBtn.addEventListener('click', () => {
    const enabled = appState.toggleSound();
    if (!enabled) {
      speechEngine.stop();
    } else {
      soundEngine.click();
    }
  });

  adminBtn.addEventListener('click', () => {
    soundEngine.click();
    openAdmin();
  });

  navigate('home');
}

bootstrap();
