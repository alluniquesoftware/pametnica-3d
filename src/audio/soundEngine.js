/**
 * Web Audio API звучни синтесајзер (без екстерних аудио фајлова)
 * Генерише топле, веселе звукове маримбе/ксилофона за децу.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone({ freq = 440, duration = 0.14, type = 'sine', volume = 0.18, delay = 0, slideTo = null }) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone({ freq: 520, slideTo: 640, duration: 0.06, type: 'triangle', volume: 0.1 });
  }

  correct() {
    this.playTone({ freq: 523.25, duration: 0.12, type: 'triangle', volume: 0.18, delay: 0 });
    this.playTone({ freq: 659.25, duration: 0.18, type: 'triangle', volume: 0.18, delay: 0.08 });
  }

  bonus() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone({ freq, duration: 0.18, type: 'triangle', volume: 0.17, delay: i * 0.065 });
    });
  }

  wrong() {
    this.playTone({ freq: 240, slideTo: 155, duration: 0.22, type: 'sine', volume: 0.2 });
    this.playTone({ freq: 190, slideTo: 130, duration: 0.2, type: 'triangle', volume: 0.12, delay: 0.05 });
  }

  win() {
    const melody = [
      { f: 523.25, d: 0.14, t: 0 },
      { f: 659.25, d: 0.14, t: 0.11 },
      { f: 783.99, d: 0.14, t: 0.22 },
      { f: 1046.5, d: 0.34, t: 0.33 },
      { f: 783.99, d: 0.14, t: 0.5 },
      { f: 1046.5, d: 0.42, t: 0.62 }
    ];
    melody.forEach((n) => {
      this.playTone({ freq: n.f, duration: n.d, type: 'triangle', volume: 0.18, delay: n.t });
    });
  }

  hint() {
    this.playTone({ freq: 587.33, duration: 0.11, type: 'sine', volume: 0.14, delay: 0 });
    this.playTone({ freq: 880, duration: 0.16, type: 'triangle', volume: 0.14, delay: 0.08 });
  }

  levelUp() {
    const notes = [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((f, idx) => {
      this.playTone({ freq: f, duration: 0.2, type: 'triangle', volume: 0.17, delay: idx * 0.075 });
    });
  }
}

export const soundEngine = new SoundEngine();
