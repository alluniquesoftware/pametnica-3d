/**
 * ЗАБАВА — Центар забавних игара (Лавиринти + Меморија)
 * Омогућава лако пребацивање између свих игара у секцији Забава једним кликом.
 */

import { appState } from '../core/state.js';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { MAZE_STORIES } from '../data/mazesData.js?v=6';
import { FUN_QUIZ_QUESTIONS } from '../data/funQuizData.js?v=8';
import { mountFunMazeGame } from './funMazeGame.js?v=6';
import { mountMemoryGame, MEMORY_LEVELS } from './funMemoryGame.js?v=7';
import { mountFunQuizGame } from './funQuizGame.js?v=8';

export function mountFunHub(container, { onBackHome, initialTab = 'mazes' } = {}) {
  let activeTab = ['mazes', 'memory', 'quiz'].includes(initialTab) ? initialTab : 'mazes';
  let subController = null;
  let destroyed = false;

  container.innerHTML = `
    <div class="fun-hub-shell">
      <div class="fun-hub-bar" role="navigation" aria-label="Игре у секцији Забава">
        <button type="button" class="btn-game-menu" id="btn-fun-back-menu">🏠 МЕНИ</button>
        <div class="fun-hub-tabs" role="tablist" aria-label="Избор забавне игре">
          <button type="button" class="fun-tab-btn" id="fun-tab-mazes" data-fun-tab="mazes" role="tab">
            <span class="fun-tab-emoji" aria-hidden="true">🧭</span>
            <span class="fun-tab-text">
              <span class="fun-tab-title">Лавиринти</span>
              <span class="fun-tab-meta" id="fun-tab-mazes-meta">0 / ${MAZE_STORIES.length}</span>
            </span>
          </button>
          <button type="button" class="fun-tab-btn" id="fun-tab-memory" data-fun-tab="memory" role="tab">
            <span class="fun-tab-emoji" aria-hidden="true">🃏</span>
            <span class="fun-tab-text">
              <span class="fun-tab-title">Меморија</span>
              <span class="fun-tab-meta" id="fun-tab-memory-meta">0 / ${MEMORY_LEVELS.length} нивоа</span>
            </span>
          </button>
          <button type="button" class="fun-tab-btn" id="fun-tab-quiz" data-fun-tab="quiz" role="tab">
            <span class="fun-tab-emoji" aria-hidden="true">❓</span>
            <span class="fun-tab-text">
              <span class="fun-tab-title">Забавни квиз</span>
              <span class="fun-tab-meta" id="fun-tab-quiz-meta">0 / ${FUN_QUIZ_QUESTIONS.length}</span>
            </span>
          </button>
        </div>
      </div>
      <div id="fun-subgame-root"></div>
    </div>
  `;

  const subRoot = container.querySelector('#fun-subgame-root');
  const backBtn = container.querySelector('#btn-fun-back-menu');
  const tabBtns = container.querySelectorAll('.fun-tab-btn[data-fun-tab]');

  function syncTabBadges() {
    if (destroyed) return;
    const mazeSolved = (appState.data.progress.mazeSolvedIds || []).length;
    const memSolved = (appState.data.progress.memorySolvedLevels || []).length;
    const quizSolved = (appState.data.progress.funQuizSolvedIds || []).length;

    const mazeMeta = container.querySelector('#fun-tab-mazes-meta');
    const memMeta = container.querySelector('#fun-tab-memory-meta');
    const quizMeta = container.querySelector('#fun-tab-quiz-meta');
    if (mazeMeta) mazeMeta.textContent = `${mazeSolved} / ${MAZE_STORIES.length}`;
    if (memMeta) memMeta.textContent = `${memSolved} / ${MEMORY_LEVELS.length} нивоа`;
    if (quizMeta) quizMeta.textContent = `${quizSolved} / ${FUN_QUIZ_QUESTIONS.length}`;

    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.funTab === activeTab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function mountTab(tab) {
    speechEngine.stop();
    if (subController && subController.destroy) {
      subController.destroy();
      subController = null;
    }
    activeTab = tab;
    syncTabBadges();

    if (activeTab === 'memory') {
      subController = mountMemoryGame(subRoot, { onBackHome, embeddedInFunHub: true });
    } else if (activeTab === 'quiz') {
      subController = mountFunQuizGame(subRoot, { onBackHome, embeddedInFunHub: true });
    } else {
      subController = mountFunMazeGame(subRoot, { onBackHome, embeddedInFunHub: true });
    }
  }

  if (backBtn && onBackHome) {
    backBtn.addEventListener('click', onBackHome);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.funTab;
      if (next === activeTab) return;
      soundEngine.click();
      mountTab(next);
    });
  });

  const unsubscribe = appState.subscribe(() => {
    syncTabBadges();
  });

  mountTab(activeTab);

  return {
    refresh() {
      syncTabBadges();
      if (subController && subController.refresh) subController.refresh();
    },
    destroy() {
      destroyed = true;
      unsubscribe();
      speechEngine.stop();
      if (subController && subController.destroy) {
        subController.destroy();
        subController = null;
      }
    }
  };
}
