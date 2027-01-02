/**
 * Централно реактивно стање апликације (поени, звезде, нивои, садржај)
 */

import { createDefaultData } from '../data/defaultData.js?v=30';
import {
  loadStoredData,
  saveStoredData,
  generateId,
  normalizeUsername,
  hashPassword,
  loadUsersRegistry,
  saveUsersRegistry,
  loadActiveUser,
  saveActiveUser
} from './storage.js?v=30';
import { soundEngine } from '../audio/soundEngine.js?v=30';

export const UNLOCK_THRESHOLDS = {
  words: 8,
  sentences: 8,
  math: 10
};

class AppState {
  constructor() {
    this.currentUser = loadActiveUser();
    this.data = loadStoredData(this.currentUser?.username || null);
    this.listeners = new Set();
    soundEngine.setEnabled(this.data.settings.soundEnabled);
  }

  isLoggedIn() {
    return Boolean(this.currentUser);
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getRegisteredUserCount() {
    return Object.keys(loadUsersRegistry()).length;
  }

  async registerUser(rawUsername, password) {
    const displayName = String(rawUsername || '').trim();
    const norm = normalizeUsername(displayName);
    const pass = String(password || '');

    if (norm.length < 2) {
      return { ok: false, error: 'Корисничко име мора имати најмање 2 слова.' };
    }
    if (norm.length > 24) {
      return { ok: false, error: 'Корисничко име може имати највише 24 карактера.' };
    }
    if (pass.length < 3) {
      return { ok: false, error: 'Лозинка мора имати најмање 3 карактера.' };
    }

    const reg = loadUsersRegistry();
    if (reg[norm]) {
      return { ok: false, error: 'Ово корисничко име већ постоји. Изаберите друго или се пријавите.' };
    }

    const passHash = await hashPassword(pass, norm);
    reg[norm] = {
      username: norm,
      displayName,
      passHash,
      createdAt: Date.now()
    };
    const saveRegRes = saveUsersRegistry(reg);
    if (!saveRegRes.ok) return saveRegRes;

    const freshUserData = createDefaultData();
    const saveDataRes = saveStoredData(freshUserData, norm);
    if (!saveDataRes.ok) return saveDataRes;

    this.currentUser = { username: norm, displayName };
    saveActiveUser(norm);
    this.data = freshUserData;
    soundEngine.setEnabled(this.data.settings.soundEnabled);
    this.notify({ userChanged: true, contentChanged: true, scoreChanged: true, starsChanged: true });
    return { ok: true, user: this.currentUser };
  }

  async loginUser(rawUsername, password) {
    const norm = normalizeUsername(rawUsername);
    const pass = String(password || '');

    if (!norm || !pass) {
      return { ok: false, error: 'Унесите корисничко име и лозинку.' };
    }

    const reg = loadUsersRegistry();
    const rec = reg[norm];
    if (!rec) {
      return { ok: false, error: 'Корисник не постоји. Проверите име или направите нови налог.' };
    }

    const passHash = await hashPassword(pass, norm);
    if (passHash !== rec.passHash) {
      return { ok: false, error: 'Погрешна лозинка. Покушајте поново.' };
    }

    this.currentUser = { username: rec.username, displayName: rec.displayName || rec.username };
    saveActiveUser(rec.username);
    this.data = loadStoredData(rec.username);
    soundEngine.setEnabled(this.data.settings.soundEnabled);
    this.notify({ userChanged: true, contentChanged: true, scoreChanged: true, starsChanged: true });
    return { ok: true, user: this.currentUser };
  }

  logoutUser() {
    this.currentUser = null;
    saveActiveUser('');
    this.data = loadStoredData(null);
    soundEngine.setEnabled(this.data.settings.soundEnabled);
    this.notify({ userChanged: true, contentChanged: true, scoreChanged: true, starsChanged: true });
    return { ok: true };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(meta = {}) {
    this.listeners.forEach((fn) => fn(this.data, meta));
  }

  persist(meta = {}) {
    const res = saveStoredData(this.data, this.currentUser?.username || null);
    this.notify({ ...meta, saveResult: res });
    return res;
  }

  // === Поени и звездице ===
  addScore(delta) {
    const prev = this.data.progress.score;
    const next = Math.max(0, prev + delta);
    this.data.progress.score = next;
    this.persist({ scoreDelta: delta, scoreChanged: true });
    return next;
  }

  addStars(count = 1) {
    this.data.progress.stars = Math.max(0, this.data.progress.stars + count);
    this.persist({ starsDelta: count, starsChanged: true });
    return this.data.progress.stars;
  }

  // === Звук ===
  toggleSound() {
    const next = !this.data.settings.soundEnabled;
    this.data.settings.soundEnabled = next;
    soundEngine.setEnabled(next);
    this.persist({ soundChanged: true });
    return next;
  }

  // === Напредак у играма ===
  markWordSolved(wordId, level) {
    const solved = this.data.progress.wordSolvedIds;
    if (!solved.includes(wordId)) {
      solved.push(wordId);
    }

    const levelWords = this.data.words.filter((w) => w.level === level);
    const solvedInLevel = levelWords.filter((w) => solved.includes(w.id)).length;
    const requiredToUnlock = Math.min(UNLOCK_THRESHOLDS.words, Math.max(1, levelWords.length));

    let unlockedNew = null;
    if (level < 4 && solvedInLevel >= requiredToUnlock && this.data.progress.wordUnlockedLevel < level + 1) {
      this.data.progress.wordUnlockedLevel = level + 1;
      unlockedNew = level + 1;
    }

    this.persist({ contentChanged: false });
    return { solvedInLevel, totalInLevel: levelWords.length, requiredToUnlock, unlockedNew };
  }

  markSentenceSolved(sentenceId, level) {
    const solved = this.data.progress.sentenceSolvedIds;
    if (!solved.includes(sentenceId)) {
      solved.push(sentenceId);
    }

    const levelItems = this.data.sentences.filter((s) => s.level === level);
    const solvedInLevel = levelItems.filter((s) => solved.includes(s.id)).length;
    const requiredToUnlock = Math.min(UNLOCK_THRESHOLDS.sentences, Math.max(1, levelItems.length));

    let unlockedNew = null;
    if (level < 3 && solvedInLevel >= requiredToUnlock && this.data.progress.sentenceUnlockedLevel < level + 1) {
      this.data.progress.sentenceUnlockedLevel = level + 1;
      unlockedNew = level + 1;
    }

    this.persist();
    return { solvedInLevel, totalInLevel: levelItems.length, requiredToUnlock, unlockedNew };
  }

  recordMathSolved(level) {
    const map = this.data.progress.mathSolvedCountByLevel;
    map[level] = (map[level] || 0) + 1;
    let unlockedNew = null;
    if (level < 3 && map[level] >= UNLOCK_THRESHOLDS.math && this.data.progress.mathUnlockedLevel < level + 1) {
      this.data.progress.mathUnlockedLevel = level + 1;
      unlockedNew = level + 1;
    }
    this.persist();
    return { count: map[level], requiredToUnlock: UNLOCK_THRESHOLDS.math, unlockedNew };
  }

  markMislisaSolved(taskId) {
    const solved = this.data.progress.mislisaSolvedIds;
    const isNew = !solved.includes(taskId);
    if (isNew) solved.push(taskId);
    this.persist();
    return isNew;
  }

  markMazeSolved(mazeId) {
    if (!Array.isArray(this.data.progress.mazeSolvedIds)) {
      this.data.progress.mazeSolvedIds = [];
    }
    const solved = this.data.progress.mazeSolvedIds;
    const isNew = !solved.includes(mazeId);
    if (isNew) solved.push(mazeId);
    this.persist();
    return isNew;
  }

  markMemoryLevelSolved(level, moves) {
    const lvl = Number(level);
    if (!Array.isArray(this.data.progress.memorySolvedLevels)) {
      this.data.progress.memorySolvedLevels = [];
    }
    if (!this.data.progress.memoryBestMoves || typeof this.data.progress.memoryBestMoves !== 'object') {
      this.data.progress.memoryBestMoves = {};
    }
    const solved = this.data.progress.memorySolvedLevels;
    const isNew = !solved.includes(lvl);
    if (isNew) solved.push(lvl);

    const prevBest = Number(this.data.progress.memoryBestMoves[lvl]) || 0;
    const isNewRecord = moves > 0 && (prevBest === 0 || moves < prevBest);
    if (isNewRecord) {
      this.data.progress.memoryBestMoves[lvl] = moves;
    }

    this.persist();
    return { isNew, isNewRecord, bestMoves: this.data.progress.memoryBestMoves[lvl] };
  }

  markFunQuizSolved(questionId) {
    if (!Array.isArray(this.data.progress.funQuizSolvedIds)) {
      this.data.progress.funQuizSolvedIds = [];
    }
    const solved = this.data.progress.funQuizSolvedIds;
    const isNew = !solved.includes(questionId);
    if (isNew) solved.push(questionId);
    this.persist();
    return isNew;
  }

  markConnectDotsSolved(pictureId) {
    if (!Array.isArray(this.data.progress.connectDotsSolvedIds)) {
      this.data.progress.connectDotsSolvedIds = [];
    }
    const solved = this.data.progress.connectDotsSolvedIds;
    const isNew = !solved.includes(pictureId);
    if (isNew) solved.push(pictureId);
    this.persist();
    return isNew;
  }

  markPuzzleSolved(puzzleKey) {
    if (!Array.isArray(this.data.progress.puzzleSolvedIds)) {
      this.data.progress.puzzleSolvedIds = [];
    }
    const solved = this.data.progress.puzzleSolvedIds;
    const isNew = !solved.includes(puzzleKey);
    if (isNew) solved.push(puzzleKey);
    this.persist();
    return isNew;
  }

  markSpotDiffSolved(sceneId) {
    if (!Array.isArray(this.data.progress.spotDiffSolvedIds)) {
      this.data.progress.spotDiffSolvedIds = [];
    }
    const solved = this.data.progress.spotDiffSolvedIds;
    const isNew = !solved.includes(sceneId);
    if (isNew) solved.push(sceneId);
    this.persist();
    return isNew;
  }

  // === Админ CRUD: Речи ===
  saveWord(item) {
    if (item.id) {
      const idx = this.data.words.findIndex((w) => w.id === item.id);
      if (idx !== -1) {
        this.data.words[idx] = { ...this.data.words[idx], ...item };
        return this.persist({ contentChanged: true });
      }
    }
    this.data.words.push({
      id: generateId('w'),
      level: Number(item.level) || 1,
      word: item.word,
      svgKey: item.svgKey || null,
      icon: item.icon || '🌟',
      imageData: item.imageData || null
    });
    return this.persist({ contentChanged: true });
  }

  deleteWord(id) {
    this.data.words = this.data.words.filter((w) => w.id !== id);
    this.data.progress.wordSolvedIds = this.data.progress.wordSolvedIds.filter((sid) => sid !== id);
    return this.persist({ contentChanged: true });
  }

  // === Админ CRUD: Реченице ===
  saveSentence(item) {
    if (item.id) {
      const idx = this.data.sentences.findIndex((s) => s.id === item.id);
      if (idx !== -1) {
        this.data.sentences[idx] = { ...this.data.sentences[idx], ...item };
        return this.persist({ contentChanged: true });
      }
    }
    this.data.sentences.push({
      id: generateId('s'),
      level: Number(item.level) || 1,
      sentence: item.sentence,
      distractors: Array.isArray(item.distractors) ? item.distractors : [],
      svgKey: item.svgKey || null,
      icon: item.icon || '📖',
      imageData: item.imageData || null
    });
    return this.persist({ contentChanged: true });
  }

  deleteSentence(id) {
    this.data.sentences = this.data.sentences.filter((s) => s.id !== id);
    this.data.progress.sentenceSolvedIds = this.data.progress.sentenceSolvedIds.filter((sid) => sid !== id);
    return this.persist({ contentChanged: true });
  }

  // === Админ CRUD: Мислиша ===
  saveMislisaTask(item) {
    if (item.id) {
      const idx = this.data.mislisa.findIndex((m) => m.id === item.id);
      if (idx !== -1) {
        this.data.mislisa[idx] = { ...this.data.mislisa[idx], ...item };
        return this.persist({ contentChanged: true });
      }
    }
    this.data.mislisa.push({
      id: generateId('m'),
      grade: item.grade || 'razred1',
      question: item.question,
      svgKey: item.svgKey || null,
      imageData: item.imageData || null,
      options: item.options,
      correctIndex: Number(item.correctIndex) || 0,
      explanation: item.explanation || ''
    });
    return this.persist({ contentChanged: true });
  }

  deleteMislisaTask(id) {
    this.data.mislisa = this.data.mislisa.filter((m) => m.id !== id);
    this.data.progress.mislisaSolvedIds = this.data.progress.mislisaSolvedIds.filter((sid) => sid !== id);
    return this.persist({ contentChanged: true });
  }

  // === Шаблони (JSON импорт) ===
  importTemplate(parsed, mode = 'replace') {
    if (mode === 'replace') {
      if (Array.isArray(parsed.words)) this.data.words = parsed.words;
      if (Array.isArray(parsed.sentences)) this.data.sentences = parsed.sentences;
      if (Array.isArray(parsed.mislisa)) this.data.mislisa = parsed.mislisa;
      if (parsed.customLetterAudio && typeof parsed.customLetterAudio === 'object') {
        this.data.customLetterAudio = { ...parsed.customLetterAudio };
      }
    } else {
      const mergeById = (current, incoming, prefix) => {
        const existingIds = new Set(current.map((x) => x.id));
        const next = [...current];
        for (const item of incoming || []) {
          const copy = { ...item };
          if (!copy.id || existingIds.has(copy.id)) {
            copy.id = generateId(prefix);
          }
          existingIds.add(copy.id);
          next.push(copy);
        }
        return next;
      };
      if (Array.isArray(parsed.words)) this.data.words = mergeById(this.data.words, parsed.words, 'w');
      if (Array.isArray(parsed.sentences)) this.data.sentences = mergeById(this.data.sentences, parsed.sentences, 's');
      if (Array.isArray(parsed.mislisa)) this.data.mislisa = mergeById(this.data.mislisa, parsed.mislisa, 'm');
      if (parsed.customLetterAudio && typeof parsed.customLetterAudio === 'object') {
        this.data.customLetterAudio = { ...(this.data.customLetterAudio || {}), ...parsed.customLetterAudio };
      }
    }
    return this.persist({ contentChanged: true });
  }

  // === Подешавања и Ресет ===
  setAdminPin(newPin) {
    this.data.settings.adminPin = newPin;
    return this.persist();
  }

  setSpeechSettings({ speechMode, speechVoiceUri }) {
    if (speechMode) this.data.settings.speechMode = speechMode;
    if (typeof speechVoiceUri === 'string') this.data.settings.speechVoiceUri = speechVoiceUri;
    return this.persist();
  }

  saveLetterAudio(letter, dataUrl) {
    if (!this.data.customLetterAudio) this.data.customLetterAudio = {};
    this.data.customLetterAudio[letter] = dataUrl;
    return this.persist();
  }

  deleteLetterAudio(letter) {
    if (this.data.customLetterAudio && letter in this.data.customLetterAudio) {
      delete this.data.customLetterAudio[letter];
      return this.persist();
    }
    return { ok: true };
  }

  resetProgress() {
    const fresh = createDefaultData().progress;
    this.data.progress = fresh;
    return this.persist({ scoreChanged: true, starsChanged: true, contentChanged: true });
  }

  resetAllToDefaults() {
    const fresh = createDefaultData();
    this.data = fresh;
    soundEngine.setEnabled(this.data.settings.soundEnabled);
    return this.persist({ scoreChanged: true, starsChanged: true, contentChanged: true });
  }
}

export const appState = new AppState();
