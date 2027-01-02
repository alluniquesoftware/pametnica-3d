/**
 * ДУЕЛ МОД (2 играча на истом уређају)
 * 1. Упис два имена и избор игре:
 *    - 🃏 Меморија: наизменично по 1 потез, прозивка пре сваког потеза, бочни семафор, више парова побеђује.
 *    - 🧭 Лавиринти: свако добија различит лавиринт истог нивоа, мери се време штоперицом, бржи побеђује.
 *    - ❓ Питања: наизменично по 5 питања (укупно 10 без понављања), броји се и сабира број покушаја —
 *      мање покушаја побеђује!
 */

import { appState } from '../core/state.js?v=30';
import { latinToSerbianCyrillic } from '../core/storage.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';
import { speechEngine } from '../audio/speechEngine.js?v=30';
import { confetti3d } from '../effects/confetti3d.js?v=30';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js?v=30';
import { MISLISA_LETTERS, SERBIAN_CYRILLIC_ALPHABET } from '../data/defaultData.js?v=30';
import { renderMediaHtml } from '../data/illustrations.js?v=30';
import { renderSentenceSceneHtml } from '../data/sentenceScenes.js?v=30';
import {
  MAZE_LEVELS,
  MAZE_STORIES,
  WALL_TOP,
  WALL_RIGHT,
  WALL_BOTTOM,
  WALL_LEFT,
  buildMazeGrid
} from '../data/mazesData.js?v=30';
import { FUN_QUIZ_QUESTIONS } from '../data/funQuizData.js?v=30';
import { renderKidsIcon, renderEnhancedMediaHtml, getKidsIconCanvasImage } from '../data/iconPack.js?v=30';
import {
  MEMORY_LEVELS,
  MEMORY_CARD_POOL,
  showMatchedCardPopup,
  dismissMatchedCardPopup
} from './funMemoryGame.js?v=30';

let rememberedNames = ['', ''];

function formatSeconds(ms) {
  const sec = Math.max(0, ms) / 1000;
  return `${sec.toFixed(1)} сек`;
}

function generateDuelMathQuestion(seenSet) {
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

  for (let attempt = 0; attempt < 60; attempt++) {
    const kind = randInt(1, 3);
    let question = '';
    let answer = 0;
    let explanation = '';

    if (kind === 1) {
      const a = randInt(2, 12);
      const b = randInt(2, 12);
      question = `Колико је ${a} + ${b}?`;
      answer = a + b;
      explanation = `${a} + ${b} = ${answer}.`;
    } else if (kind === 2) {
      const a = randInt(7, 20);
      const b = randInt(2, a - 1);
      question = `Колико је ${a} − ${b}?`;
      answer = a - b;
      explanation = `${a} − ${b} = ${answer}.`;
    } else {
      const a = randInt(2, 6);
      const b = randInt(2, 6);
      question = `Колико је ${a} × ${b}?`;
      answer = a * b;
      explanation = `${a} × ${b} = ${answer}.`;
    }

    if (seenSet.has(question)) continue;
    seenSet.add(question);

    const optSet = new Set([answer]);
    const offsets = shuffleArray([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
    for (const d of offsets) {
      if (optSet.size >= 4) break;
      const cand = answer + d;
      if (cand >= 0 && !optSet.has(cand)) optSet.add(cand);
    }
    while (optSet.size < 4) {
      optSet.add(randInt(1, 36));
    }

    const opts = shuffleArray([...optSet]).map((val) => ({
      label: String(val),
      isCorrect: val === answer
    }));

    return {
      id: `dm-${question}`,
      source: 'math',
      badge: '🧮 Математички квиз',
      question,
      options: opts,
      explanation
    };
  }
  return null;
}

function normalizeMislisaToDuel(task) {
  const opts = (task.options || []).slice(0, 5).map((text, idx) => ({
    letter: MISLISA_LETTERS[idx],
    label: String(text),
    isCorrect: idx === Number(task.correctIndex)
  }));
  return {
    id: `dmis-${task.id}`,
    source: 'mislisa',
    badge: '🧠 Мислиша',
    question: task.question,
    mediaItem: (task.imageData || task.imageUrl || task.svgKey) ? task : null,
    options: opts,
    explanation: task.explanation || ''
  };
}

function normalizeFunQuizToDuel(q) {
  const opts = shuffleArray(
    q.options.map((opt, idx) => ({
      icon: opt.icon,
      label: opt.label,
      isCorrect: idx === q.correctIndex
    }))
  );
  return {
    id: `dfq-${q.id}`,
    source: 'funquiz',
    badge: '❓ Забавни квиз',
    question: q.question,
    options: opts,
    explanation: q.fact || ''
  };
}

function tokenizeDuelSentence(str) {
  return String(str || '').trim().split(/\s+/).filter(Boolean);
}

function buildFairPairedDeck(items, getBucketKey, normalizeFn, rounds = 5) {
  const buckets = new Map();
  shuffleArray(items || []).forEach((item) => {
    const k = String(getBucketKey(item));
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(item);
  });

  const deck = [];
  const usedBucketOrder = [];

  for (let r = 0; r < rounds; r++) {
    const eligibleKeys = [...buckets.keys()].filter((k) => buckets.get(k).length >= 2);
    if (!eligibleKeys.length) break;
    // Прво бирамо различите дужине/нивое да рунде буду разноврсне, а увек ИСТЕ за оба играча у рунди
    const freshKeys = eligibleKeys.filter((k) => !usedBucketOrder.includes(k));
    const pickFrom = freshKeys.length ? freshKeys : eligibleKeys;
    const chosenKey = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    usedBucketOrder.push(chosenKey);

    const arr = buckets.get(chosenKey);
    const itemA = arr.pop();
    const itemB = arr.pop();
    deck.push(normalizeFn(itemA, chosenKey));
    deck.push(normalizeFn(itemB, chosenKey));
  }

  return deck;
}

function normalizeWordToDuel(w, letterCountStr) {
  const upperWord = String(w.word || '').trim().toUpperCase();
  const targetLetters = [...upperWord];
  const letterCount = Number(letterCountStr) || targetLetters.length;

  const tiles = targetLetters.map((ch, idx) => ({
    id: `dw-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    text: ch,
    colorIdx: idx % 5
  }));

  const distractors = shuffleArray(
    SERBIAN_CYRILLIC_ALPHABET.filter((ch) => !targetLetters.includes(ch))
  ).slice(0, 2);

  distractors.forEach((ch, idx) => {
    tiles.push({
      id: `dwd-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      text: ch,
      colorIdx: (targetLetters.length + idx) % 5
    });
  });

  return {
    id: `dw-${w.id}`,
    source: 'words',
    badge: `🔤 Састави реч (${letterCount} слова)`,
    question: 'Погледај сличицу и састави реч од понуђених слова:',
    wordItem: w,
    targetTokens: targetLetters,
    correctAnswer: upperWord,
    spokenPrompt: upperWord,
    tiles: shuffleArray(tiles)
  };
}

function normalizeSentenceToDuel(s, wordCountStr) {
  const targetTokens = tokenizeDuelSentence(s.sentence);
  const wordCount = Number(wordCountStr) || targetTokens.length;
  const targetUpperSet = new Set(targetTokens.map((t) => t.toUpperCase()));

  const tiles = targetTokens.map((word, idx) => ({
    id: `ds-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    text: word,
    colorIdx: idx % 5
  }));

  const distractors = (s.distractors || [])
    .map((d) => String(d).trim())
    .filter((d) => d && !targetUpperSet.has(d.toUpperCase()))
    .slice(0, 2);

  distractors.forEach((word, idx) => {
    tiles.push({
      id: `dsd-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      text: word,
      colorIdx: (targetTokens.length + idx) % 5
    });
  });

  return {
    id: `ds-${s.id}`,
    source: 'sentences',
    badge: `📝 Састави реченицу (${wordCount} речи)`,
    question: 'Погледај сцену и сложи речи у правилну реченицу:',
    sentenceItem: s,
    targetTokens,
    correctAnswer: targetTokens.join(' '),
    spokenPrompt: s.sentence,
    tiles: shuffleArray(tiles)
  };
}

function buildDuelQuestionDeck(topic) {
  const totalNeeded = 10; // По 5 питања сваком играчу
  const seenMath = new Set();

  if (topic === 'words') {
    return buildFairPairedDeck(
      appState.data.words || [],
      (w) => [...String(w.word || '').trim()].length,
      normalizeWordToDuel,
      5
    );
  }

  if (topic === 'sentences') {
    return buildFairPairedDeck(
      appState.data.sentences || [],
      (s) => tokenizeDuelSentence(s.sentence).length,
      normalizeSentenceToDuel,
      5
    );
  }

  if (topic === 'mislisa') {
    const paired = buildFairPairedDeck(
      appState.data.mislisa || [],
      (m) => Number(m.points) || 3,
      (m) => normalizeMislisaToDuel(m),
      5
    );
    if (paired.length === totalNeeded) return paired;
    const pool = shuffleArray(appState.data.mislisa || []);
    return pool.slice(0, totalNeeded).map(normalizeMislisaToDuel);
  }

  if (topic === 'funquiz') {
    const pool = shuffleArray(FUN_QUIZ_QUESTIONS);
    return pool.slice(0, totalNeeded).map(normalizeFunQuizToDuel);
  }

  // Default: 'math'
  const out = [];
  for (let i = 0; i < totalNeeded; i++) {
    const q = generateDuelMathQuestion(seenMath);
    if (q) out.push(q);
  }
  return out;
}

