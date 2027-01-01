/**
 * Модул за природно српско гласовно читање:
 * 1. Прилагођени снимци родитеља/учитеља за појединачна слова (ако постоје у localStorage)
 * 2. Домаћи српски/хрватски/босански системски глас (нпр. Edge Natural Serbian, Android sr-RS, macOS Lana)
 * 3. Онлајн српски/хрватски TTS аудио (<audio>)
 * 4. Резервни словенски/чисто-вокални глас (избегава енглески акценат кад год постоји бољи глас)
 *
 * За „Слово по слово“ користи чист гласовни изговор (П, С, М — а НЕ Пе, Ес, Ем!).
 */

import { appState } from '../core/state.js';
import { showToast } from '../core/ui.js';

const CYR_TO_LAT = {
  'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Ђ': 'Đ', 'Е': 'E', 'Ж': 'Ž', 'З': 'Z', 'И': 'I',
  'Ј': 'J', 'К': 'K', 'Л': 'L', 'Љ': 'Lj', 'М': 'M', 'Н': 'N', 'Њ': 'Nj', 'О': 'O', 'П': 'P', 'Р': 'R',
  'С': 'S', 'Т': 'T', 'Ћ': 'Ć', 'У': 'U', 'Ф': 'F', 'Х': 'H', 'Ц': 'C', 'Ч': 'Č', 'Џ': 'Dž', 'Ш': 'Š',
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ђ': 'đ', 'е': 'e', 'ж': 'ž', 'з': 'z', 'и': 'i',
  'ј': 'j', 'к': 'k', 'л': 'l', 'љ': 'lj', 'м': 'm', 'н': 'n', 'њ': 'nj', 'о': 'o', 'п': 'p', 'р': 'r',
  'с': 's', 'т': 't', 'ћ': 'ć', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'č', 'џ': 'dž', 'ш': 'š'
};

/**
 * Чист, продужен гласовни изговор слова (гласовна метода из буквара):
 * - Самогласници: продужени (ааа, еее, иии, ооо, ууу) да се лепо и јасно чују
 * - Трајни сугласници: продужени чисти гласови (сссс, мммм, шшшш...) — никад „ес“, „ем“, „ша“
 * - Праскави сугласници: чист глас уз успорени темпо и паузу („п...“, „т...“, „к...“) — никад „пе“, „те“, „ка“
 */
const SERBIAN_PHONEME_CYR = {
  'А': 'ааа', 'Б': 'б...', 'В': 'вввв', 'Г': 'г...', 'Д': 'д...', 'Ђ': 'ђ...',
  'Е': 'еее', 'Ж': 'жжжж', 'З': 'зззз', 'И': 'иии', 'Ј': 'јјј', 'К': 'к...',
  'Л': 'лллл', 'Љ': 'љљљ', 'М': 'мммм', 'Н': 'нннн', 'Њ': 'њњњ', 'О': 'ооо',
  'П': 'п...', 'Р': 'рррр', 'С': 'сссс', 'Т': 'т...', 'Ћ': 'ћћћ', 'У': 'ууу',
  'Ф': 'фффф', 'Х': 'хххх', 'Ц': 'ццц', 'Ч': 'ччч', 'Џ': 'џ...', 'Ш': 'шшшш'
};

const SERBIAN_PHONEME_LAT = {
  'А': 'aaa', 'Б': 'b...', 'В': 'vvvv', 'Г': 'g...', 'Д': 'd...', 'Ђ': 'đ...',
  'Е': 'eee', 'Ж': 'žžžž', 'З': 'zzzz', 'И': 'iii', 'Ј': 'jjj', 'К': 'k...',
  'Л': 'llll', 'Љ': 'ljlj', 'М': 'mmmm', 'Н': 'nnnn', 'Њ': 'njnj', 'О': 'ooo',
  'П': 'p...', 'Р': 'rrrr', 'С': 'ssss', 'Т': 't...', 'Ћ': 'ććć', 'У': 'uuu',
  'Ф': 'ffff', 'Х': 'hhhh', 'Ц': 'ccc', 'Ч': 'ččč', 'Џ': 'dž...', 'Ш': 'šššš'
};

