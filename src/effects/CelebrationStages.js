import {
  playFireworkLaunch,
  playFireworkBurst,
  playGrandSalvoSound,
  playLanternReleaseCinematic,
  playWaterRippleSound
} from '../audio/UiSounds.js';

const FW_PALETTES = [
  { name: 'Imperial Gold', colors: ['#fff3c4', '#ffd35c', '#ff9b2e'] },
  { name: 'Vermilion Gold', colors: ['#ffe2b8', '#ff4c3d', '#ffcc52'] },
  { name: 'Peach & Jade', colors: ['#ffe6f0', '#ff7fb0', '#54e6be'] },
  { name: 'Rose Amber', colors: ['#fff0d8', '#ffa1c5', '#f5b841'] },
  { name: 'Starlight Jade', colors: ['#e8fff8', '#68efc7', '#ffd66b'] }
];

function hexToRgba(hex, alpha) {
  const c = hex.replace('#', '');
  const num = parseInt(c, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

// =====================================================================
// DEDICATED FULL-SCREEN FIREWORKS STAGE
// =====================================================================
export class FireworksStage {
  constructor(stageEl, canvasEl, { countEl, onOpen, onClose } = {}) {
    this.stageEl = stageEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.countEl = countEl || null;
    this.onOpen = onOpen || (() => {});
    this.onClose = onClose || (() => {});

    this.isOpen = false;
    this.rafId = 0;
    this.lastTime = 0;
    this.elapsed = 0;
    this.width = 1;
    this.height = 1;
    this.dpr = 1;
    this.burstCount = 0;

    this.stars = [];
    this.rockets = [];
    this.particles = [];
    this.flashes = [];
    this.autoTimer = 0;

    this._loop = this._loop.bind(this);
    this._onResize = this._onResize.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);

    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('resize', this._onResize);
  }

  _onResize() {
    if (!this.isOpen) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height * 0.76,
      r: 0.7 + Math.random() * 1.7,
      phase: Math.random() * Math.PI * 2,
      speed: 1.2 + Math.random() * 2.2
    }));
  }

  _onPointerDown(e) {
    if (!this.isOpen) return;
    const rect = this.canvas.getBoundingClientRect();
    const tx = e.clientX - rect.left;
    const ty = Math.min(this.height * 0.68, Math.max(72, e.clientY - rect.top));
    this.launchRocket(tx, ty);
  }

  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.burstCount = 0;
    this.rockets = [];
    this.particles = [];
    this.flashes = [];
    this.autoTimer = 1.6;
    this._updateCounter();

    this.stageEl.classList.add('is-open');
    this.stageEl.setAttribute('aria-hidden', 'false');
    this._onResize();
    this.onOpen();

    // Choreographed 5-rocket opening salvo
    const spread = [0.22, 0.36, 0.5, 0.64, 0.78];
    spread.forEach((sx, idx) => {
      setTimeout(() => {
        if (!this.isOpen) return;
        const tx = this.width * sx;
        const ty = this.height * (0.2 + (idx % 2) * 0.1 + Math.random() * 0.08);
        this.launchRocket(tx, ty, idx);
      }, idx * 260);
    });

    this.lastTime = 0;
    this.rafId = requestAnimationFrame(this._loop);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
    this.stageEl.classList.remove('is-open');
    this.stageEl.setAttribute('aria-hidden', 'true');
    this.onClose();
  }

  _updateCounter() {
    if (this.countEl) {
      this.countEl.textContent = `${this.burstCount} quả pháo hoa`;
    }
  }

  launchRocket(targetX, targetY, typeOverride = null) {
    const startX = targetX + (Math.random() - 0.5) * 90;
    const startY = this.height * 0.84;
    const palette = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    const burstType = typeOverride !== null ? typeOverride % 5 : Math.floor(Math.random() * 5);

    this.rockets.push({
      x: startX,
      y: startY,
      tx: targetX,
      ty: targetY,
      vx: (targetX - startX) * 1.18,
      vy: (targetY - startY) * 1.18,
      age: 0,
      duration: 0.72 + Math.random() * 0.22,
      palette,
      burstType,
      trail: []
    });
    playFireworkLaunch();
  }

  launchGrandSalvo() {
    if (!this.isOpen) return;
    playGrandSalvoSound();
    const xs = [0.18, 0.34, 0.5, 0.66, 0.82];
    xs.forEach((sx, idx) => {
      setTimeout(() => {
        if (!this.isOpen) return;
        this.launchRocket(
          this.width * sx + (Math.random() - 0.5) * 40,
          this.height * (0.18 + Math.random() * 0.19),
          idx
        );
      }, idx * 180);
    });
  }

  _spawnBurst(x, y, palette, burstType) {
    this.burstCount += 1;
    this._updateCounter();
    playFireworkBurst(0.28 + Math.random() * 0.08);

    this.flashes.push({
      x,
      y,
      color: palette.colors[1],
      radius: 170 + Math.random() * 90,
      alpha: 0.52
    });

    const addParticle = (vx, vy, color, size, life, drag, gravity, shimmer = false) => {
      this.particles.push({ x, y, vx, vy, color, size, life, maxLife: life, drag, gravity, shimmer, prevX: x, prevY: y });
    };

    if (burstType === 0) {
      // Golden Chrysanthemum
      const n = 110;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
        const sp = 140 + Math.random() * 145;
        addParticle(Math.cos(a) * sp, Math.sin(a) * sp, palette.colors[i % 3], 2.2 + Math.random() * 1.6, 1.55 + Math.random() * 0.65, 0.962, 78, true);
      }
    } else if (burstType === 1) {
      // Weeping Gold Willow
      const n = 96;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const sp = 95 + Math.random() * 130;
        const col = i % 3 === 0 ? '#fff2c2' : '#f7bf52';
        addParticle(Math.cos(a) * sp, Math.sin(a) * sp - 25, col, 2.0 + Math.random() * 1.4, 2.25 + Math.random() * 0.75, 0.948, 128, true);
      }
    } else if (burstType === 2) {
      // Double-Ring Crimson & Gold
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        addParticle(Math.cos(a) * 235, Math.sin(a) * 235, '#ff4d42', 2.8, 1.45 + Math.random() * 0.35, 0.965, 62, false);
      }
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        addParticle(Math.cos(a) * 125, Math.sin(a) * 125, '#ffd96e', 2.4, 1.25 + Math.random() * 0.3, 0.96, 54, true);
      }
    } else if (burstType === 3) {
      // Peach Blossom & Jade Peony
      const n = 105;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 60 + Math.random() * 210;
        const col = i % 2 === 0 ? '#ff85b3' : '#58ebc2';
        addParticle(Math.cos(a) * sp, Math.sin(a) * sp, col, 2.6 + Math.random() * 1.6, 1.5 + Math.random() * 0.6, 0.958, 72, true);
      }
    } else {
      // Golden Heart Burst
      const n = 92;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const sc = 11.5 + Math.random() * 1.6;
        addParticle(hx * sc, hy * sc, i % 3 === 0 ? '#fff0c8' : '#ff6b78', 2.7, 1.75 + Math.random() * 0.4, 0.962, 58, true);
      }
    }
  }

  _drawPagodaHorizon(ctx, waterY) {
    // Distant misty mountains + central Vietnamese pavilion silhouette
    ctx.save();
    ctx.fillStyle = '#090612';
    ctx.beginPath();
    ctx.moveTo(0, waterY);
    for (let x = 0; x <= this.width; x += 60) {
      const h = Math.sin(x * 0.008) * 26 + Math.cos(x * 0.019) * 14 + 34;
      ctx.lineTo(x, waterY - h);
    }
    ctx.lineTo(this.width, waterY);
    ctx.closePath();
    ctx.fill();

    // Central pavilion silhouette
    const cx = this.width * 0.5;
    ctx.fillStyle = '#0d0710';
    ctx.fillRect(cx - 54, waterY - 46, 108, 46);
    // Lower roof
    ctx.beginPath();
    ctx.moveTo(cx - 92, waterY - 44);
    ctx.quadraticCurveTo(cx, waterY - 82, cx + 92, waterY - 44);
    ctx.closePath();
    ctx.fill();
    // Upper roof
    ctx.beginPath();
    ctx.moveTo(cx - 58, waterY - 70);
    ctx.quadraticCurveTo(cx, waterY - 108, cx + 58, waterY - 70);
    ctx.closePath();
    ctx.fill();
    // Golden spire & warm window dots
    ctx.fillStyle = '#f5ca6e';
    ctx.fillRect(cx - 2, waterY - 118, 4, 20);
    ctx.fillStyle = 'rgba(255, 198, 92, 0.72)';
    [-30, 0, 30].forEach((dx) => {
      ctx.beginPath();
      ctx.arc(cx + dx, waterY - 22, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  _loop(now) {
    if (!this.isOpen) return;
    const dt = this.lastTime ? Math.min((now - this.lastTime) / 1000, 1 / 30) : 1 / 60;
    this.lastTime = now;
    this.elapsed += dt;

    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const waterY = H * 0.82;

    // Auto festive launch cadence
    this.autoTimer -= dt;
    if (this.autoTimer <= 0) {
      this.launchRocket(W * (0.16 + Math.random() * 0.68), H * (0.15 + Math.random() * 0.34));
      this.autoTimer = 1.05 + Math.random() * 0.75;
    }

    // Velvet sky backdrop with smooth trail persistence
    const skyGrad = ctx.createLinearGradient(0, 0, 0, waterY);
    skyGrad.addColorStop(0, 'rgba(6, 5, 18, 0.36)');
    skyGrad.addColorStop(0.65, 'rgba(22, 8, 24, 0.34)');
    skyGrad.addColorStop(1, 'rgba(54, 18, 24, 0.36)');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, waterY);

    // Twinkling starfield
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const a = 0.25 + 0.55 * (Math.sin(this.elapsed * s.speed + s.phase) * 0.5 + 0.5);
      ctx.fillStyle = `rgba(255, 242, 208, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Burst glow flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
      g.addColorStop(0, hexToRgba(f.color, f.alpha));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(f.x - f.radius, f.y - f.radius, f.radius * 2, f.radius * 2);
      f.alpha -= dt * 1.1;
      if (f.alpha <= 0) this.flashes.splice(i, 1);
    }

    // Ascending rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.age += dt;
      const t = Math.min(1, r.age / r.duration);
      const ease = 1 - Math.pow(1 - t, 2.2);
      r.x = r.tx - (r.vx * (1 - ease)) * 0.85;
      r.y = r.ty - (r.vy * (1 - ease)) * 0.85;
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();

      ctx.strokeStyle = 'rgba(255, 224, 148, 0.78)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      r.trail.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      ctx.fillStyle = '#fff3cf';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
      ctx.fill();

      if (t >= 1) {
        this._spawnBurst(r.tx, r.ty, r.palette, r.burstType);
        this.rockets.splice(i, 1);
      }
    }

    // Particles in sky
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      const d = Math.pow(p.drag, dt * 60);
      p.vx *= d;
      p.vy = p.vy * d + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const ratio = p.life / p.maxLife;
      const flicker = p.shimmer && ratio < 0.45 ? (0.45 + 0.55 * Math.sin(this.elapsed * 32 + i)) : 1;
      const alpha = Math.max(0, ratio * flicker);

      ctx.strokeStyle = hexToRgba(p.color, alpha * 0.85);
      ctx.lineWidth = p.size * ratio + 0.6;
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.fillStyle = hexToRgba('#fff7e0', alpha * 0.9);
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.8, p.size * ratio * 0.72), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Horizon pagoda silhouette
    this._drawPagodaHorizon(ctx, waterY);

    // Water reflection band (bottom 18%)
    const waterGrad = ctx.createLinearGradient(0, waterY, 0, H);
    waterGrad.addColorStop(0, '#190c18');
    waterGrad.addColorStop(1, '#07040c');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterY, W, H - waterY);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.particles.length; i += 2) {
      const p = this.particles[i];
      if (p.y > waterY) continue;
      const dist = waterY - p.y;
      const ry = waterY + dist * 0.24;
      if (ry > H) continue;
      const rx = p.x + Math.sin(this.elapsed * 4 + ry * 0.12) * 8;
      const ratio = (p.life / p.maxLife) * 0.24;
      ctx.fillStyle = hexToRgba(p.color, ratio);
      ctx.fillRect(rx - 6, ry, 12, 2.2);
    }
    ctx.restore();

    // Subtle water sheen line
    ctx.fillStyle = 'rgba(255, 212, 132, 0.18)';
    ctx.fillRect(0, waterY, W, 1.5);

    this.rafId = requestAnimationFrame(this._loop);
  }

  dispose() {
    this.close();
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('resize', this._onResize);
  }
}

// =====================================================================
// DEDICATED FULL-SCREEN MOONLIT LOTUS LANTERN (HOA ĐĂNG) STAGE
// =====================================================================
export class LanternStage {
  constructor(stageEl, canvasEl, { quoteEl, onOpen, onClose, onNewWish } = {}) {
    this.stageEl = stageEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.quoteEl = quoteEl || null;
    this.onOpen = onOpen || (() => {});
    this.onClose = onClose || (() => {});
    this.onNewWish = onNewWish || (() => {});

    this.isOpen = false;
    this.rafId = 0;
    this.lastTime = 0;
    this.elapsed = 0;
    this.width = 1;
    this.height = 1;
    this.dpr = 1;

    this.companions = [];
    this.heroLanterns = [];
    this.ripples = [];
    this.fireflies = [];

    this._loop = this._loop.bind(this);
    this._onResize = this._onResize.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);

    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('resize', this._onResize);
  }

  _onResize() {
    if (!this.isOpen) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const horizonY = this.height * 0.48;
    if (!this.companions.length) {
      this.companions = Array.from({ length: 26 }, (_, i) => {
        const depth = Math.random(); // 0 = far, 1 = near
        return {
          x: Math.random() * this.width,
          y: horizonY + 18 + depth * (this.height - horizonY - 60),
          depth,
          scale: 0.32 + depth * 0.72,
          speedX: (6 + depth * 14) * (i % 2 === 0 ? 1 : -0.65),
          phase: Math.random() * Math.PI * 2,
          tint: i % 3 === 0 ? '#ff9fb8' : i % 3 === 1 ? '#ffd670' : '#ffad78'
        };
      });
    }
    if (!this.fireflies.length) {
      this.fireflies = Array.from({ length: 42 }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 1 + Math.random() * 2.2,
        vy: 10 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2
      }));
    }
  }

  _onPointerDown(e) {
    if (!this.isOpen) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (y < this.height * 0.46) return;
    playWaterRippleSound();
    this.ripples.push({ x, y, r: 8, maxR: 130, alpha: 0.85, color: '#ffd982' });
    for (let i = 0; i < 8; i++) {
      this.fireflies.push({
        x: x + (Math.random() - 0.5) * 26,
        y,
        r: 1.4 + Math.random() * 1.8,
        vy: 28 + Math.random() * 35,
        phase: Math.random() * Math.PI * 2
      });
    }
    if (this.fireflies.length > 90) this.fireflies.splice(0, 8);
  }

  open(wishText = '') {
    const cleanWish = wishText.trim() || 'Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 an khang thịnh vượng, vạn sự như ý!';
    if (!this.isOpen) {
      this.isOpen = true;
      this.stageEl.classList.add('is-open');
      this.stageEl.setAttribute('aria-hidden', 'false');
      this._onResize();
      this.onOpen();
      this.lastTime = 0;
      this.rafId = requestAnimationFrame(this._loop);
    }
    this.releaseLantern(cleanWish, false);
  }

  releaseLantern(wishText, notify = true) {
    const clean = wishText.trim() || 'Chúc Thầy Hiếu một mùa xuân Đinh Mùi 2027 tràn ngập bình an!';
    if (this.quoteEl) {
      this.quoteEl.textContent = `“${clean}”`;
      this.quoteEl.classList.remove('is-pulsing');
      void this.quoteEl.offsetWidth;
      this.quoteEl.classList.add('is-pulsing');
    }

    const startX = this.width * (0.42 + Math.random() * 0.16);
    const targetY = this.height * (0.64 + Math.random() * 0.08);
    this.heroLanterns.push({
      x: startX,
      y: this.height * 0.34,
      targetY,
      startY: this.height * 0.34,
      age: 0,
      landed: false,
      scale: 1.45,
      driftX: (Math.random() - 0.5) * 16,
      phase: Math.random() * Math.PI * 2,
      tint: '#ffd670'
    });
    playLanternReleaseCinematic();
    if (notify) this.onNewWish(clean);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
    this.stageEl.classList.remove('is-open');
    this.stageEl.setAttribute('aria-hidden', 'true');
    this.onClose();
  }

  _drawLotusLantern(ctx, x, y, scale, tint, elapsed, phase, isHero = false) {
    ctx.save();
    ctx.translate(x, y);

    // Water reflection glow beneath lantern
    const refGrad = ctx.createRadialGradient(0, 14 * scale, 2, 0, 22 * scale, 52 * scale);
    refGrad.addColorStop(0, hexToRgba(tint, isHero ? 0.55 : 0.32));
    refGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = refGrad;
    ctx.beginPath();
    ctx.ellipse(0, 20 * scale, 56 * scale, 18 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft outer halo aura
    const auraR = (isHero ? 92 : 52) * scale;
    const aura = ctx.createRadialGradient(0, -4 * scale, 2, 0, -4 * scale, auraR);
    aura.addColorStop(0, hexToRgba('#fff3c4', isHero ? 0.52 : 0.3));
    aura.addColorStop(0.42, hexToRgba(tint, isHero ? 0.34 : 0.16));
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -4 * scale, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Green lily pad base
    ctx.fillStyle = '#143326';
    ctx.beginPath();
    ctx.ellipse(0, 6 * scale, 30 * scale, 9 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Back lotus petals
    for (let i = -3; i <= 3; i++) {
      ctx.save();
      ctx.rotate(i * 0.28);
      ctx.fillStyle = i % 2 === 0 ? hexToRgba(tint, 0.92) : hexToRgba('#ff8da8', 0.88);
      ctx.beginPath();
      ctx.moveTo(0, 5 * scale);
      ctx.quadraticCurveTo(-11 * scale, -12 * scale, 0, -25 * scale);
      ctx.quadraticCurveTo(11 * scale, -12 * scale, 0, 5 * scale);
      ctx.fill();
      ctx.restore();
    }

    // Front glowing petals
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.rotate(i * 0.22);
      ctx.fillStyle = '#ffeab8';
      ctx.beginPath();
      ctx.moveTo(0, 6 * scale);
      ctx.quadraticCurveTo(-9 * scale, -6 * scale, 0, -18 * scale);
      ctx.quadraticCurveTo(9 * scale, -6 * scale, 0, 6 * scale);
      ctx.fill();
      ctx.restore();
    }

    // Flickering candle flame
    const fl = 1 + Math.sin(elapsed * 9 + phase) * 0.16;
    ctx.fillStyle = '#fff9df';
    ctx.beginPath();
    ctx.ellipse(0, -10 * scale, 4.5 * scale * fl, 9 * scale * fl, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _loop(now) {
    if (!this.isOpen) return;
    const dt = this.lastTime ? Math.min((now - this.lastTime) / 1000, 1 / 30) : 1 / 60;
    this.lastTime = now;
    this.elapsed += dt;

    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const horizonY = H * 0.48;

    // Serene moonlit sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#070a1c');
    sky.addColorStop(0.55, '#1b1636');
    sky.addColorStop(1, '#3b1d32');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY);

    // Glowing full moon
    const moonX = W * 0.84;
    const moonY = H * 0.19;
    const mHalo = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 175);
    mHalo.addColorStop(0, 'rgba(255, 240, 200, 0.48)');
    mHalo.addColorStop(0.35, 'rgba(255, 206, 146, 0.18)');
    mHalo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff3d4';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
    ctx.fill();

    // Distant misty mountains
    ctx.fillStyle = '#120e24';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = 0; x <= W; x += 64) {
      const h = Math.sin(x * 0.0055 + 1.2) * 34 + Math.cos(x * 0.014) * 18 + 38;
      ctx.lineTo(x, horizonY - h);
    }
    ctx.lineTo(W, horizonY);
    ctx.closePath();
    ctx.fill();

    // River surface
    const river = ctx.createLinearGradient(0, horizonY, 0, H);
    river.addColorStop(0, '#241428');
    river.addColorStop(0.35, '#120d22');
    river.addColorStop(1, '#06050e');
    ctx.fillStyle = river;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Moon shimmering column across river
    for (let y = horizonY + 8; y < H; y += 12) {
      const t = (y - horizonY) / (H - horizonY);
      const rw = 26 + t * 90 + Math.sin(this.elapsed * 2.2 + y * 0.09) * 14;
      ctx.fillStyle = `rgba(255, 224, 158, ${(0.18 * (1 - t * 0.65)).toFixed(3)})`;
      ctx.fillRect(moonX - rw / 2, y, rw, 3);
    }

    // Expanding water ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.r += dt * 78;
      rp.alpha -= dt * 0.48;
      if (rp.alpha <= 0) {
        this.ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = hexToRgba(rp.color, rp.alpha);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Companion floating lanterns (sorted back-to-front by depth)
    this.companions.sort((a, b) => a.depth - b.depth);
    for (let i = 0; i < this.companions.length; i++) {
      const c = this.companions[i];
      c.x += c.speedX * dt;
      if (c.x > W + 70) c.x = -70;
      if (c.x < -70) c.x = W + 70;
      const bob = Math.sin(this.elapsed * 1.4 + c.phase) * 3.5;
      this._drawLotusLantern(ctx, c.x, c.y + bob, c.scale, c.tint, this.elapsed, c.phase, false);
    }

    // Hero descending/drifting wish lanterns
    for (let i = this.heroLanterns.length - 1; i >= 0; i--) {
      const h = this.heroLanterns[i];
      h.age += dt;
      if (!h.landed) {
        const t = Math.min(1, h.age / 0.85);
        const ease = 1 - Math.pow(1 - t, 3);
        h.y = h.startY + (h.targetY - h.startY) * ease;
        if (t >= 1) {
          h.landed = true;
          this.ripples.push({ x: h.x, y: h.y + 8, r: 12, maxR: 190, alpha: 0.92, color: '#ffdf88' });
          this.ripples.push({ x: h.x, y: h.y + 8, r: 2, maxR: 140, alpha: 0.72, color: '#ff9fb8' });
        }
      } else {
        h.x += h.driftX * dt;
        h.y = h.targetY + Math.sin(this.elapsed * 1.25 + h.phase) * 5;
        h.scale = Math.max(0.95, 1.45 - (h.age - 0.85) * 0.03);
      }
      this._drawLotusLantern(ctx, h.x, h.y, h.scale, h.tint, this.elapsed, h.phase, true);
      if (this.heroLanterns.length > 5 && i === 0 && h.age > 14) {
        this.heroLanterns.shift();
      }
    }

    // Rising golden fireflies
    for (let i = 0; i < this.fireflies.length; i++) {
      const ff = this.fireflies[i];
      ff.y -= ff.vy * dt;
      ff.x += Math.sin(this.elapsed * 1.6 + ff.phase) * 14 * dt;
      if (ff.y < -20) {
        ff.y = H + 15;
        ff.x = Math.random() * W;
      }
      const glow = 0.4 + 0.55 * (Math.sin(this.elapsed * 3.8 + ff.phase) * 0.5 + 0.5);
      ctx.fillStyle = `rgba(255, 228, 138, ${glow.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(ff.x, ff.y, ff.r, 0, Math.PI * 2);
      ctx.fill();
    }

    this.rafId = requestAnimationFrame(this._loop);
  }

  dispose() {
    this.close();
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('resize', this._onResize);
  }
}
