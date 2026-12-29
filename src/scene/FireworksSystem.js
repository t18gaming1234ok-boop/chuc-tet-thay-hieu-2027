import * as THREE from 'three';

const PALETTES = [
  [0xffd45c, 0xff8b2e, 0xfff3c4], // Imperial Gold
  [0xff4646, 0xffcf64, 0xff9e7d], // Vermilion & Gold
  [0xff7aa8, 0xffd570, 0xffe4ec], // Peach Blossom Rose
  [0x4ae6b8, 0xffd96c, 0xd8fff2]  // Jade & Amber
];

function createSparkTexture() {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,244,210,0.85)');
  g.addColorStop(0.65, 'rgba(255,190,100,0.22)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

export function createFireworksSystem(scene, { onLaunch, onBurst } = {}) {
  const sparkTex = createSparkTexture();
  const maxParticles = 2400;
  const positions = new Float32Array(maxParticles * 3);
  const colors = new Float32Array(maxParticles * 3);
  const vx = new Float32Array(maxParticles);
  const vy = new Float32Array(maxParticles);
  const vz = new Float32Array(maxParticles);
  const life = new Float32Array(maxParticles);
  const maxLife = new Float32Array(maxParticles);

  for (let i = 0; i < maxParticles; i++) {
    positions[i * 3 + 1] = -999;
    life[i] = 0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.42,
    map: sparkTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const points = new THREE.Points(geo, mat);
  points.name = 'fireworks-particles';
  scene.add(points);

  const flashLight = new THREE.PointLight(0xffcb78, 0, 42, 1.4);
  flashLight.position.set(0, 12, -10);
  scene.add(flashLight);

  const rockets = [];
  let cursor = 0;
  let autoTimer = 0;
  let autoEnabled = false;
  const tmpColor = new THREE.Color();

  function allocParticle() {
    const i = cursor;
    cursor = (cursor + 1) % maxParticles;
    return i;
  }

  function spawnBurst(origin, palette) {
    const count = 135;
    for (let k = 0; k < count; k++) {
      const i = allocParticle();
      const phi = Math.acos(1 - 2 * ((k + 0.5) / count));
      const theta = Math.PI * (1 + Math.sqrt(5)) * k + Math.random() * 0.18;
      const speed = 3.8 + Math.random() * 4.4;

      positions[i * 3] = origin.x;
      positions[i * 3 + 1] = origin.y;
      positions[i * 3 + 2] = origin.z;

      vx[i] = Math.sin(phi) * Math.cos(theta) * speed;
      vy[i] = Math.cos(phi) * speed * 0.95 + 0.6;
      vz[i] = Math.sin(phi) * Math.sin(theta) * speed;

      tmpColor.setHex(palette[k % palette.length]);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;

      const ml = 1.4 + Math.random() * 1.1;
      maxLife[i] = ml;
      life[i] = ml;
    }

    flashLight.color.setHex(palette[0]);
    flashLight.position.copy(origin);
    flashLight.intensity = 18;
    if (onBurst) onBurst();
  }

  function launchFirework(targetPos) {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const tx = targetPos ? targetPos.x : (Math.random() - 0.5) * 18;
    const ty = targetPos ? targetPos.y : 10.5 + Math.random() * 5.2;
    const tz = targetPos ? targetPos.z : -11.5 - Math.random() * 8.5;

    rockets.push({
      x: tx + (Math.random() - 0.5) * 2.5,
      y: 0.4,
      z: tz,
      targetY: ty,
      vx: (tx - (tx + (Math.random() - 0.5) * 2.5)) * 0.5,
      vy: 14.5 + Math.random() * 4.2,
      vz: 0,
      palette,
      trailAcc: 0
    });
    if (onLaunch) onLaunch();
  }

  function launchSalvo(count = 3) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = (i - (count - 1) / 2) * 6.5 + (Math.random() - 0.5) * 2.5;
        const y = 11.2 + Math.random() * 4.2;
        const z = -12.5 - Math.random() * 5.5;
        launchFirework(new THREE.Vector3(x, y, z));
      }, i * 320);
    }
  }

  function setAuto(enabled) {
    autoEnabled = Boolean(enabled);
  }

  function update(dt) {
    if (autoEnabled) {
      autoTimer -= dt;
      if (autoTimer <= 0) {
        launchFirework();
        autoTimer = 2.1 + Math.random() * 1.9;
      }
    }

    // Update ascending rockets
    for (let r = rockets.length - 1; r >= 0; r--) {
      const rk = rockets[r];
      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;
      rk.vy *= 0.985;
      rk.trailAcc += dt;

      if (rk.trailAcc > 0.024) {
        rk.trailAcc = 0;
        const ti = allocParticle();
        positions[ti * 3] = rk.x;
        positions[ti * 3 + 1] = rk.y;
        positions[ti * 3 + 2] = rk.z;
        vx[ti] = (Math.random() - 0.5) * 0.5;
        vy[ti] = -1.2;
        vz[ti] = (Math.random() - 0.5) * 0.5;
        colors[ti * 3] = 1.0;
        colors[ti * 3 + 1] = 0.85;
        colors[ti * 3 + 2] = 0.45;
        maxLife[ti] = 0.36;
        life[ti] = 0.36;
      }

      if (rk.y >= rk.targetY || rk.vy < 2.5) {
        spawnBurst(new THREE.Vector3(rk.x, rk.y, rk.z), rk.palette);
        rockets.splice(r, 1);
      }
    }

    // Update burst sparks with gravity & drag
    for (let i = 0; i < maxParticles; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) {
        positions[i * 3 + 1] = -999;
        continue;
      }
      const drag = Math.pow(0.28, dt);
      vx[i] *= drag;
      vy[i] = vy[i] * drag - 2.65 * dt;
      vz[i] *= drag;

      positions[i * 3] += vx[i] * dt;
      positions[i * 3 + 1] += vy[i] * dt;
      positions[i * 3 + 2] += vz[i] * dt;

      const fade = life[i] / maxLife[i];
      if (fade < 0.4) {
        const s = 0.9;
        colors[i * 3] *= s;
        colors[i * 3 + 1] *= s;
        colors[i * 3 + 2] *= s;
      }
    }

    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;

    flashLight.intensity = Math.max(0, flashLight.intensity - dt * 28);
  }

  function dispose() {
    sparkTex.dispose();
    geo.dispose();
    mat.dispose();
  }

  return { launchFirework, launchSalvo, setAuto, update, dispose };
}