const FALLBACK_PHONEME = {
  'А': 'aaa', 'Б': 'b...', 'В': 'vvvv', 'Г': 'g...', 'Д': 'd...', 'Ђ': 'dj...',
  'Е': 'eee', 'Ж': 'zhhh', 'З': 'zzzz', 'И': 'iii', 'Ј': 'yyy', 'К': 'k...',
  'Л': 'llll', 'Љ': 'lyy', 'М': 'mmmm', 'Н': 'nnnn', 'Њ': 'nyy', 'О': 'ooo',
  'П': 'p...', 'Р': 'rrrr', 'С': 'ssss', 'Т': 't...', 'Ћ': 'chhh', 'У': 'uuu',
  'Ф': 'ffff', 'Х': 'hhhh', 'Ц': 'tsss', 'Ч': 'chhh', 'Џ': 'dj...', 'Ш': 'shhh'
};

export function cyrillicToSerbianLatin(text) {
  return [...String(text || '')].map((ch) => CYR_TO_LAT[ch] ?? ch).join('');
}

export function cyrillicToEnglishPhonetic(text) {
  const lat = cyrillicToSerbianLatin(text).toLowerCase();
  return lat
    .replaceAll('c', 'ts')
    .replaceAll('dž', 'j')
    .replaceAll('lj', 'ly')
    .replaceAll('nj', 'ny')
    .replaceAll('đ', 'j')
    .replaceAll('ć', 'ch')
    .replaceAll('č', 'ch')
    .replaceAll('š', 'sh')
    .replaceAll('ž', 'zh')
    .replaceAll('j', 'y')
    .replaceAll('u', 'oo')
    .replaceAll('i', 'ee');
}

function normalizeCaseForSpeech(text) {
  return String(text || '').replace(/[АБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ]{2,}/gu, (match) => {
    const chars = [...match];
    return chars[0] + chars.slice(1).join('').toLowerCase();
  });
}

