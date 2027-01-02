/**
 * ЗАБАВА — Почетни избор забавних соло игара кроз 3Д картице (6 игара)
 * - Лавиринти, Игра меморије, Забавни квиз, Споји тачке, Пузле, Пронађи разлике
 */

import { appState } from '../core/state.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { attach3DTilt } from '../core/ui.js?v=30';
import { MAZE_STORIES } from '../data/mazesData.js?v=30';
import { FUN_QUIZ_QUESTIONS } from '../data/funQuizData.js?v=30';
import { CONNECT_DOTS_PICTURES } from '../data/connectDotsData.js?v=30';
import { PUZZLE_SCENES } from '../data/puzzleScenesData.js?v=30';
import { SPOT_DIFF_SCENES } from '../data/spotDiffData.js?v=30';
import { renderKidsIcon } from '../data/iconPack.js?v=30';
import { mountFunMazeGame } from './funMazeGame.js?v=30';
import { mountMemoryGame, MEMORY_LEVELS } from './funMemoryGame.js?v=30';
import { mountFunQuizGame } from './funQuizGame.js?v=30';
import { mountConnectDotsGame } from './funConnectDotsGame.js?v=30';
import { mountPuzzleGame } from './funPuzzleGame.js?v=30';
import { mountSpotDiffGame } from './funSpotDiffGame.js?v=30';

export function mountFunHub(container, { onBackHome } = {}) {
  let activeGame = null;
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
    const solvedDots = (progress.connectDotsSolvedIds || []).length;
    const solvedPuzzles = (progress.puzzleSolvedIds || []).length;
    const solvedDiffs = (progress.spotDiffSolvedIds || []).length;

    container.innerHTML = `
      <section class="home-view fun-menu-view">
        <div class="fun-menu-header">
          <div>
            <h1>Забава — Изабери игру!</h1>
            <p>Изабери једну од 6 забавних игара и крени у авантуру!</p>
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

          <button type="button" class="menu-card-3d menu-card-fun-dots" data-fun-game="connectdots" id="fun-card-dots">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_connect_dots', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Слике: ${solvedDots} / ${CONNECT_DOTS_PICTURES.length}</span>
            </div>
            <h2 class="menu-card-title">Споји тачке</h2>
            <p class="menu-card-desc">Повезуј тачке 1 → 2 → 3 → 4 кроз 3 нивоа тежине и откриј сакривене слике!</p>
            <span class="menu-card-cta">Споји тачке →</span>
          </button>

          <button type="button" class="menu-card-3d menu-card-fun-puzzle" data-fun-game="puzzle" id="fun-card-puzzle">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_puzzle', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Сложено: ${solvedPuzzles} • ${PUZZLE_SCENES.length} слика</span>
            </div>
            <h2 class="menu-card-title">Пузле</h2>
            <p class="menu-card-desc">Сложи шарене слагалице од 4, 8 или 12 делова превлачењем уз помоћ слике са стране!</p>
            <span class="menu-card-cta">Сложи пузле →</span>
          </button>

          <button type="button" class="menu-card-3d menu-card-fun-diff" data-fun-game="spotdiff" id="fun-card-diff">
            <div class="menu-card-top">
              <div class="menu-icon-3d" aria-hidden="true">${renderKidsIcon('ui_spot_diff', 'menu-svg-icon')}</div>
              <span class="menu-badge-pill">Сцене: ${solvedDiffs} / ${SPOT_DIFF_SCENES.length}</span>
            </div>
            <h2 class="menu-card-title">Пронађи разлике</h2>
            <p class="menu-card-desc">Упореди две слике и заокружи 5, 10 или 15 скривених разлика!</p>
            <span class="menu-card-cta">Тражи разлике →</span>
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

    if (gameId === 'memory') {
      subController = mountMemoryGame(container, { onBackHome, embeddedInFunHub: false });
    } else if (gameId === 'quiz') {
      subController = mountFunQuizGame(container, { onBackHome, embeddedInFunHub: false });
    } else if (gameId === 'connectdots') {
      subController = mountConnectDotsGame(container, { onBackHome });
    } else if (gameId === 'puzzle') {
      subController = mountPuzzleGame(container, { onBackHome });
    } else if (gameId === 'spotdiff') {
      subController = mountSpotDiffGame(container, { onBackHome });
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