export function mountDuelGame(container, { onBackHome } = {}) {
  let destroyed = false;
  let players = [rememberedNames[0] || '', rememberedNames[1] || ''];
  let selectedMode = 'memory'; // 'memory' | 'mazes' | 'questions'
  let selectedMemLevel = 1;
  let selectedMazeLevel = 1;
  let selectedQuizTopic = 'math'; // 'math' | 'mislisa' | 'funquiz' | 'words' | 'sentences'

  let activeTimers = new Set();
  let activeIntervals = new Set();
  let activeKeyHandler = null;
  let activeResizeHandler = null;

  function scheduleTimer(fn, ms) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      if (!destroyed) fn();
    }, ms);
    activeTimers.add(id);
    return id;
  }

  function scheduleInterval(fn, ms) {
    const id = setInterval(() => {
      if (!destroyed) fn();
    }, ms);
    activeIntervals.add(id);
    return id;
  }

  function clearRuntime() {
    dismissMatchedCardPopup();
    speechEngine.stop();
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers.clear();
    activeIntervals.forEach((id) => clearInterval(id));
    activeIntervals.clear();
    if (activeKeyHandler) {
      window.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
    if (activeResizeHandler) {
      window.removeEventListener('resize', activeResizeHandler);
      activeResizeHandler = null;
    }
  }

  function announceTurn(text) {
    if (!appState.data.settings.soundEnabled || destroyed) return;
    speechEngine.speakText(text);
  }

  function getDisplayNames() {
    return [
      players[0].trim() || 'Играч 1',
      players[1].trim() || 'Играч 2'
    ];
  }

  function formatPlayerName(raw, fallback) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return fallback;
    const cyr = latinToSerbianCyrillic(trimmed);
    return cyr.charAt(0).toUpperCase() + cyr.slice(1);
  }

  // =========================================================================
  // 1. ЕКРАН ЗА УНОС ИМЕНА И ИЗБОР ИГРЕ
  // =========================================================================
  function renderSetup() {
    clearRuntime();

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:#F3E8FF;box-shadow:0 4px 0 #D8B4FE;" aria-hidden="true">${renderKidsIcon('ui_duel', 'title-svg-icon')}</div>
              <div>
                <h1>Дуел мод (2 играча)</h1>
                <p class="game-subtitle">Упишите два имена, изаберите игру и нека бољи победи!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-duel-back-menu">← Врати се на мени</button>
          </div>
        </div>

        <div class="game-stage duel-setup-stage">
          <div class="duel-names-grid">
            <div class="duel-name-card duel-p0-card">
              <label class="duel-name-label" for="duel-p1-input">🔵 Такмичар 1</label>
              <input
                type="text"
                id="duel-p1-input"
                class="duel-name-input"
                maxlength="18"
                placeholder="Упиши име (нпр. Мила)"
                value="${escapeHtml(players[0])}"
                autocomplete="off"
              />
            </div>

            <div class="duel-vs-circle" aria-hidden="true">ВС</div>

            <div class="duel-name-card duel-p1-card">
              <label class="duel-name-label" for="duel-p2-input">🔴 Такмичар 2</label>
              <input
                type="text"
                id="duel-p2-input"
                class="duel-name-input"
                maxlength="18"
                placeholder="Упиши име (нпр. Лука)"
                value="${escapeHtml(players[1])}"
                autocomplete="off"
              />
            </div>
          </div>

          <div class="duel-mode-section">
            <h2 class="duel-section-heading">Изабери игру за такмичење</h2>
            <div class="duel-mode-grid" role="radiogroup" aria-label="Избор дуел игре">
              <button type="button" class="duel-mode-card ${selectedMode === 'memory' ? 'active' : ''}" data-duel-mode="memory" id="duel-mode-memory">
                <span class="duel-mode-icon">${renderKidsIcon('ui_memory', 'duel-mode-svg')}</span>
                <span class="duel-mode-title">Меморија</span>
                <span class="duel-mode-desc">Ко погоди пар — игра поново! Побеђује ко пронађе више парова.</span>
              </button>

              <button type="button" class="duel-mode-card ${selectedMode === 'mazes' ? 'active' : ''}" data-duel-mode="mazes" id="duel-mode-mazes">
                <span class="duel-mode-icon">${renderKidsIcon('ui_maze', 'duel-mode-svg')}</span>
                <span class="duel-mode-title">Лавиринти</span>
                <span class="duel-mode-desc">Свако добија различит лавиринт — мери се време, бржи побеђује!</span>
              </button>

              <button type="button" class="duel-mode-card ${selectedMode === 'questions' ? 'active' : ''}" data-duel-mode="questions" id="duel-mode-questions">
                <span class="duel-mode-icon">${renderKidsIcon('ui_quiz', 'duel-mode-svg')}</span>
                <span class="duel-mode-title">Питања (по 5)</span>
                <span class="duel-mode-desc">Свако има по 1 покушај на 5 питања — више тачних одговора побеђује!</span>
              </button>
            </div>
          </div>

          <div class="duel-suboptions-box" id="duel-suboptions-box">
            ${renderSubOptionsHtml()}
          </div>

          <div class="duel-start-row">
            <button type="button" class="btn-3d btn-3d-mint duel-start-btn" id="btn-duel-start">
              ⚔️ Започни дуел!
            </button>
          </div>
        </div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-duel-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    const p1Input = container.querySelector('#duel-p1-input');
    const p2Input = container.querySelector('#duel-p2-input');

    const syncInputs = () => {
      players[0] = p1Input.value;
      players[1] = p2Input.value;
      rememberedNames = [players[0], players[1]];
    };

    p1Input.addEventListener('input', syncInputs);
    p2Input.addEventListener('input', syncInputs);
    p1Input.addEventListener('blur', () => {
      if (p1Input.value.trim()) {
        p1Input.value = formatPlayerName(p1Input.value, '');
        syncInputs();
      }
    });
    p2Input.addEventListener('blur', () => {
      if (p2Input.value.trim()) {
        p2Input.value = formatPlayerName(p2Input.value, '');
        syncInputs();
      }
    });

    container.querySelectorAll('.duel-mode-card[data-duel-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMode = btn.dataset.duelMode;
        soundEngine.click();
        container.querySelectorAll('.duel-mode-card').forEach((b) => {
          b.classList.toggle('active', b.dataset.duelMode === selectedMode);
        });
        const subBox = container.querySelector('#duel-suboptions-box');
        if (subBox) {
          subBox.innerHTML = renderSubOptionsHtml();
          bindSubOptions(subBox);
        }
      });
    });

    const subBox = container.querySelector('#duel-suboptions-box');
    if (subBox) bindSubOptions(subBox);

    const startBtn = container.querySelector('#btn-duel-start');
    startBtn.addEventListener('click', () => {
      players[0] = formatPlayerName(p1Input.value, 'Играч 1');
      players[1] = formatPlayerName(p2Input.value, 'Играч 2');
      rememberedNames = [players[0], players[1]];
      soundEngine.click();
      launchSelectedDuel();
    });
  }

  function renderSubOptionsHtml() {
    if (selectedMode === 'memory') {
      return `
        <div class="duel-subopt-title">Величина табле меморије:</div>
        <div class="level-pills" style="justify-content:center;">
          ${MEMORY_LEVELS.map((m) => `
            <button type="button" class="level-pill ${selectedMemLevel === m.level ? 'active' : ''}" data-sub-mem="${m.level}">
              🃏 ${m.title} (${m.desc})
            </button>
          `).join('')}
        </div>
      `;
    }
    if (selectedMode === 'mazes') {
      return `
        <div class="duel-subopt-title">Тежина лавирината (сваки играч добија различит лавиринт):</div>
        <div class="level-pills" style="justify-content:center;">
          ${MAZE_LEVELS.map((m) => `
            <button type="button" class="level-pill ${selectedMazeLevel === m.level ? 'active' : ''}" data-sub-maze="${m.level}">
              🧭 ${m.title} (${m.desc})
            </button>
          `).join('')}
        </div>
      `;
    }
    const topics = [
      { id: 'math', label: '🧮 Математички квиз' },
      { id: 'mislisa', label: '🧠 Мислиша' },
      { id: 'funquiz', label: '❓ Забавни квиз' },
      { id: 'words', label: '🔤 Састави реч' },
      { id: 'sentences', label: '📝 Састави реченицу' }
    ];
    return `
      <div class="duel-subopt-title">Категорија питања (свако има по 1 покушај на 5 питања):</div>
      <div class="level-pills" style="justify-content:center;">
        ${topics.map((t) => `
          <button type="button" class="level-pill ${selectedQuizTopic === t.id ? 'active' : ''}" data-sub-topic="${t.id}">
            ${t.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  function bindSubOptions(root) {
    root.querySelectorAll('[data-sub-mem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMemLevel = Number(btn.dataset.subMem);
        soundEngine.click();
        root.querySelectorAll('[data-sub-mem]').forEach((b) => b.classList.toggle('active', Number(b.dataset.subMem) === selectedMemLevel));
      });
    });
    root.querySelectorAll('[data-sub-maze]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMazeLevel = Number(btn.dataset.subMaze);
        soundEngine.click();
        root.querySelectorAll('[data-sub-maze]').forEach((b) => b.classList.toggle('active', Number(b.dataset.subMaze) === selectedMazeLevel));
      });
    });
    root.querySelectorAll('[data-sub-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedQuizTopic = btn.dataset.subTopic;
        soundEngine.click();
        root.querySelectorAll('[data-sub-topic]').forEach((b) => b.classList.toggle('active', b.dataset.subTopic === selectedQuizTopic));
      });
    });
  }

  function launchSelectedDuel() {
    if (selectedMode === 'memory') {
      startMemoryDuel();
    } else if (selectedMode === 'mazes') {
      startMazeDuel();
    } else {
      startQuestionsDuel();
    }
  }

  // =========================================================================
  // 2. ДУЕЛ: МЕМОРИЈА (погодак даје бонус потез + велика картица + ред изнад резултата)
  // =========================================================================
  function startMemoryDuel() {
    clearRuntime();
    const [p1, p2] = getDisplayNames();
    const cfg = MEMORY_LEVELS.find((l) => l.level === selectedMemLevel) || MEMORY_LEVELS[0];
    const chosen = shuffleArray(MEMORY_CARD_POOL).slice(0, cfg.pairs);
    const cards = shuffleArray(
      chosen.flatMap((item, idx) => [
        { uid: `${item.key}-a-${idx}`, ...item, flipped: false, matched: false, owner: -1 },
        { uid: `${item.key}-b-${idx}`, ...item, flipped: false, matched: false, owner: -1 }
      ])
    );

    let activePlayer = 0; // 0 или 1 — ко погоди пар, игра поново!
    let bonusTurn = false;
    let pairScores = [0, 0];
    let turnCounts = [0, 0];
    let flippedIndices = [];
    let matchedCount = 0;
    let boardLocked = false;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sky-soft);box-shadow:0 4px 0 #B5D9FF;" aria-hidden="true">${renderKidsIcon('ui_memory', 'title-svg-icon')}</div>
              <div>
                <h1>Дуел: Меморија (${cfg.desc})</h1>
                <p class="game-subtitle">Ко погоди пар — игра поново! Побеђује ко пронађе више парова.</p>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-left:auto;">
              <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-change-setup" style="padding:9px 14px;font-size:14px;">⚔️ Подешавања</button>
              <button type="button" class="btn-game-menu" id="btn-duel-back-menu" style="margin-left:0;">← Врати се на мени</button>
            </div>
          </div>
        </div>

        <div class="duel-callout-banner duel-turn-p0" id="duel-callout-banner" role="status" aria-live="polite">
          <span class="duel-callout-icon" id="duel-callout-icon">📢</span>
          <span class="duel-callout-text" id="duel-callout-text">На потезу је: <strong>${escapeHtml(p1)}</strong>!</span>
        </div>

        <div class="duel-play-layout">
          <div class="duel-main-board">
            <div class="memory-grid memory-grid-lvl-${cfg.level}" role="grid" aria-label="Дуел табла меморије ${cfg.desc}">
              ${cards.map((card, idx) => `
                <button
                  type="button"
                  class="memory-card-btn memory-theme-${cfg.level}"
                  data-duel-card="${idx}"
                  aria-label="Картица ${idx + 1}"
                  aria-pressed="false"
                >
                  <span class="memory-card-inner">
                    <span class="memory-card-back" aria-hidden="true">
                      <span class="memory-back-star">★</span>
                    </span>
                    <span class="memory-card-front" style="background:${card.tint};">
                      ${renderKidsIcon(card.key, 'memory-svg-icon')}
                      <span class="memory-front-label">${escapeHtml(card.label)}</span>
                    </span>
                  </span>
                </button>
              `).join('')}
            </div>
          </div>

          <aside class="duel-sidebar-score" aria-label="Резултат дуела">
            <div class="duel-sb-next-turn duel-turn-p0" id="duel-sb-next-turn" role="status" aria-live="polite">
              <span class="duel-sb-next-label" id="duel-sb-next-label">🎯 СЛЕДЕЋИ ИГРА</span>
              <strong class="duel-sb-next-name" id="duel-sb-next-name">🔵 ${escapeHtml(p1)}</strong>
              <span class="duel-sb-bonus-pill hidden" id="duel-sb-bonus-pill">🔥 ПОГОДАК — ИГРА ПОНОВО!</span>
            </div>

            <h2 class="duel-sidebar-title">🏆 РЕЗУЛТАТ</h2>
            <div class="duel-score-card duel-score-p0 active-turn" id="duel-sb-p0">
              <div class="duel-sb-head">
                <span class="duel-sb-name">🔵 ${escapeHtml(p1)}</span>
                <span class="duel-sb-turn-tag" id="duel-sb-tag-0">НА ПОТЕЗУ</span>
              </div>
              <div class="duel-sb-big" id="duel-sb-val-0">0</div>
              <div class="duel-sb-sub" id="duel-sb-sub-0">парова • 0 потеза</div>
            </div>

            <div class="duel-score-card duel-score-p1" id="duel-sb-p1">
              <div class="duel-sb-head">
                <span class="duel-sb-name">🔴 ${escapeHtml(p2)}</span>
                <span class="duel-sb-turn-tag" id="duel-sb-tag-1">ЧЕКА</span>
              </div>
              <div class="duel-sb-big" id="duel-sb-val-1">0</div>
              <div class="duel-sb-sub" id="duel-sb-sub-1">парова • 0 потеза</div>
            </div>

            <div class="duel-sb-footer" id="duel-sb-progress">
              Отворено парова: <strong>0 / ${cfg.pairs}</strong>
            </div>
          </aside>
        </div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-duel-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);
    container.querySelector('#btn-duel-change-setup').addEventListener('click', () => {
      soundEngine.click();
      renderSetup();
    });

    function syncMemoryScoreboard(announce = false) {
      const names = [p1, p2];
      const activeName = names[activePlayer];
      const activeDot = activePlayer === 0 ? '🔵' : '🔴';

      const banner = container.querySelector('#duel-callout-banner');
      const calloutIcon = container.querySelector('#duel-callout-icon');
      const calloutText = container.querySelector('#duel-callout-text');
      if (banner) {
        banner.classList.toggle('duel-turn-p0', activePlayer === 0);
        banner.classList.toggle('duel-turn-p1', activePlayer === 1);
        banner.classList.toggle('duel-bonus-turn', bonusTurn);
      }
      if (calloutIcon) {
        calloutIcon.textContent = bonusTurn ? '🔥' : '📢';
      }
      if (calloutText) {
        calloutText.innerHTML = bonusTurn
          ? `Браво! <strong>${escapeHtml(activeName)}</strong> је погодио/ла пар и <strong>ИГРА ПОНОВО</strong>!`
          : `На потезу је: <strong>${escapeHtml(activeName)}</strong>!`;
      }

      const sbNext = container.querySelector('#duel-sb-next-turn');
      const sbNextLabel = container.querySelector('#duel-sb-next-label');
      const sbNextName = container.querySelector('#duel-sb-next-name');
      const sbBonusPill = container.querySelector('#duel-sb-bonus-pill');
      if (sbNext) {
        sbNext.classList.toggle('duel-turn-p0', activePlayer === 0);
        sbNext.classList.toggle('duel-turn-p1', activePlayer === 1);
        sbNext.classList.toggle('duel-bonus-turn', bonusTurn);
      }
      if (sbNextLabel) {
        sbNextLabel.textContent = bonusTurn ? '🔥 ИГРА ПОНОВО' : '🎯 СЛЕДЕЋИ ИГРА';
      }
      if (sbNextName) {
        sbNextName.textContent = `${activeDot} ${activeName}`;
      }
      if (sbBonusPill) {
        sbBonusPill.classList.toggle('hidden', !bonusTurn);
      }

      [0, 1].forEach((idx) => {
        const card = container.querySelector(`#duel-sb-p${idx}`);
        const tag = container.querySelector(`#duel-sb-tag-${idx}`);
        const val = container.querySelector(`#duel-sb-val-${idx}`);
        const sub = container.querySelector(`#duel-sb-sub-${idx}`);
        if (card) {
          card.classList.toggle('active-turn', idx === activePlayer);
          card.classList.toggle('bonus-turn-card', idx === activePlayer && bonusTurn);
        }
        if (tag) {
          tag.textContent = idx === activePlayer
            ? (bonusTurn ? '🔥 ИГРА ПОНОВО' : 'НА ПОТЕЗУ')
            : 'ЧЕКА';
        }
        if (val) val.textContent = String(pairScores[idx]);
        if (sub) sub.textContent = `парова • ${turnCounts[idx]} потеза`;
      });

      const prog = container.querySelector('#duel-sb-progress');
      if (prog) prog.innerHTML = `Отворено парова: <strong>${matchedCount} / ${cfg.pairs}</strong>`;

      if (announce) {
        announceTurn(`На потезу је ${activeName}`);
      }
    }

    function getCardEl(idx) {
      return container.querySelector(`.memory-card-btn[data-duel-card="${idx}"]`);
    }

    function showMemoryDuelWinner() {
      const winnerIdx = pairScores[0] > pairScores[1] ? 0 : pairScores[1] > pairScores[0] ? 1 : -1;
      renderWinnerScreen({
        modeTitle: `Дуел: Меморија (${cfg.desc})`,
        winnerIdx,
        p1Label: p1,
        p2Label: p2,
        p1ScoreText: `${pairScores[0]} парова`,
        p2ScoreText: `${pairScores[1]} парова`,
        summaryText: winnerIdx === -1
          ? `Оба такмичара су пронашла исти број парова (${pairScores[0]} : ${pairScores[1]})!`
          : `${winnerIdx === 0 ? p1 : p2} односи победу са ${Math.max(pairScores[0], pairScores[1])} према ${Math.min(pairScores[0], pairScores[1])} парова!`
      });
    }

    function switchPlayerOnMiss() {
      bonusTurn = false;
      activePlayer = activePlayer === 0 ? 1 : 0;
      boardLocked = false;
      syncMemoryScoreboard(true);
    }

    container.querySelectorAll('.memory-card-btn[data-duel-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (destroyed || boardLocked) return;
        const idx = Number(btn.dataset.duelCard);
        const card = cards[idx];
        if (!card || card.flipped || card.matched) return;

        card.flipped = true;
        btn.classList.add('is-flipped');
        btn.setAttribute('aria-pressed', 'true');
        soundEngine.click();

        flippedIndices.push(idx);
        if (flippedIndices.length < 2) return;

        boardLocked = true;
        turnCounts[activePlayer] += 1;
        const [a, b] = flippedIndices;
        const cardA = cards[a];
        const cardB = cards[b];
        const elA = getCardEl(a);
        const elB = getCardEl(b);
        flippedIndices = [];

        if (cardA.key === cardB.key) {
          const activeName = activePlayer === 0 ? p1 : p2;
          cardA.matched = true;
          cardB.matched = true;
          cardA.owner = activePlayer;
          cardB.owner = activePlayer;
          pairScores[activePlayer] += 1;
          matchedCount += 1;

          const isLastPair = matchedCount >= cfg.pairs;
          bonusTurn = !isLastPair;

          soundEngine.bonus();
          spawnFloatingScore(`+1 пар (${activeName})`, btn, 'bonus');
          const ownerCls = activePlayer === 0 ? 'duel-owned-p0' : 'duel-owned-p1';
          if (elA) { elA.classList.add('is-matched', ownerCls); elA.disabled = true; }
          if (elB) { elB.classList.add('is-matched', ownerCls); elB.disabled = true; }

          syncMemoryScoreboard(false);

          if (!isLastPair) {
            showToast(`🔥 Браво! ${activeName} је погодио/ла пар и игра ПОНОВО!`, {
              type: 'success',
              icon: '🔥',
              duration: 2400
            });
          }

          showMatchedCardPopup(cardA, {
            badgeText: isLastPair ? '🏆 Последњи пар!' : `🔥 ${activeName} игра поново!`,
            badgeStyle: isLastPair ? 'bonus' : (activePlayer === 0 ? 'p0' : 'p1'),
            spokenText: isLastPair ? cardA.label : `${cardA.label}! ${activeName} игра поново!`,
            duration: 1750,
            onClose: () => {
              if (destroyed) return;
              if (isLastPair) {
                showMemoryDuelWinner();
              } else {
                // Исти такмичар остаје на потезу!
                boardLocked = false;
              }
            }
          });
        } else {
          bonusTurn = false;
          syncMemoryScoreboard(false);
          scheduleTimer(() => {
            soundEngine.wrong();
            if (elA) elA.classList.add('is-mismatch');
            if (elB) elB.classList.add('is-mismatch');
          }, 180);

          scheduleTimer(() => {
            cardA.flipped = false;
            cardB.flipped = false;
            if (elA) { elA.classList.remove('is-flipped', 'is-mismatch'); elA.setAttribute('aria-pressed', 'false'); }
            if (elB) { elB.classList.remove('is-flipped', 'is-mismatch'); elB.setAttribute('aria-pressed', 'false'); }
            switchPlayerOnMiss();
          }, 860);
        }
      });
    });

    // Почетна прозивка за првог такмичара
    scheduleTimer(() => {
      announceTurn(`Дуел у меморији почиње! На потезу је ${p1}`);
    }, 250);
  }

  // =========================================================================
  // 3. ДУЕЛ: ЛАВИРИНТИ (2 различита лавиринта + штоперица, бржи побеђује)
  // =========================================================================
  function startMazeDuel() {
    clearRuntime();
    const [p1, p2] = getDisplayNames();
    const lvlMeta = MAZE_LEVELS.find((l) => l.level === selectedMazeLevel) || MAZE_LEVELS[0];
    const levelPool = MAZE_STORIES.filter((m) => m.level === selectedMazeLevel);
    const chosenPair = shuffleArray(levelPool).slice(0, 2);
    const timesMs = [null, null];

    function renderMazeReady(playerIdx) {
      clearRuntime();
      const playerName = playerIdx === 0 ? p1 : p2;
      const maze = chosenPair[playerIdx];

      container.innerHTML = `
        <section class="game-view game-view-enter">
          <div class="game-header-bar">
            <div class="game-header-top">
              <div class="game-title-group">
                <div class="game-title-icon" style="background:var(--berry-soft);box-shadow:0 4px 0 #F2B5D3;" aria-hidden="true">${renderKidsIcon('ui_maze', 'title-svg-icon')}</div>
                <div>
                  <h1>Дуел: Лавиринти — ${lvlMeta.title} (${lvlMeta.desc})</h1>
                  <p class="game-subtitle">Сваки такмичар добија различит лавиринт — краће време побеђује!</p>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-left:auto;">
                <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-change-setup" style="padding:9px 14px;font-size:14px;">⚔️ Подешавања</button>
                <button type="button" class="btn-game-menu" id="btn-duel-back-menu" style="margin-left:0;">← Врати се на мени</button>
              </div>
            </div>
          </div>

          <div class="duel-play-layout">
            <div class="duel-main-board">
              <div class="duel-ready-card ${playerIdx === 0 ? 'duel-ready-p0' : 'duel-ready-p1'}">
                <div class="duel-ready-badge">📢 ПРОЗИВКА ТАКМИЧАРА</div>
                <h2 class="duel-ready-name">На реду је: ${escapeHtml(playerName)}!</h2>
                <div class="duel-ready-maze-preview">
                  <span>${maze.startIcon}</span>
                  <span>➜</span>
                  <span>${maze.endIcon}</span>
                </div>
                <p class="duel-ready-story"><strong>${escapeHtml(maze.title)}:</strong> ${escapeHtml(maze.story)}</p>
                ${playerIdx === 1 && timesMs[0] !== null ? `
                  <div class="duel-target-pill">⏱️ Циљ: реши брже од <strong>${formatSeconds(timesMs[0])}</strong> (${escapeHtml(p1)})!</div>
                ` : ''}
                <button type="button" class="btn-3d btn-3d-mint duel-start-btn" id="btn-duel-maze-go">
                  ▶️ Крени (покрени штоперицу)
                </button>
              </div>
            </div>

            ${renderMazeSidebarHtml(playerIdx, null)}
          </div>
        </section>
      `;

      const backBtn = container.querySelector('#btn-duel-back-menu');
      if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);
      container.querySelector('#btn-duel-change-setup').addEventListener('click', () => {
        soundEngine.click();
        renderSetup();
      });

      container.querySelector('#btn-duel-maze-go').addEventListener('click', () => {
        soundEngine.click();
        runMazeTurn(playerIdx);
      });

      scheduleTimer(() => {
        announceTurn(`На реду је ${playerName}. Када си спреман, притисни крени!`);
      }, 220);
    }

    function renderMazeSidebarHtml(activeIdx, liveMs) {
      const t0 = timesMs[0] !== null ? formatSeconds(timesMs[0]) : (activeIdx === 0 && liveMs !== null ? formatSeconds(liveMs) : '—');
      const t1 = timesMs[1] !== null ? formatSeconds(timesMs[1]) : (activeIdx === 1 && liveMs !== null ? formatSeconds(liveMs) : '—');
      return `
        <aside class="duel-sidebar-score" aria-label="Времена такмичара">
          <h2 class="duel-sidebar-title">⏱️ ВРЕМЕ</h2>
          <div class="duel-score-card duel-score-p0 ${activeIdx === 0 ? 'active-turn' : ''}" id="duel-mz-sb-0">
            <div class="duel-sb-head">
              <span class="duel-sb-name">🔵 ${escapeHtml(p1)}</span>
              <span class="duel-sb-turn-tag">${timesMs[0] !== null ? 'ЗАВРШЕНО' : activeIdx === 0 ? 'ИГРА' : 'ЧЕКА'}</span>
            </div>
            <div class="duel-sb-big duel-sb-time" id="duel-mz-time-0">${t0}</div>
            <div class="duel-sb-sub">${escapeHtml(chosenPair[0].title)}</div>
          </div>

          <div class="duel-score-card duel-score-p1 ${activeIdx === 1 ? 'active-turn' : ''}" id="duel-mz-sb-1">
            <div class="duel-sb-head">
              <span class="duel-sb-name">🔴 ${escapeHtml(p2)}</span>
              <span class="duel-sb-turn-tag">${timesMs[1] !== null ? 'ЗАВРШЕНО' : activeIdx === 1 ? 'ИГРА' : 'ЧЕКА'}</span>
            </div>
            <div class="duel-sb-big duel-sb-time" id="duel-mz-time-1">${t1}</div>
            <div class="duel-sb-sub">${escapeHtml(chosenPair[1].title)}</div>
          </div>

          <div class="duel-sb-footer">🏆 Побеђује краће време!</div>
        </aside>
      `;
    }

    function runMazeTurn(playerIdx) {
      clearRuntime();
      const playerName = playerIdx === 0 ? p1 : p2;
      const maze = chosenPair[playerIdx];
      const randomSeed = ((Math.floor(Math.random() * 2147483000) + 1) ^ (Date.now() & 0x7fffffff)) >>> 0 || maze.seed;
      const walls = buildMazeGrid(maze.cols, maze.rows, randomSeed, maze.extraOpenings);
      let player = { x: 0, y: 0 };
      let trail = [{ x: 0, y: 0 }];
      let solvedNow = false;
      let dragging = false;
      let cellSize = 40;
      let padX = 22;
      let padY = 16;
      const startTime = performance.now();

      container.innerHTML = `
        <section class="game-view">
          <div class="game-header-bar">
            <div class="game-header-top">
              <div class="game-title-group">
                <div class="game-title-icon" style="background:var(--berry-soft);box-shadow:0 4px 0 #F2B5D3;" aria-hidden="true">${renderKidsIcon('ui_maze', 'title-svg-icon')}</div>
                <div>
                  <h1>Дуел: Лавиринт — ${escapeHtml(playerName)}</h1>
                  <p class="game-subtitle">${escapeHtml(maze.story)}</p>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-left:auto;">
                <div class="duel-live-clock" id="duel-live-clock">⏱️ 0.0 сек</div>
                <button type="button" class="btn-game-menu" id="btn-duel-back-menu" style="margin-left:0;">← Врати се на мени</button>
              </div>
            </div>
          </div>

          <div class="duel-play-layout">
            <div class="duel-main-board">
              <div id="duel-maze-done-slot" style="width:100%;display:flex;justify-content:center;"></div>
              <div class="maze-play-layout">
                <div class="maze-board-wrap">
                  <canvas id="duel-maze-canvas" class="maze-canvas" aria-label="Лавиринт ${escapeHtml(maze.title)}"></canvas>
                </div>

                <div class="maze-dpad-panel" aria-label="Стрелице за кретање">
                  <div class="maze-dpad-title">КРЕТАЊЕ</div>
                  <p class="maze-controls-guide">
                    Крећи се кликом на <strong>стрелице испод</strong>, помоћу <strong>стрелица на тастатури</strong>, или <strong>кликом / превлачењем</strong> по лавиринту (до 2 корака по клику).
                  </p>
                  <div class="maze-dpad-grid">
                    <div></div>
                    <button type="button" class="dpad-btn" data-dir="up" aria-label="Горе">${renderKidsIcon('arrow_up', 'dpad-arrow-svg')}</button>
                    <div></div>
                    <button type="button" class="dpad-btn" data-dir="left" aria-label="Лево">${renderKidsIcon('arrow_left', 'dpad-arrow-svg')}</button>
                    <button type="button" class="dpad-btn dpad-center" id="btn-duel-maze-reset" aria-label="Почетак" title="Врати на улаз">${renderKidsIcon('ui_reset', 'dpad-arrow-svg')}</button>
                    <button type="button" class="dpad-btn" data-dir="right" aria-label="Десно">${renderKidsIcon('arrow_right', 'dpad-arrow-svg')}</button>
                    <div></div>
                    <button type="button" class="dpad-btn" data-dir="down" aria-label="Доле">${renderKidsIcon('arrow_down', 'dpad-arrow-svg')}</button>
                    <div></div>
                  </div>
                </div>
              </div>
            </div>

            ${renderMazeSidebarHtml(playerIdx, 0)}
          </div>
        </section>
      `;

      const backBtn = container.querySelector('#btn-duel-back-menu');
      if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

      const canvasEl = container.querySelector('#duel-maze-canvas');
      const ctx = canvasEl.getContext('2d');
      const clockEl = container.querySelector('#duel-live-clock');
      const sideTimeEl = container.querySelector(`#duel-mz-time-${playerIdx}`);

      scheduleInterval(() => {
        if (solvedNow) return;
        const elapsed = performance.now() - startTime;
        const txt = formatSeconds(elapsed);
        if (clockEl) clockEl.textContent = `⏱️ ${txt}`;
        if (sideTimeEl) sideTimeEl.textContent = txt;
      }, 80);

      function canMoveDir(x, y, dx, dy) {
        const w = walls[y]?.[x];
        if (w === undefined) return false;
        if (dx === 0 && dy === -1) return (w & WALL_TOP) === 0;
        if (dx === 1 && dy === 0) return (w & WALL_RIGHT) === 0;
        if (dx === 0 && dy === 1) return (w & WALL_BOTTOM) === 0;
        if (dx === -1 && dy === 0) return (w & WALL_LEFT) === 0;
        return false;
      }

      function layoutCanvas() {
        const maxBoardW = Math.min(window.innerWidth - 56, 520);
        const rawCell = Math.floor((maxBoardW - 44) / maze.cols);
        cellSize = Math.max(22, Math.min(48, rawCell));
        padX = Math.max(16, Math.round(cellSize * 0.55));
        padY = Math.max(14, Math.round(cellSize * 0.45));

        const cssW = maze.cols * cellSize + padX * 2;
        const cssH = maze.rows * cellSize + padY * 2;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvasEl.style.width = `${cssW}px`;
        canvasEl.style.height = `${cssH}px`;
        canvasEl.width = Math.round(cssW * dpr);
        canvasEl.height = Math.round(cssH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawMaze();
      }

      function drawMaze() {
        const cssW = maze.cols * cellSize + padX * 2;
        const cssH = maze.rows * cellSize + padY * 2;
        ctx.clearRect(0, 0, cssW, cssH);

        ctx.fillStyle = maze.theme.bg;
        ctx.beginPath();
        ctx.roundRect(4, 4, cssW - 8, cssH - 8, 18);
        ctx.fill();

        const cx = (col) => padX + col * cellSize + cellSize / 2;
        const cy = (row) => padY + row * cellSize + cellSize / 2;

        // Улаз и излаз
        ctx.fillStyle = 'rgba(36, 196, 142, 0.2)';
        ctx.beginPath();
        ctx.roundRect(padX + 3, padY + 3, cellSize - 6, cellSize - 6, 8);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 185, 48, 0.28)';
        ctx.beginPath();
        ctx.roundRect(
          padX + (maze.cols - 1) * cellSize + 3,
          padY + (maze.rows - 1) * cellSize + 3,
          cellSize - 6,
          cellSize - 6,
          8
        );
        ctx.fill();

        // Траг кретања
        if (trail.length > 1) {
          ctx.save();
          ctx.strokeStyle = playerIdx === 0 ? '#3B9EFF' : '#FF6B57';
          ctx.lineWidth = Math.max(5, cellSize * 0.22);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          trail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(cx(pt.x), cy(pt.y));
            else ctx.lineTo(cx(pt.x), cy(pt.y));
          });
          ctx.stroke();
          ctx.restore();
        }

        // Зидови
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(3.5, Math.round(cellSize * 0.12));
        ctx.strokeStyle = maze.theme.wall;
        ctx.beginPath();
        for (let r = 0; r < maze.rows; r++) {
          for (let c = 0; c < maze.cols; c++) {
            const x0 = padX + c * cellSize;
            const y0 = padY + r * cellSize;
            const x1 = x0 + cellSize;
            const y1 = y0 + cellSize;
            const w = walls[r][c];
            if (w & WALL_TOP) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); }
            if (w & WALL_RIGHT && !(r === maze.rows - 1 && c === maze.cols - 1)) {
              ctx.moveTo(x1, y0); ctx.lineTo(x1, y1);
            }
            if (w & WALL_BOTTOM) { ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); }
            if (w & WALL_LEFT && !(r === 0 && c === 0)) {
              ctx.moveTo(x0, y0); ctx.lineTo(x0, y1);
            }
          }
        }
        ctx.stroke();
        ctx.restore();

        // Циљ и играч (чисте векторске SVG иконице)
        const drawCellIcon = (emoji, xPos, yPos, size) => {
          const img = getKidsIconCanvasImage(emoji, () => {
            if (!destroyed) drawMaze();
          });
          if (img) {
            ctx.drawImage(img, xPos - size / 2, yPos - size / 2, size, size);
          } else {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = `${Math.round(size * 0.82)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
            ctx.fillText(emoji, xPos, yPos + 1);
          }
        };

        drawCellIcon(maze.endIcon, cx(maze.cols - 1), cy(maze.rows - 1), Math.max(18, Math.round(cellSize * 0.72)));

        const px = cx(player.x);
        const py = cy(player.y);
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(24, 34, 56, 0.22)';
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(px, py, cellSize * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        drawCellIcon(maze.startIcon, px, py, Math.max(16, Math.round(cellSize * 0.66)));
      }

      function stepTo(nx, ny, quiet = false) {
        if (solvedNow || destroyed) return false;
        if (nx < 0 || nx >= maze.cols || ny < 0 || ny >= maze.rows) return false;
        const dx = nx - player.x;
        const dy = ny - player.y;
        if (Math.abs(dx) + Math.abs(dy) !== 1) return false;
        if (!canMoveDir(player.x, player.y, dx, dy)) return false;

        player = { x: nx, y: ny };
        const prevIdx = trail.length >= 2 ? trail.length - 2 : -1;
        if (prevIdx >= 0 && trail[prevIdx].x === nx && trail[prevIdx].y === ny) {
          trail.pop();
        } else {
          trail.push({ x: nx, y: ny });
        }
        if (!quiet) soundEngine.click();
        drawMaze();

        if (player.x === maze.cols - 1 && player.y === maze.rows - 1) {
          solvedNow = true;
          const finalMs = performance.now() - startTime;
          timesMs[playerIdx] = finalMs;
          const txt = formatSeconds(finalMs);
          if (clockEl) clockEl.textContent = `🏁 ${txt}`;
          if (sideTimeEl) sideTimeEl.textContent = txt;

          soundEngine.win();
          confetti3d.celebrationRain();

          const doneSlot = container.querySelector('#duel-maze-done-slot');
          if (doneSlot) {
            doneSlot.innerHTML = `
              <div class="maze-win-banner">
                <span>🏁 <strong>${escapeHtml(playerName)}</strong> завршава лавиринт за <strong>${txt}</strong>!</span>
                <button type="button" class="btn-3d btn-3d-mint" id="btn-duel-maze-continue" style="padding:8px 16px;font-size:15px;">
                  ${playerIdx === 0 ? `Следећи: ${escapeHtml(p2)} →` : '🏆 Погледај победника'}
                </button>
              </div>
            `;
            doneSlot.querySelector('#btn-duel-maze-continue').addEventListener('click', () => {
              soundEngine.click();
              if (playerIdx === 0) {
                renderMazeReady(1);
              } else {
                const diff = Math.abs(timesMs[0] - timesMs[1]);
                const winnerIdx = Math.abs(timesMs[0] - timesMs[1]) < 50 ? -1 : (timesMs[0] < timesMs[1] ? 0 : 1);
                renderWinnerScreen({
                  modeTitle: `Дуел: Лавиринти — ${lvlMeta.title} (${lvlMeta.desc})`,
                  winnerIdx,
                  p1Label: p1,
                  p2Label: p2,
                  p1ScoreText: formatSeconds(timesMs[0]),
                  p2ScoreText: formatSeconds(timesMs[1]),
                  summaryText: winnerIdx === -1
                    ? `Невероватно — готово исто време (${formatSeconds(timesMs[0])})!`
                    : `${winnerIdx === 0 ? p1 : p2} пролази лавиринт брже за ${formatSeconds(diff)}!`
                });
              }
            });
          }
        }
        return true;
      }

      function moveDelta(dx, dy) {
        if (!stepTo(player.x + dx, player.y + dy) && !solvedNow) {
          soundEngine.wrong();
        }
      }

      function pointerToCell(clientX, clientY) {
        const rect = canvasEl.getBoundingClientRect();
        const col = Math.floor((clientX - rect.left - padX) / cellSize);
        const row = Math.floor((clientY - rect.top - padY) / cellSize);
        if (col < 0 || col >= maze.cols || row < 0 || row >= maze.rows) return null;
        return { x: col, y: row };
      }

      function moveToward(cell, isDrag) {
        if (!cell || solvedNow) return;
        if (cell.x === player.x && cell.y === player.y) return;
        const maxSteps = 2;
        const dx = cell.x - player.x;
        const dy = cell.y - player.y;
        const stepX = Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) : 0;
        const stepY = Math.abs(dy) > Math.abs(dx) ? Math.sign(dy) : 0;

        for (let s = 0; s < maxSteps; s++) {
          if (cell.x === player.x && cell.y === player.y) break;
          let moved = false;
          if (stepX !== 0) moved = stepTo(player.x + stepX, player.y, isDrag && s > 0);
          else if (stepY !== 0) moved = stepTo(player.x, player.y + stepY, isDrag && s > 0);
          if (!moved) break;
          if (solvedNow) break;
        }
      }

      canvasEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dragging = true;
        if (canvasEl.setPointerCapture) {
          try { canvasEl.setPointerCapture(e.pointerId); } catch {}
        }
        moveToward(pointerToCell(e.clientX, e.clientY), false);
      });
      canvasEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        e.preventDefault();
        moveToward(pointerToCell(e.clientX, e.clientY), true);
      });
      const stopDrag = () => { dragging = false; };
      canvasEl.addEventListener('pointerup', stopDrag);
      canvasEl.addEventListener('pointercancel', stopDrag);

      container.querySelectorAll('.dpad-btn[data-dir]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const d = btn.dataset.dir;
          if (d === 'up') moveDelta(0, -1);
          if (d === 'down') moveDelta(0, 1);
          if (d === 'left') moveDelta(-1, 0);
          if (d === 'right') moveDelta(1, 0);
        });
      });

      container.querySelector('#btn-duel-maze-reset').addEventListener('click', () => {
        if (solvedNow) return;
        soundEngine.click();
        player = { x: 0, y: 0 };
        trail = [{ x: 0, y: 0 }];
        drawMaze();
      });

      activeKeyHandler = (e) => {
        if (destroyed || solvedNow) return;
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); moveDelta(0, -1); }
        else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); moveDelta(0, 1); }
        else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); moveDelta(-1, 0); }
        else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); moveDelta(1, 0); }
      };
      window.addEventListener('keydown', activeKeyHandler);

      activeResizeHandler = () => { if (!destroyed) layoutCanvas(); };
      window.addEventListener('resize', activeResizeHandler);

      layoutCanvas();
    }

    renderMazeReady(0);
  }

  // =========================================================================
  // 4. ДУЕЛ: ПИТАЊА (по 5 питања, 1 покушај по питању, више тачних побеђује!)
  // =========================================================================
  function startQuestionsDuel() {
    clearRuntime();
    const [p1, p2] = getDisplayNames();
    const deck = buildDuelQuestionDeck(selectedQuizTopic);
    const totalTurns = deck.length; // 10 (по 5 сваком играчу)
    const roundsTotal = Math.max(1, Math.floor(totalTurns / 2));
    const correctScores = [0, 0];
    const history = [[], []]; // низ true (тачно) / false (нетачно) по питању за сваког играча

    const topicTitles = {
      math: 'Математички квиз',
      mislisa: 'Мислиша',
      funquiz: 'Забавни квиз',
      words: 'Састави реч',
      sentences: 'Састави реченицу'
    };
    const topicTitle = topicTitles[selectedQuizTopic] || 'Питања';

    let turnIndex = 0;

    function renderDot(val) {
      if (val === true) return '<span class="duel-att-dot duel-dot-ok">✓</span>';
      if (val === false) return '<span class="duel-att-dot duel-dot-bad">✕</span>';
      return '<span class="duel-att-dot">•</span>';
    }

    function renderQuestionTurn() {
      clearRuntime();
      if (turnIndex >= totalTurns) {
        const winnerIdx = correctScores[0] > correctScores[1]
          ? 0
          : correctScores[1] > correctScores[0]
            ? 1
            : -1;
        renderWinnerScreen({
          modeTitle: `Дуел: ${topicTitle}`,
          winnerIdx,
          p1Label: p1,
          p2Label: p2,
          p1ScoreText: `${correctScores[0]} / ${roundsTotal} тачних`,
          p2ScoreText: `${correctScores[1]} / ${roundsTotal} тачних`,
          summaryText: winnerIdx === -1
            ? `Нерешено! Оба такмичара имају по ${correctScores[0]} тачних одговора од ${roundsTotal}!`
            : `${winnerIdx === 0 ? p1 : p2} побеђује са ${Math.max(correctScores[0], correctScores[1])} према ${Math.min(correctScores[0], correctScores[1])} тачних одговора!`,
          extraHtml: `
            <div class="duel-rounds-table">
              <div class="duel-rt-row duel-rt-head">
                <span>Рунда</span>
                <span>🔵 ${escapeHtml(p1)}</span>
                <span>🔴 ${escapeHtml(p2)}</span>
              </div>
              ${Array.from({ length: roundsTotal }, (_, r) => `
                <div class="duel-rt-row">
                  <span>Питање ${r + 1}</span>
                  <span>${history[0][r] === true ? '✅ Тачно' : history[0][r] === false ? '❌ Нетачно' : '—'}</span>
                  <span>${history[1][r] === true ? '✅ Тачно' : history[1][r] === false ? '❌ Нетачно' : '—'}</span>
                </div>
              `).join('')}
              <div class="duel-rt-row duel-rt-total">
                <span>УКУПНО</span>
                <span>${correctScores[0]} / ${roundsTotal}</span>
                <span>${correctScores[1]} / ${roundsTotal}</span>
              </div>
            </div>
          `
        });
        return;
      }

      const activePlayer = turnIndex % 2;
      const activeName = activePlayer === 0 ? p1 : p2;
      const activeDot = activePlayer === 0 ? '🔵' : '🔴';
      const nextName = activePlayer === 0 ? p2 : p1;
      const qNumForPlayer = Math.floor(turnIndex / 2) + 1;
      const q = deck[turnIndex];
      let answered = false;
      let advanced = false;

      const isFunQuiz = q.source === 'funquiz';
      const isWords = q.source === 'words';
      const isSentences = q.source === 'sentences';
      const isBuilder = isWords || isSentences;
      const isMislisa = q.source === 'mislisa';
      let showMisImg = false;

      function advanceNow() {
        if (advanced || destroyed) return;
        advanced = true;
        turnIndex += 1;
        renderQuestionTurn();
      }

      function finishSingleAttempt(isCorrect, correctAnswerText, anchorEl) {
        if (answered || destroyed) return;
        answered = true;
        history[activePlayer].push(Boolean(isCorrect));
        if (isCorrect) {
          correctScores[activePlayer] += 1;
          soundEngine.correct();
          if (anchorEl) spawnFloatingScore('+1 тачан ★', anchorEl, 'bonus');
        } else {
          soundEngine.wrong();
          if (anchorEl) spawnFloatingScore('Нетачно ✕', anchorEl, 'bad');
        }

        // Ажурирај бочни семафор одмах
        const totalEl = container.querySelector(`#duel-q-total-${activePlayer}`);
        if (totalEl) totalEl.textContent = String(correctScores[activePlayer]);
        const subEl = container.querySelector(`#duel-q-sub-${activePlayer}`);
        if (subEl) subEl.textContent = `тачних • одговорено ${history[activePlayer].length} / ${roundsTotal}`;
        const histEl = container.querySelector(`#duel-q-hist-${activePlayer}`);
        if (histEl) {
          histEl.innerHTML = Array.from({ length: roundsTotal }, (_, i) => renderDot(history[activePlayer][i])).join('');
        }

        const isLast = turnIndex + 1 >= totalTurns;
        const autoDelayMs = isCorrect ? 1750 : 2700;
        const fb = container.querySelector('#duel-q-feedback');
        if (fb) {
          fb.innerHTML = `
            <div class="fq-fact-card ${isCorrect ? 'duel-fb-ok' : 'duel-fb-wrong'}" style="margin-top:16px;">
              <div class="fq-fact-header">
                <span class="fq-fact-title">
                  ${isCorrect
                    ? `✅ Браво, ${escapeHtml(activeName)}! Тачан одговор!`
                    : `❌ Нетачно! Тачан одговор је: <strong>${escapeHtml(correctAnswerText)}</strong>`
                  }
                </span>
              </div>
              ${q.explanation ? `<p class="fq-fact-text">${escapeHtml(q.explanation)}</p>` : ''}
              <div class="fq-fact-actions" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <span class="duel-auto-next-note">
                  ${isLast ? '🏆 Прелазимо на резултате...' : `⏳ Прелазимо на: ${escapeHtml(nextName)}...`}
                </span>
                <button type="button" class="btn-3d btn-3d-mint" id="btn-duel-q-next" style="padding:8px 16px;font-size:14px;">
                  ${isLast ? '🏆 Погледај победника' : `Одмах даље: ${escapeHtml(nextName)} →`}
                </button>
              </div>
            </div>
          `;
          fb.querySelector('#btn-duel-q-next').addEventListener('click', () => {
            soundEngine.click();
            advanceNow();
          });
        }

        scheduleTimer(advanceNow, autoDelayMs);
      }

      container.innerHTML = `
        <section class="game-view">
          <div class="game-header-bar">
            <div class="game-header-top">
              <div class="game-title-group">
                <div class="game-title-icon" style="background:var(--sun-soft);box-shadow:0 4px 0 #F2CA74;" aria-hidden="true">${isWords ? '🔤' : isSentences ? '📝' : '❓'}</div>
                <div>
                  <h1>Дуел: ${escapeHtml(topicTitle)}</h1>
                  <p class="game-subtitle">Сваки такмичар има право само на 1 одговор по питању — више тачних одговора побеђује!</p>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-left:auto;">
                <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-change-setup" style="padding:9px 14px;font-size:14px;">⚔️ Подешавања</button>
                <button type="button" class="btn-game-menu" id="btn-duel-back-menu" style="margin-left:0;">← Врати се на мени</button>
              </div>
            </div>
          </div>

          <div class="duel-callout-banner ${activePlayer === 0 ? 'duel-turn-p0' : 'duel-turn-p1'}" role="status" aria-live="polite">
            <span class="duel-callout-icon">📢</span>
            <span class="duel-callout-text">
              На реду је: <strong>${escapeHtml(activeName)}</strong> • Питање <strong>${qNumForPlayer} од ${roundsTotal}</strong> (1 покушај)
            </span>
          </div>

          <div class="duel-play-layout">
            <div class="duel-main-board">
              <div class="duel-question-card">
                <div class="fq-question-meta">
                  <span class="fq-cat-chip">${escapeHtml(q.badge)}</span>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn-audio-3d" id="btn-duel-read-q">
                      ${isWords ? '🔊 Послушај реч' : isSentences ? '🔊 Послушај реченицу' : '🔊 Прочитај питање'}
                    </button>
                    ${(isMislisa && q.mediaItem) ? `
                      <button type="button" class="btn-mislisa-visual mislisa-action-btn" id="btn-duel-mis-img" style="padding:8px 14px;font-size:13.5px;">
                        🖼️ Прикажи слику
                      </button>
                    ` : ''}
                  </div>
                </div>

                <h2 class="fq-question-text" style="margin-bottom:16px;">${escapeHtml(q.question)}</h2>

                ${(isMislisa && q.mediaItem) ? `<div id="duel-mis-img-slot"></div>` : ''}

                ${isWords ? `
                  <div class="duel-builder-media">
                    <div class="picture-card-3d" style="width:150px;height:150px;margin:0 auto;">
                      ${renderEnhancedMediaHtml(q.wordItem)}
                    </div>
                  </div>
                  <div class="slots-tray duel-builder-slots" id="duel-builder-slots" aria-label="Места за слова">
                    ${q.targetTokens.map((_, idx) => `
                      <button type="button" class="letter-slot duel-slot-btn" data-slot-idx="${idx}" aria-label="Слово ${idx + 1}"></button>
                    `).join('')}
                  </div>
                  <div class="cubes-rack duel-builder-tray" id="duel-builder-tray" aria-label="Понуђена слова">
                    ${q.tiles.map((tile) => `
                      <button type="button" class="cube-3d cube-color-${tile.colorIdx} duel-tile-btn" data-tile-id="${tile.id}">
                        ${escapeHtml(tile.text)}
                      </button>
                    `).join('')}
                  </div>
                  <div class="duel-builder-actions">
                    <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-clear" style="padding:10px 16px;font-size:14px;">↺ Обриши</button>
                    <button type="button" class="btn-3d btn-3d-mint" id="btn-duel-submit" disabled style="padding:10px 22px;font-size:16px;">✅ Провери одговор</button>
                  </div>
                ` : isSentences ? `
                  <div class="duel-builder-media duel-sentence-media">
                    <div class="picture-card-3d picture-card-wide picture-card-scene" style="margin:0 auto;">
                      ${renderSentenceSceneHtml(q.sentenceItem, renderEnhancedMediaHtml)}
                    </div>
                  </div>
                  <div class="sentence-slots-tray duel-builder-slots" id="duel-builder-slots" aria-label="Места за речи у реченици">
                    ${q.targetTokens.map((_, idx) => `
                      <button type="button" class="sentence-slot duel-slot-btn" data-slot-idx="${idx}" aria-label="Реч ${idx + 1}">${idx + 1}.</button>
                    `).join('')}
                  </div>
                  <div class="sentence-tiles-rack duel-builder-tray" id="duel-builder-tray" aria-label="Понуђене речи">
                    ${q.tiles.map((tile) => `
                      <button type="button" class="word-tile-3d cube-color-${tile.colorIdx} duel-tile-btn" data-tile-id="${tile.id}">
                        ${escapeHtml(tile.text)}
                      </button>
                    `).join('')}
                  </div>
                  <div class="duel-builder-actions">
                    <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-clear" style="padding:10px 16px;font-size:14px;">↺ Обриши</button>
                    <button type="button" class="btn-3d btn-3d-mint" id="btn-duel-submit" disabled style="padding:10px 22px;font-size:16px;">✅ Провери реченицу</button>
                  </div>
                ` : isFunQuiz ? `
                  <div class="fq-versus-arena" style="margin:0 auto;">
                    ${q.options.map((opt, idx) => `
                      <div class="fq-choice-wrap">
                        <button type="button" class="fq-choice-card fq-choice-side-${idx}" data-duel-opt="${idx}">
                          <span class="fq-result-badge"></span>
                          <span class="fq-choice-emoji-circle" aria-hidden="true">
                            ${renderKidsIcon(opt.icon, 'fq-choice-svg')}
                          </span>
                          <span class="fq-choice-label">${escapeHtml(opt.label)}</span>
                        </button>
                      </div>
                    `).join('<div class="fq-or-badge" aria-hidden="true">ИЛИ</div>')}
                  </div>
                ` : `
                  <div class="duel-options-grid ${q.options.length === 5 ? 'duel-opts-list' : ''}">
                    ${q.options.map((opt, idx) => `
                      <button type="button" class="duel-opt-btn" data-duel-opt="${idx}">
                        ${opt.letter ? `<span class="mislisa-opt-letter">${opt.letter}</span>` : ''}
                        <span>${escapeHtml(opt.label)}</span>
                      </button>
                    `).join('')}
                  </div>
                `}

                <div id="duel-q-feedback" class="duel-q-feedback"></div>
              </div>
            </div>

            <aside class="duel-sidebar-score" aria-label="Резултат дуела">
              <div class="duel-sb-next-turn ${activePlayer === 0 ? 'duel-turn-p0' : 'duel-turn-p1'}" id="duel-q-next-turn" role="status" aria-live="polite">
                <span class="duel-sb-next-label">🎯 СЛЕДЕЋИ ИГРА</span>
                <strong class="duel-sb-next-name">${activeDot} ${escapeHtml(activeName)}</strong>
              </div>

              <h2 class="duel-sidebar-title">🏆 РЕЗУЛТАТ</h2>

              <div class="duel-score-card duel-score-p0 ${activePlayer === 0 ? 'active-turn' : ''}">
                <div class="duel-sb-head">
                  <span class="duel-sb-name">🔵 ${escapeHtml(p1)}</span>
                  <span class="duel-sb-turn-tag">${activePlayer === 0 ? 'НА РЕДУ' : 'ЧЕКА'}</span>
                </div>
                <div class="duel-sb-big" id="duel-q-total-0">${correctScores[0]}</div>
                <div class="duel-sb-sub" id="duel-q-sub-0">тачних • одговорено ${history[0].length} / ${roundsTotal}</div>
                <div class="duel-attempt-pills" id="duel-q-hist-0">
                  ${Array.from({ length: roundsTotal }, (_, i) => renderDot(history[0][i])).join('')}
                </div>
              </div>

              <div class="duel-score-card duel-score-p1 ${activePlayer === 1 ? 'active-turn' : ''}">
                <div class="duel-sb-head">
                  <span class="duel-sb-name">🔴 ${escapeHtml(p2)}</span>
                  <span class="duel-sb-turn-tag">${activePlayer === 1 ? 'НА РЕДУ' : 'ЧЕКА'}</span>
                </div>
                <div class="duel-sb-big" id="duel-q-total-1">${correctScores[1]}</div>
                <div class="duel-sb-sub" id="duel-q-sub-1">тачних • одговорено ${history[1].length} / ${roundsTotal}</div>
                <div class="duel-attempt-pills" id="duel-q-hist-1">
                  ${Array.from({ length: roundsTotal }, (_, i) => renderDot(history[1][i])).join('')}
                </div>
              </div>

              <div class="duel-sb-footer">🎯 1 покушај по питању • Више тачних побеђује!</div>
            </aside>
          </div>
        </section>
      `;

      const backBtn = container.querySelector('#btn-duel-back-menu');
      if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);
      container.querySelector('#btn-duel-change-setup').addEventListener('click', () => {
        soundEngine.click();
        renderSetup();
      });

      const misImgBtn = container.querySelector('#btn-duel-mis-img');
      if (misImgBtn && q.mediaItem) {
        misImgBtn.addEventListener('click', () => {
          soundEngine.click();
          showMisImg = !showMisImg;
          misImgBtn.classList.toggle('active', showMisImg);
          misImgBtn.textContent = showMisImg ? '🙈 Сакриј слику' : '🖼️ Прикажи слику';
          const slot = container.querySelector('#duel-mis-img-slot');
          if (slot) {
            slot.innerHTML = showMisImg
              ? `<div class="mislisa-image-box mislisa-image-reveal"><div class="mislisa-image-canvas">${renderMediaHtml(q.mediaItem)}</div></div>`
              : '';
          }
        });
      }

      const readQBtn = container.querySelector('#btn-duel-read-q');
      if (readQBtn) {
        readQBtn.addEventListener('click', () => {
          if (readQBtn.classList.contains('is-speaking')) {
            speechEngine.stop();
            return;
          }
          const toRead = isBuilder ? q.spokenPrompt : q.question;
          speechEngine.speakText(toRead, {
            onStateChange: (active) => {
              readQBtn.classList.toggle('is-speaking', active);
              readQBtn.textContent = active
                ? '⏹️ Заустави'
                : isWords ? '🔊 Послушај реч' : isSentences ? '🔊 Послушај реченицу' : '🔊 Прочитај питање';
            }
          });
        });
      }

      if (isBuilder) {
        const placed = new Array(q.targetTokens.length).fill(null); // { id, text }
        const submitBtn = container.querySelector('#btn-duel-submit');
        const clearBtn = container.querySelector('#btn-duel-clear');

        const syncBuilderDom = () => {
          const usedIds = new Set(placed.filter(Boolean).map((p) => p.id));
          const nextEmpty = placed.findIndex((p) => p === null);
          container.querySelectorAll('.duel-slot-btn[data-slot-idx]').forEach((slotEl) => {
            const i = Number(slotEl.dataset.slotIdx);
            const item = placed[i];
            slotEl.textContent = item ? item.text : (isSentences ? `${i + 1}.` : '');
            slotEl.classList.toggle('filled', Boolean(item));
            slotEl.classList.toggle('next-target', !answered && i === nextEmpty);
            slotEl.disabled = answered || !item;
          });
          container.querySelectorAll('.duel-tile-btn[data-tile-id]').forEach((tileEl) => {
            const isUsed = usedIds.has(tileEl.dataset.tileId);
            tileEl.classList.toggle('used', isUsed);
            tileEl.disabled = answered || isUsed;
          });
          const allFilled = placed.every(Boolean);
          if (submitBtn) submitBtn.disabled = answered || !allFilled;
          if (clearBtn) clearBtn.disabled = answered || placed.every((x) => !x);
        };

        container.querySelectorAll('.duel-tile-btn[data-tile-id]').forEach((tileEl) => {
          tileEl.addEventListener('click', () => {
            if (answered || destroyed) return;
            const tile = q.tiles.find((t) => t.id === tileEl.dataset.tileId);
            if (!tile) return;
            const emptyIdx = placed.findIndex((p) => p === null);
            if (emptyIdx === -1) return;
            placed[emptyIdx] = { id: tile.id, text: tile.text };
            soundEngine.click();
            syncBuilderDom();
          });
        });

        container.querySelectorAll('.duel-slot-btn[data-slot-idx]').forEach((slotEl) => {
          slotEl.addEventListener('click', () => {
            if (answered || destroyed) return;
            const i = Number(slotEl.dataset.slotIdx);
            if (!placed[i]) return;
            placed[i] = null;
            soundEngine.click();
            syncBuilderDom();
          });
        });

        if (clearBtn) {
          clearBtn.addEventListener('click', () => {
            if (answered || destroyed) return;
            placed.fill(null);
            soundEngine.click();
            syncBuilderDom();
          });
        }

        if (submitBtn) {
          submitBtn.addEventListener('click', () => {
            if (answered || destroyed || !placed.every(Boolean)) return;
            const userTokens = placed.map((p) => p.text.toUpperCase());
            const expectedTokens = q.targetTokens.map((t) => t.toUpperCase());
            const isCorrect = userTokens.every((t, i) => t === expectedTokens[i]);

            container.querySelectorAll('.duel-slot-btn[data-slot-idx]').forEach((slotEl) => {
              const i = Number(slotEl.dataset.slotIdx);
              slotEl.disabled = true;
              if (isCorrect) {
                slotEl.classList.add('duel-slot-correct');
              } else {
                const slotOk = userTokens[i] === expectedTokens[i];
                slotEl.classList.add(slotOk ? 'duel-slot-correct' : 'duel-slot-wrong');
              }
            });
            container.querySelectorAll('.duel-tile-btn').forEach((b) => { b.disabled = true; });
            submitBtn.disabled = true;
            if (clearBtn) clearBtn.disabled = true;

            if (appState.data.settings.soundEnabled) {
              scheduleTimer(() => speechEngine.speakText(q.correctAnswer), 220);
            }
            finishSingleAttempt(isCorrect, q.correctAnswer, submitBtn);
          });
        }

        syncBuilderDom();
      } else {
        const correctOpt = q.options.find((o) => o.isCorrect);
        const correctLabel = correctOpt ? (correctOpt.letter ? `${correctOpt.letter}) ${correctOpt.label}` : correctOpt.label) : '';

        container.querySelectorAll('[data-duel-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered || destroyed) return;
            const idx = Number(btn.dataset.duelOpt);
            const opt = q.options[idx];
            if (!opt) return;

            container.querySelectorAll('[data-duel-opt]').forEach((b) => {
              const bIdx = Number(b.dataset.duelOpt);
              const bOpt = q.options[bIdx];
              b.disabled = true;
              if (isFunQuiz) {
                const badge = b.querySelector('.fq-result-badge');
                if (bOpt.isCorrect) {
                  b.classList.add('fq-card-correct');
                  if (badge) { badge.textContent = '✓ ТАЧНО!'; badge.classList.add('visible'); }
                } else if (bIdx === idx) {
                  b.classList.add('fq-card-wrong', 'fq-card-picked-wrong');
                  if (badge) { badge.textContent = '✕ НЕТАЧНО'; badge.classList.add('visible'); }
                } else {
                  b.classList.add('fq-card-wrong');
                }
              } else {
                if (bOpt.isCorrect) {
                  b.classList.add('correct-hit');
                } else if (bIdx === idx) {
                  b.classList.add('wrong-flash');
                }
              }
            });

            finishSingleAttempt(Boolean(opt.isCorrect), correctLabel, btn);
          });
        });
      }

      scheduleTimer(() => {
        announceTurn(`На реду је ${activeName}, питање број ${qNumForPlayer}`);
      }, 220);
    }

    renderQuestionTurn();
  }

  // =========================================================================
  // 5. СВЕЧАНИ ЕКРАН ПОБЕДНИКА
  // =========================================================================
  function renderWinnerScreen({ modeTitle, winnerIdx, p1Label, p2Label, p1ScoreText, p2ScoreText, summaryText, extraHtml = '' }) {
    clearRuntime();
    soundEngine.win();
    confetti3d.celebrationRain();

    const winnerName = winnerIdx === 0 ? p1Label : winnerIdx === 1 ? p2Label : null;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sun-soft);box-shadow:0 4px 0 #F2CA74;" aria-hidden="true">🏆</div>
              <div>
                <h1>${escapeHtml(modeTitle)}</h1>
                <p class="game-subtitle">Крај дуела — честитамо оба такмичара!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-duel-back-menu">← Врати се на мени</button>
          </div>
        </div>

        <div class="game-stage">
          <div class="duel-winner-card">
            <div class="duel-winner-trophy" aria-hidden="true">${winnerName ? '🏆' : '🤝'}</div>
            <h2 class="duel-winner-heading">
              ${winnerName ? `Победник је ${escapeHtml(winnerName)}!` : 'Нерешено! Оба такмичара су сјајна!'}
            </h2>
            <p class="duel-winner-summary">${escapeHtml(summaryText)}</p>

            <div class="duel-final-scores">
              <div class="duel-score-card duel-score-p0 ${winnerIdx === 0 ? 'duel-winner-glow' : ''}">
                <div class="duel-sb-head">
                  <span class="duel-sb-name">🔵 ${escapeHtml(p1Label)}</span>
                  ${winnerIdx === 0 ? '<span class="duel-sb-turn-tag">🏆 ПОБЕДНИК</span>' : ''}
                </div>
                <div class="duel-sb-big">${escapeHtml(p1ScoreText)}</div>
              </div>

              <div class="duel-score-card duel-score-p1 ${winnerIdx === 1 ? 'duel-winner-glow' : ''}">
                <div class="duel-sb-head">
                  <span class="duel-sb-name">🔴 ${escapeHtml(p2Label)}</span>
                  ${winnerIdx === 1 ? '<span class="duel-sb-turn-tag">🏆 ПОБЕДНИК</span>' : ''}
                </div>
                <div class="duel-sb-big">${escapeHtml(p2ScoreText)}</div>
              </div>
            </div>

            ${extraHtml}

            <div class="game-actions-row" style="margin-top:20px;">
              <button type="button" class="btn-3d btn-3d-mint" id="btn-duel-rematch">🔁 Реванш (иста игра)</button>
              <button type="button" class="btn-3d btn-3d-sun" id="btn-duel-new">⚔️ Нови дуел</button>
              <button type="button" class="btn-3d btn-3d-neutral" id="btn-duel-home-end">🏠 Главни мени</button>
            </div>
          </div>
        </div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-duel-back-menu');
    const homeEndBtn = container.querySelector('#btn-duel-home-end');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);
    if (homeEndBtn && onBackHome) homeEndBtn.addEventListener('click', onBackHome);

    container.querySelector('#btn-duel-rematch').addEventListener('click', () => {
      soundEngine.click();
      launchSelectedDuel();
    });
    container.querySelector('#btn-duel-new').addEventListener('click', () => {
      soundEngine.click();
      renderSetup();
    });

    scheduleTimer(() => {
      announceTurn(winnerName ? `Честитамо! Победник дуела је ${winnerName}!` : 'Сјајна борба! Резултат је нерешен!');
    }, 300);
  }

  renderSetup();

  return {
    refresh() {},
    destroy() {
      destroyed = true;
      clearRuntime();
    }
  };
}