function splitIntoChunks(text, maxLen = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunks = [];
  let current = '';

  for (const s of sentences) {
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxLen) {
        current = s;
      } else {
        const words = s.split(' ');
        let part = '';
        for (const w of words) {
          if ((part + ' ' + w).trim().length <= maxLen) {
            part = (part + ' ' + w).trim();
          } else {
            if (part) chunks.push(part);
            part = w;
          }
        }
        current = part;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

class SpeechEngine {
  constructor() {
    this.webSpeechSupported =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    this.nativeSlavicVoice = null;
    this.fallbackVoice = null;
    this.allVoices = [];
    this.activeSessionId = 0;
    this.activeTimer = null;
    this.speaking = false;
    this.onStateChange = null;
    this.warnedNoSerbianOnce = false;

    this.audioEl = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.audioEl) {
      this.audioEl.preload = 'auto';
    }

    if (this.webSpeechSupported) {
      this.refreshVoices();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', () => this.refreshVoices());
      } else {
        window.speechSynthesis.onvoiceschanged = () => this.refreshVoices();
      }
    }
  }

  refreshVoices() {
    if (!this.webSpeechSupported) return;
    const voices = window.speechSynthesis.getVoices() || [];
    this.allVoices = voices;
    if (!voices.length) return;

    // 1. Природни српски, хрватски или босански гласови (приоритет Natural / Online / Google / Microsoft)
    const isSerbian = (v) => /^sr([-_]|$)/i.test(v.lang) || /serbian|srpski|sophie|nicholas/i.test(v.name);
    const isHrBs = (v) => /^(hr|bs|sh)([-_]|$)/i.test(v.lang) || /croatian|hrvatski|bosnian|bosanski|gabrijela|srecko|lana/i.test(v.name);
    const isNatural = (v) => /natural|online|google|neural/i.test(v.name);

    this.nativeSlavicVoice =
      voices.find((v) => isSerbian(v) && isNatural(v)) ||
      voices.find((v) => isSerbian(v)) ||
      voices.find((v) => isHrBs(v) && isNatural(v)) ||
      voices.find((v) => isHrBs(v)) ||
      null;

    // 2. Резервни глас: прво словенски и језици са чистим самогласницима (никако прво енглески!)
    this.fallbackVoice =
      voices.find((v) => /^sl([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^(mk|bg)([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^(cs|sk|pl)([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^(it|es)([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^ru([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^de([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^en([-_]|$)/i.test(v.lang)) ||
      voices[0] ||
      null;
  }

  getAvailableVoices() {
    this.refreshVoices();
    return this.allVoices;
  }

  getEngineStatus() {
    this.refreshVoices();
    const pref = appState.data.settings.speechMode || 'auto';
    const customUri = appState.data.settings.speechVoiceUri || '';
    const customVoice = customUri ? this.allVoices.find((v) => v.voiceURI === customUri) : null;

    if (customVoice) {
      return {
        mode: 'custom',
        hasNaturalSerbian: /^(sr|hr|bs|sh)([-_]|$)/i.test(customVoice.lang),
        label: `Изабрани глас: ${customVoice.name} (${customVoice.lang})`
      };
    }
    if (pref === 'online') {
      return {
        mode: 'online',
        hasNaturalSerbian: true,
        label: 'Онлајн српски глас (природни српски)'
      };
    }
    if (this.nativeSlavicVoice) {
      return {
        mode: 'native',
        hasNaturalSerbian: true,
        label: `Природни српски/хрватски глас: ${this.nativeSlavicVoice.name} (${this.nativeSlavicVoice.lang})`
      };
    }
    if (pref === 'auto') {
      return {
        mode: 'online',
        hasNaturalSerbian: true,
        label: 'Аутоматски: Онлајн српски глас (резервни глас ако нема интернета)'
      };
    }
    return {
      mode: 'fallback',
      hasNaturalSerbian: false,
      label: this.fallbackVoice
        ? `Резервни глас: ${this.fallbackVoice.name} (${this.fallbackVoice.lang})`
        : 'Нема системског српског гласа'
    };
  }

  canSpeak() {
    if (!appState.data.settings.soundEnabled) {
      showToast('Укључи звук (🔊) у горњем углу да би чуо/ла читање!', { type: 'warning', icon: '🔇' });
      return false;
    }
    return true;
  }

  stop() {
    this.activeSessionId += 1;
    if (this.activeTimer) {
      clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
        this.audioEl.onended = null;
        this.audioEl.onerror = null;
        this.audioEl.onplaying = null;
      } catch {
        // ignore
      }
    }
    if (this.webSpeechSupported) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    }
    const prevCb = this.onStateChange;
    this.speaking = false;
    this.onStateChange = null;
    if (prevCb) prevCb(false, -1);
  }

  /**
   * Пушта аудио (снимак или онлајн TTS) са контролом брзине уз очување природне висине гласа.
   */
  playAudioUrl(url, sessionId, { timeoutMs = 3500, playbackRate = 1 } = {}) {
    return new Promise((resolve) => {
      if (!this.audioEl || sessionId !== this.activeSessionId) {
        resolve(false);
        return;
      }

      let settled = false;
      let timer = null;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        this.audioEl.onended = null;
        this.audioEl.onerror = null;
        this.audioEl.onplaying = null;
        resolve(ok);
      };

      timer = setTimeout(() => finish(false), timeoutMs);

      this.audioEl.onplaying = () => {
        clearTimeout(timer);
        timer = setTimeout(() => finish(true), 12000);
      };
      this.audioEl.onended = () => finish(true);
      this.audioEl.onerror = () => finish(false);

      try {
        this.audioEl.src = url;
        this.audioEl.preservesPitch = true;
        this.audioEl.playbackRate = playbackRate;
        const p = this.audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => finish(false));
        }
      } catch {
        finish(false);
      }
    });
  }

  /**
   * Пушта природни српски (или хрватски) онлајн TTS аудио.
   */
  async playOnlineSerbianTts(textCyr, sessionId, { playbackRate = 1 } = {}) {
    if (!this.audioEl || sessionId !== this.activeSessionId) return false;
    const textLat = cyrillicToSerbianLatin(textCyr);
    const urls = [
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=sr&client=tw-ob&q=${encodeURIComponent(textCyr)}`,
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=hr&client=tw-ob&q=${encodeURIComponent(textLat)}`
    ];
    for (const url of urls) {
      if (sessionId !== this.activeSessionId) return false;
      const ok = await this.playAudioUrl(url, sessionId, { timeoutMs: 3400, playbackRate });
      if (ok) return true;
    }
    return false;
  }

  /**
   * Изговара сегмент преко системског Web Speech API-ја.
   */
  speakWithWebSpeech(rawText, { rate = 0.9, pitch = 1.04, isSingleLetter = false, rawLetter = '' } = {}, sessionId) {
    return new Promise((resolve) => {
      if (!this.webSpeechSupported || sessionId !== this.activeSessionId) {
        resolve(false);
        return;
      }

      this.refreshVoices();
      const customUri = appState.data.settings.speechVoiceUri || '';
      const customVoice = customUri ? this.allVoices.find((v) => v.voiceURI === customUri) : null;
      const chosenVoice = customVoice || this.nativeSlavicVoice || this.fallbackVoice;

      const isSlavicNative = chosenVoice && /^(sr|hr|bs|sh)([-_]|$)/i.test(chosenVoice.lang);
      const isCyrillicVoice =
        chosenVoice &&
        (/^(sr|ru|bg|mk)([-_]|$)/i.test(chosenVoice.lang) && !/latn/i.test(chosenVoice.lang));
      const isEnglish = !chosenVoice || /^en([-_]|$)/i.test(chosenVoice.lang);

      let textToSpeak = normalizeCaseForSpeech(rawText);

      if (isSingleLetter && rawLetter) {
        if (isSlavicNative) {
          textToSpeak = isCyrillicVoice
            ? (SERBIAN_PHONEME_CYR[rawLetter] || rawLetter.toLowerCase())
            : (SERBIAN_PHONEME_LAT[rawLetter] || cyrillicToSerbianLatin(rawLetter).toLowerCase());
        } else if (isCyrillicVoice) {
          textToSpeak = SERBIAN_PHONEME_CYR[rawLetter] || rawLetter.toLowerCase();
        } else {
          textToSpeak = FALLBACK_PHONEME[rawLetter] || cyrillicToSerbianLatin(rawLetter).toLowerCase();
        }
      } else {
        if (isCyrillicVoice) {
          textToSpeak = normalizeCaseForSpeech(rawText);
        } else if (isSlavicNative) {
          textToSpeak = cyrillicToSerbianLatin(textToSpeak);
        } else if (isEnglish) {
          textToSpeak = cyrillicToEnglishPhonetic(textToSpeak);
        } else {
          textToSpeak = cyrillicToSerbianLatin(textToSpeak);
        }
      }

      let settled = false;
      const done = (ok = true) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        resolve(ok);
      };

      const utter = new SpeechSynthesisUtterance(textToSpeak);
      if (chosenVoice) {
        utter.voice = chosenVoice;
        utter.lang = chosenVoice.lang;
      } else {
        utter.lang = 'sr-RS';
      }
      utter.rate = rate;
      utter.pitch = pitch;
      utter.volume = 1;

      utter.onend = () => done(true);
      utter.onerror = () => done(false);

      const estimatedMs = Math.max(1000, Math.min(12000, textToSpeak.length * 140 + 1100));
      const safetyTimer = setTimeout(() => done(true), estimatedMs);

      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utter);
      } catch {
        done(false);
      }
    });
  }

  /**
   * Изговара сегмент најприроднијим доступним српским гласом.
   */
  async speakBestSegment(text, options, sessionId) {
    if (sessionId !== this.activeSessionId) return false;
    this.refreshVoices();

    // 0. Ако је појединачно слово и родитељ је снимио свој глас за то слово — пусти снимак!
    if (options.isSingleLetter && options.rawLetter) {
      const customClip = appState.data.customLetterAudio?.[options.rawLetter];
      if (customClip) {
        const ok = await this.playAudioUrl(customClip, sessionId, { timeoutMs: 4000, playbackRate: 1 });
        if (ok || sessionId !== this.activeSessionId) return ok;
      }
    }

    const pref = appState.data.settings.speechMode || 'auto';
    const hasCustomVoice = Boolean(appState.data.settings.speechVoiceUri);
    const preparedSerbian = options.isSingleLetter && options.rawLetter
      ? (SERBIAN_PHONEME_CYR[options.rawLetter] || options.rawLetter.toLowerCase())
      : normalizeCaseForSpeech(text);

    // 1. Природни локални српски/хрватски/босански глас (или ручно изабран системски глас)
    if (pref === 'system' || hasCustomVoice || (pref === 'auto' && this.nativeSlavicVoice)) {
      return this.speakWithWebSpeech(text, options, sessionId);
    }

    // 2. Онлајн природни српски глас (успорен за слова да се свако слово дуго и јасно чује)
    if (pref === 'online' || pref === 'auto') {
      const ok = await this.playOnlineSerbianTts(preparedSerbian, sessionId, {
        playbackRate: options.audioPlaybackRate || 1
      });
      if (ok || sessionId !== this.activeSessionId) return ok;
    }

    // 3. Резервни глас ако нема ни локалног српског ни интернета
    if (!this.warnedNoSerbianOnce && !this.nativeSlavicVoice) {
      this.warnedNoSerbianOnce = true;
      showToast('Уређај нема српски глас (пробај Edge прегледач или провери интернет за природни српски).', {
        type: 'info',
        icon: '🔊',
        duration: 5000
      });
    }
    return this.speakWithWebSpeech(text, options, sessionId);
  }

  async speakText(text, { rate = 0.9, onStateChange = null } = {}) {
    if (!this.canSpeak() || !text) return;
    this.stop();

    const sessionId = ++this.activeSessionId;
    this.speaking = true;
    this.onStateChange = onStateChange;
    if (onStateChange) onStateChange(true, 0);

    await new Promise((r) => setTimeout(r, 60));
    if (sessionId !== this.activeSessionId) return;

    const chunks = splitIntoChunks(normalizeCaseForSpeech(text), 160);
    for (let i = 0; i < chunks.length; i++) {
      if (sessionId !== this.activeSessionId) return;
      await this.speakBestSegment(chunks[i], { rate, pitch: 1.03, audioPlaybackRate: 0.94 }, sessionId);
    }

    if (sessionId === this.activeSessionId) {
      this.speaking = false;
      this.onStateChange = null;
      if (onStateChange) onStateChange(false, -1);
    }
  }

  /**
   * Чита реч СЛОВО ПО СЛОВО (дуже, успорено и разговетно: П, А, С — не Пе, Ес!) без попуњавања слотова.
   */
  async speakLetterByLetter(word, { onStateChange = null } = {}) {
    const letters = [...String(word || '').trim().toUpperCase()].filter((ch) => ch.trim());
    if (!this.canSpeak() || !letters.length) return;
    this.stop();

    const sessionId = ++this.activeSessionId;
    this.speaking = true;
    this.onStateChange = onStateChange;

    // Кратка пауза након stop() да звучник телефона буде спреман за прво слово
    await new Promise((r) => setTimeout(r, 90));
    if (sessionId !== this.activeSessionId) return;

    for (let i = 0; i < letters.length; i++) {
      if (sessionId !== this.activeSessionId) return;
      if (onStateChange) onStateChange(true, i);

      const ch = letters[i];
      await this.speakBestSegment(
        ch,
        { rate: 0.58, pitch: 1.02, audioPlaybackRate: 0.72, isSingleLetter: true, rawLetter: ch },
        sessionId
      );

      if (sessionId !== this.activeSessionId) return;
      if (i < letters.length - 1) {
        await new Promise((res) => {
          this.activeTimer = setTimeout(() => {
            this.activeTimer = null;
            res();
          }, 680);
        });
      }
    }

    if (sessionId === this.activeSessionId) {
      this.speaking = false;
      this.onStateChange = null;
      if (onStateChange) onStateChange(false, -1);
    }
  }

  async speakWordByWord(words, { onStateChange = null } = {}) {
    const cleanWords = (words || [])
      .map((w) => String(w).replace(/[.,!?;:]+$/g, '').trim())
      .filter(Boolean);
    if (!this.canSpeak() || !cleanWords.length) return;
    this.stop();

    const sessionId = ++this.activeSessionId;
    this.speaking = true;
    this.onStateChange = onStateChange;

    await new Promise((r) => setTimeout(r, 80));
    if (sessionId !== this.activeSessionId) return;

    for (let i = 0; i < cleanWords.length; i++) {
      if (sessionId !== this.activeSessionId) return;
      if (onStateChange) onStateChange(true, i);

      await this.speakBestSegment(
        normalizeCaseForSpeech(cleanWords[i]),
        { rate: 0.8, pitch: 1.03, audioPlaybackRate: 0.86 },
        sessionId
      );

      if (sessionId !== this.activeSessionId) return;
      if (i < cleanWords.length - 1) {
        await new Promise((res) => {
          this.activeTimer = setTimeout(() => {
            this.activeTimer = null;
            res();
          }, 580);
        });
      }
    }

    if (sessionId === this.activeSessionId) {
      this.speaking = false;
      this.onStateChange = null;
      if (onStateChange) onStateChange(false, -1);
    }
  }
}

export const speechEngine = new SpeechEngine();
