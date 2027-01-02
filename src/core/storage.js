/**
 * Складиштење у localStorage, компресија слика на Canvas-у (макс. 400x400px)
 * и JSON експорт/импорт базе података и шаблона.
 */

import { createDefaultData } from '../data/defaultData.js?v=30';

export const STORAGE_KEY = 'pametnica_3d_data_v1';
export const USERS_REGISTRY_KEY = 'pametnica_3d_users_v1';
export const ACTIVE_USER_KEY = 'pametnica_3d_active_user_v1';
export const GUEST_DATA_KEY = 'pametnica_3d_guest_v1';

export function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function getUserDataKey(username) {
  const norm = normalizeUsername(username);
  return norm ? `pametnica_3d_user_data_${encodeURIComponent(norm)}` : GUEST_DATA_KEY;
}

/**
 * Хешира лозинку (SHA-256 преко Web Crypto API са чистим JS fallback-ом за офлајн file://).
 */
export async function hashPassword(password, salt = 'pametnica3d') {
  const text = `${salt}::${String(password || '')}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // fallback испод
    }
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `fb_${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function loadUsersRegistry() {
  try {
    const raw = localStorage.getItem(USERS_REGISTRY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveUsersRegistry(registry) {
  try {
    localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(registry));
    return { ok: true };
  } catch (err) {
    console.error('Грешка при чувању регистра корисника:', err);
    return { ok: false, error: 'Меморија прегледача је пуна.' };
  }
}

export function loadActiveUser() {
  try {
    const norm = normalizeUsername(localStorage.getItem(ACTIVE_USER_KEY) || '');
    if (!norm) return null;
    const reg = loadUsersRegistry();
    const rec = reg[norm];
    if (!rec) return null;
    return { username: rec.username, displayName: rec.displayName || rec.username };
  } catch {
    return null;
  }
}

export function saveActiveUser(username) {
  try {
    const norm = normalizeUsername(username);
    if (!norm) {
      localStorage.removeItem(ACTIVE_USER_KEY);
    } else {
      localStorage.setItem(ACTIVE_USER_KEY, norm);
    }
  } catch {}
}

/**
 * Учитава податке за конкретног корисника (или дефолтни профил за непријављеног госта).
 * За госта питања су УВЕК оригинална подразумевана (непромењена изменама других корисника).
 */
export function loadStoredData(username = null) {
  const defaults = createDefaultData();
  const norm = normalizeUsername(username);
  const key = getUserDataKey(norm);

  try {
    let raw = localStorage.getItem(key);
    // Једнократна миграција напретка госта са старог кључа (само напредак и подешавања)
    if (!raw && !norm) {
      const legacy = localStorage.getItem(STORAGE_KEY);
      if (legacy) {
        const parsedLegacy = JSON.parse(legacy);
        const normalized = normalizeDatabase(
          { settings: parsedLegacy?.settings, progress: parsedLegacy?.progress },
          defaults
        );
        return normalized;
      }
      return defaults;
    }
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);

    if (!norm) {
      // Гост увек има чиста дефолтна питања; чувају се само његов напредак и подешавања звука
      return normalizeDatabase(
        {
          seedVersion: defaults.seedVersion,
          settings: parsed?.settings,
          progress: parsed?.progress
        },
        defaults
      );
    }

    return normalizeDatabase(parsed, defaults);
  } catch (err) {
    console.warn('Грешка при читању localStorage, користе се почетни подаци:', err);
    return defaults;
  }
}

export function normalizeDatabase(parsed, fallback = createDefaultData()) {
  if (!parsed || typeof parsed !== 'object') return fallback;

  const prevSeedVersion = Number(parsed.seedVersion) || 1;
  const targetSeedVersion = fallback.seedVersion || 2;

  const mergeMissingSeedItems = (existingArr, fallbackArr) => {
    if (prevSeedVersion >= targetSeedVersion) return existingArr;
    const ids = new Set(existingArr.map((x) => x.id));
    const additions = fallbackArr.filter((item) => !ids.has(item.id));
    return [...existingArr, ...additions];
  };

  let words = Array.isArray(parsed.words)
    ? parsed.words.map((w) => {
        const def = fallback.words.find((dw) => dw.id === w.id);
        if (def && !w.imageData && !w.svgKey && def.svgKey) {
          return { ...w, svgKey: def.svgKey, icon: def.icon };
        }
        return w;
      })
    : fallback.words;
  words = mergeMissingSeedItems(words, fallback.words);

  let sentences = Array.isArray(parsed.sentences)
    ? parsed.sentences.map((s) => {
        const def = fallback.sentences.find((ds) => ds.id === s.id);
        if (def && !s.imageData && def.svgKey && (!s.svgKey || !s.svgKey.startsWith('scene_'))) {
          return { ...s, svgKey: def.svgKey };
        }
        return s;
      })
    : fallback.sentences;
  sentences = mergeMissingSeedItems(sentences, fallback.sentences);

  let mislisa = Array.isArray(parsed.mislisa) ? parsed.mislisa : fallback.mislisa;
  if (prevSeedVersion < 3) {
    const newSeedIds = new Set(fallback.mislisa.map((x) => x.id));
    const customOnly = mislisa.filter(
      (item) => item && typeof item.id === 'string' && !/^m-\d+$/.test(item.id) && !newSeedIds.has(item.id)
    );
    mislisa = [...fallback.mislisa, ...customOnly];
  } else {
    mislisa = mislisa.map((m) => {
      const def = fallback.mislisa.find((dm) => dm.id === m.id);
      if (def && !m.imageData && def.imageUrl && m.imageUrl !== def.imageUrl) {
        return { ...m, imageUrl: def.imageUrl };
      }
      return m;
    });
    mislisa = mergeMissingSeedItems(mislisa, fallback.mislisa);
  }
  const validMislisaIds = new Set(mislisa.map((m) => m.id));

  return {
    version: 1,
    seedVersion: targetSeedVersion,
    settings: {
      adminPin: typeof parsed.settings?.adminPin === 'string' && parsed.settings.adminPin.length >= 4
        ? parsed.settings.adminPin
        : fallback.settings.adminPin,
      soundEnabled: typeof parsed.settings?.soundEnabled === 'boolean'
        ? parsed.settings.soundEnabled
        : fallback.settings.soundEnabled,
      speechMode: ['auto', 'online', 'system'].includes(parsed.settings?.speechMode)
        ? parsed.settings.speechMode
        : 'auto',
      speechVoiceUri: typeof parsed.settings?.speechVoiceUri === 'string'
        ? parsed.settings.speechVoiceUri
        : ''
    },
    progress: {
      score: Math.max(0, Number(parsed.progress?.score) || 0),
      stars: Math.max(0, Number(parsed.progress?.stars) || 0),
      wordUnlockedLevel: Math.min(4, Math.max(1, Number(parsed.progress?.wordUnlockedLevel) || 1)),
      wordSolvedIds: Array.isArray(parsed.progress?.wordSolvedIds) ? parsed.progress.wordSolvedIds : [],
      sentenceUnlockedLevel: Math.min(3, Math.max(1, Number(parsed.progress?.sentenceUnlockedLevel) || 1)),
      sentenceSolvedIds: Array.isArray(parsed.progress?.sentenceSolvedIds) ? parsed.progress.sentenceSolvedIds : [],
      mathUnlockedLevel: Math.min(3, Math.max(1, Number(parsed.progress?.mathUnlockedLevel) || 1)),
      mathSolvedCountByLevel: {
        1: Number(parsed.progress?.mathSolvedCountByLevel?.[1]) || 0,
        2: Number(parsed.progress?.mathSolvedCountByLevel?.[2]) || 0,
        3: Number(parsed.progress?.mathSolvedCountByLevel?.[3]) || 0
      },
      mislisaSolvedIds: Array.isArray(parsed.progress?.mislisaSolvedIds)
        ? parsed.progress.mislisaSolvedIds.filter((sid) => validMislisaIds.has(sid))
        : [],
      mazeSolvedIds: Array.isArray(parsed.progress?.mazeSolvedIds) ? parsed.progress.mazeSolvedIds : [],
      memorySolvedLevels: Array.isArray(parsed.progress?.memorySolvedLevels) ? parsed.progress.memorySolvedLevels : [],
      memoryBestMoves: parsed.progress?.memoryBestMoves && typeof parsed.progress.memoryBestMoves === 'object'
        ? { ...parsed.progress.memoryBestMoves }
        : {},
      funQuizSolvedIds: Array.isArray(parsed.progress?.funQuizSolvedIds) ? parsed.progress.funQuizSolvedIds : [],
      connectDotsSolvedIds: Array.isArray(parsed.progress?.connectDotsSolvedIds) ? parsed.progress.connectDotsSolvedIds : [],
      puzzleSolvedIds: Array.isArray(parsed.progress?.puzzleSolvedIds) ? parsed.progress.puzzleSolvedIds : [],
      spotDiffSolvedIds: Array.isArray(parsed.progress?.spotDiffSolvedIds) ? parsed.progress.spotDiffSolvedIds : []
    },
    words,
    sentences,
    mislisa,
    customLetterAudio:
      parsed.customLetterAudio && typeof parsed.customLetterAudio === 'object'
        ? parsed.customLetterAudio
        : {}
  };
}

/**
 * Чува стање у localStorage за датог корисника (или госта). Враћа { ok, error }.
 */
export function saveStoredData(data, username = null) {
  const norm = normalizeUsername(username);
  const key = getUserDataKey(norm);
  try {
    const payload = norm
      ? data
      : { version: 1, seedVersion: data.seedVersion || 2, settings: data.settings, progress: data.progress };
    const serialized = JSON.stringify(payload);
    localStorage.setItem(key, serialized);
    return { ok: true, bytes: serialized.length * 2 };
  } catch (err) {
    console.error('Неуспешно чување у localStorage:', err);
    return {
      ok: false,
      error: 'Меморија прегледача је пуна. Обришите неке слике или сачувајте JSON резервну копију.'
    };
  }
}

/**
 * Враћа процену заузећа localStorage-а у KB за активног корисника (приближан лимит 5 MB).
 */
export function getStorageUsage(username = null) {
  try {
    const key = getUserDataKey(username);
    const raw = localStorage.getItem(key) || '';
    const bytes = raw.length * 2;
    const kb = Math.round((bytes / 1024) * 10) / 10;
    const maxKb = 5120;
    const percent = Math.min(100, Math.round((kb / maxKb) * 100));
    return { kb, maxKb, percent };
  } catch {
    return { kb: 0, maxKb: 5120, percent: 0 };
  }
}

/**
 * Компресује и смањује учитану слику на Canvas-у на највише 400x400px пре чувања у base64.
 */
export function compressImageFile(file, { maxWidth = 400, maxHeight = 400, quality = 0.8 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Изабрани фајл није слика.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Није могуће прочитати изабрану слику.'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Слика је оштећена или у неподржаном формату.'));
      img.onload = () => {
        let { width, height } = img;
        const scale = Math.min(1, maxWidth / width, maxHeight / height);
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        // Бела позадина за транспарентне слике при конверзији у JPEG
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Покушај WebP ако прегледач подржава, иначе JPEG
        let dataUrl = canvas.toDataURL('image/webp', quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        const sizeKb = Math.round(((dataUrl.length * 3) / 4 / 1024) * 10) / 10;
        resolve({ dataUrl, width, height, sizeKb });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Покреће преузимање JSON фајла (шаблон / резервна копија).
 */
export function downloadJsonFile(data, filename = 'pametnica-3d-sablon.json') {
  const payload = {
    app: 'Pametnica3D',
    exportedAt: new Date().toISOString(),
    version: 1,
    words: data.words,
    sentences: data.sentences,
    mislisa: data.mislisa,
    customLetterAudio: data.customLetterAudio || {},
    settings: {
      soundEnabled: data.settings.soundEnabled
    }
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Чита и проверава увезени JSON фајл.
 */
export function readJsonTemplateFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('Није изабран фајл.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Грешка при читању фајла.'));
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const hasAny = Array.isArray(parsed.words) || Array.isArray(parsed.sentences) || Array.isArray(parsed.mislisa);
        if (!hasAny) {
          reject(new Error('JSON фајл не садржи препознатљиве речи, реченице или Мислиша задатке.'));
          return;
        }
        resolve(parsed);
      } catch {
        reject(new Error('Изабрани фајл није исправан JSON формат.'));
      }
    };
    reader.readAsText(file, 'utf-8');
  });
}

/**
 * Помоћна провера да ли стринг садржи само српска ћирилична слова.
 */
export function isSerbianCyrillicWord(str) {
  return /^[АБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ]+$/u.test(str);
}

/**
 * Аутоматски претвара српску латиницу (укључујући lj, nj, dž, dj, č, ć, ž, š, đ)
 * у српску штампану ћирилицу, чувајући већ унету ћирилицу и знакове интерпункције.
 */
export function latinToSerbianCyrillic(input) {
  const str = String(input ?? '');
  const digraphs = [
    ['LJ', 'Љ'], ['Lj', 'Љ'], ['lj', 'љ'],
    ['NJ', 'Њ'], ['Nj', 'Њ'], ['nj', 'њ'],
    ['DŽ', 'Џ'], ['Dž', 'Џ'], ['dž', 'џ'],
    ['DJ', 'Ђ'], ['Dj', 'Ђ'], ['dj', 'ђ']
  ];
  let out = str;
  for (const [lat, cyr] of digraphs) {
    out = out.replaceAll(lat, cyr);
  }
  const map = {
    A: 'А', B: 'Б', V: 'В', G: 'Г', D: 'Д', Đ: 'Ђ', E: 'Е', Ž: 'Ж', Z: 'З', I: 'И',
    J: 'Ј', K: 'К', L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П', R: 'Р', S: 'С', T: 'Т',
    Ć: 'Ћ', U: 'У', F: 'Ф', H: 'Х', C: 'Ц', Č: 'Ч', Š: 'Ш',
    a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', đ: 'ђ', e: 'е', ž: 'ж', z: 'з', i: 'и',
    j: 'ј', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т',
    ć: 'ћ', u: 'у', f: 'ф', h: 'х', c: 'ц', č: 'ч', š: 'ш'
  };
  return [...out].map((ch) => map[ch] ?? ch).join('');
}

/**
 * Генерише јединствени ID.
 */
export function generateId(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
