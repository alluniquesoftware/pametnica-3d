/**
 * ЗАБАВА — Почетни избор забавних игара кроз 3Д картице
 * - На уласку у Забаву приказују се 3 велике 3Д картице: Лавиринти, Меморија и Забавни квиз.
 * - Када се уђе у изабрану игру, игра се приказује самостално без пребацивача на друге игре
 *   све док се корисник не врати на главни мени (🏠 МЕНИ).
 */

import { appState } from '../core/state.js?v=28';
import { soundEngine } from '../audio/soundEngine.js?v=28';
import { speechEngine } from '../audio/speechEngine.js?v=28';
import { attach3DTilt } from '../core/ui.js?v=28';
import { MAZE_STORIES } from '../data/mazesData.js?v=28';
import { FUN_QUIZ_QUESTIONS } from '../data/funQuizData.js?v=28';
import { renderKidsIcon } from '../data/iconPack.js?v=28';
import { mountFunMazeGame } from './funMazeGame.js?v=28';
import { mountMemoryGame, MEMORY_LEVELS } from './funMemoryGame.js?v=28';
import { mountFunQuizGame } from './funQuizGame.js?v=28';

export function mountFunHub(container, { onBackHome } = {}) {
  let activeGame = null; // null = Забава мени са картицама; 'mazes' | 'memory' | 'quiz'
  let subController = null;
  let destroyed = false;

  function destroySubGame() {
    speechEngine.stop();
    if (subController && subController.destroy) {
      subController.destroy();
      subController = null;
    }
  }

  function renderFunMenu() {
    destroySubGame();
    activeGame = null;

    const { progress } = appState.data;
    const solvedMazes = (progress.mazeSolvedIds || []).length;
    const solvedMem = (progress.memorySolvedLevels || []).length;
    const solvedQuiz = (progress.funQuizSolvedIds || []).length;

    container.innerHTML = `
      <section class="home-view fun-menu-view">
        <div class="fun-menu-header">
          <div>
            <h1>Забава — Изабери игру!</h1>
            <p>Кликни на једну од 3Д картица и започни забавну авантуру!</p>
          </div>
          <button type="button" class="btn-game-menu" id="btn-fun-back-menu">← Врати се на мени</button>
        </div>

        <div class="fun-cards-grid">
          <button type="button" class="menu-card-3d menu-card-fun-mazes" data-fun-game="mazes" id="fun-card-mazes">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_maze', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Решено: ${solvedMazes} / ${MAZE_STORIES.length}</span>
            </div>
            <h2 class="menu-card-title">Лавиринти</h2>
            <p class="menu-card-desc">Помози мишу до сира, зеки до шаргарепе и освоји 20 лавирината кроз 4 нивоа тежине!</p>
            <span class="menu-card-cta">Играј лавиринте →</span>
          </button>

          <button type="button" class="menu-card-3d menu-card-fun-memory" data-fun-game="memory" id="fun-card-memory">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_memory', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Нивои: ${solvedMem} / ${MEMORY_LEVELS.length}</span>
            </div>
            <h2 class="menu-card-title">Игра меморије</h2>
            <p class="menu-card-desc">Окрећи 3Д картице и пронађи све парове кроз 4 нивоа — од 4×4 све до 6×5!</p>
            <span class="menu-card-cta">Играј меморију →</span>
          </button>

          <button type="button" class="menu-card-3d menu-card-fun-quiz" data-fun-game="quiz" id="fun-card-quiz">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_quiz', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Тачних: ${solvedQuiz} / ${FUN_QUIZ_QUESTIONS.length}</span>
            </div>
            <h2 class="menu-card-title">Забавни квиз</h2>
            <p class="menu-card-desc">Изабери једну од две картице, откриј неонски одговор и сазнај занимљиво објашњење!</p>
            <span class="menu-card-cta">Покрени квиз →</span>
          </button>
        </div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-fun-back-menu');
    if (backBtn && onBackHome) {
      backBtn.addEventListener('click', onBackHome);
    }

    const cards = container.querySelectorAll('.menu-card-3d[data-fun-game]');
    attach3DTilt(cards, 9);

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        soundEngine.click();
        openFunGame(card.dataset.funGame);
      });
    });
  }

  function openFunGame(gameId) {
    destroySubGame();
    activeGame = gameId;

    // Унутар изабране игре НЕМА табова ни избора других игара — само дугме 🏠 МЕНИ!
    if (gameId === 'memory') {
      subController = mountMemoryGame(container, { onBackHome, embeddedInFunHub: false });
    } else if (gameId === 'quiz') {
      subController = mountFunQuizGame(container, { onBackHome, embeddedInFunHub: false });
    } else {
      subController = mountFunMazeGame(container, { onBackHome, embeddedInFunHub: false });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderFunMenu();

  return {
    refresh() {
      if (destroyed) return;
      if (activeGame === null) {
        renderFunMenu();
      } else if (subController && subController.refresh) {
        subController.refresh();
      }
    },
    destroy() {
      destroyed = true;
      destroySubGame();
    }
  };
}
