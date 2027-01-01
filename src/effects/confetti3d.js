/**
 * Лагани 3Д систем конфета и звезданих честица на Canvas-у
 * Симулира 3Д ротацију (rx, ry, rz), перспективу, гравитацију и сјај.
 */

const COLORS = [
  '#FF6B57', '#FFB930', '#24C48E', '#3B9EFF',
  '#E85D9E', '#FFD34D', '#6CE0B8', '#7CC0FF'
];

class Confetti3D {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.rafId = null;
    this.lastTime = 0;
  }

  init(canvasEl) {
    this.canvas = canvasEl;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(window.innerWidth * dpr);
    this.canvas.height = Math.floor(window.innerHeight * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  burst({ x = window.innerWidth / 2, y = window.innerHeight * 0.35, count = 75, spread = 1 } = {}) {
    if (!this.canvas) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = (220 + Math.random() * 440) * spread;
      const shape = Math.random() < 0.25 ? 'star' : (Math.random() < 0.5 ? 'ribbon' : 'tile');
      this.particles.push({
        x,
        y,
        z: (Math.random() - 0.5) * 160,
        vx: Math.cos(angle) * speed * (0.65 + Math.random() * 0.6),
        vy: Math.sin(angle) * speed - (180 + Math.random() * 220),
        vz: (Math.random() - 0.5) * 180,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 12,
        vry: (Math.random() - 0.5) * 12,
        vrz: (Math.random() - 0.5) * 8,
        w: shape === 'ribbon' ? 14 : 11,
        h: shape === 'ribbon' ? 7 : 11,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape,
        life: 0,
        maxLife: 1.7 + Math.random() * 1.1
      });
    }
    this.startLoop();
  }

  celebrationRain() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.burst({ x: w * 0.25, y: h * 0.3, count: 55, spread: 1.05 });
    this.burst({ x: w * 0.75, y: h * 0.3, count: 55, spread: 1.05 });
    setTimeout(() => {
      this.burst({ x: w * 0.5, y: h * 0.24, count: 65, spread: 1.15 });
    }, 180);
  }

  sparkleAt(x, y, count = 24) {
    this.burst({ x, y, count, spread: 0.62 });
  }

  startLoop() {
    if (this.rafId) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.updateAndDraw(dt);
      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
        if (this.ctx) {
          this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  drawStar(ctx, radius) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      ctx.lineTo(Math.cos(outer) * radius, Math.sin(outer) * radius);
      ctx.lineTo(Math.cos(inner) * (radius * 0.45), Math.sin(inner) * (radius * 0.45));
    }
    ctx.closePath();
    ctx.fill();
  }

  updateAndDraw(dt) {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const gravity = 680;
    const drag = 0.985;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife || p.y > window.innerHeight + 60) {
        this.particles.splice(i, 1);
        continue;
      }

      p.vx *= drag;
      p.vy = p.vy * drag + gravity * dt;
      p.vz *= drag;

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      p.rx += p.vrx * dt;
      p.ry += p.vry * dt;
      p.rz += p.vrz * dt;

      const perspective = 450 / (450 + p.z);
      const scaleX = Math.cos(p.ry) * perspective;
      const scaleY = Math.cos(p.rx) * perspective;
      const alpha = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 2.2));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rz);
      ctx.scale(scaleX, scaleY);
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        this.drawStar(ctx, p.w * 0.72);
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
  }
}

export const confetti3d = new Confetti3D();
