import * as THREE from 'three';

function createSoftGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 232, 168, 1.0)');
  g.addColorStop(0.28, 'rgba(255, 168, 68, 0.72)');
  g.addColorStop(0.62, 'rgba(218, 64, 32, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWaterRippleTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const nx = Math.cos(u * 3 + Math.sin(v * 2)) * 0.4 + Math.cos(u * 7 - v * 5) * 0.2;
      const ny = Math.sin(v * 4 + Math.cos(u * 3)) * 0.4 + Math.sin(v * 6 + u * 4) * 0.2;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.floor((nx * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor((ny * 0.5 + 0.5) * 255);
      img.data[idx + 2] = 235;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
}

function createLacquerFloorTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#251412';
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric octagonal lotus medallion pattern
  ctx.save();
  ctx.translate(size / 2, size / 2);
  const rings = [240, 210, 155, 100, 48];
  rings.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? 'rgba(214, 168, 76, 0.48)' : 'rgba(138, 32, 26, 0.6)';
    ctx.lineWidth = idx === 0 ? 6 : 3;
    ctx.stroke();
  });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(48, 0);
    ctx.quadraticCurveTo(100, 22, 155, 0);
    ctx.quadraticCurveTo(100, -22, 48, 0);
    ctx.strokeStyle = 'rgba(214, 168, 76, 0.25)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createTileRoofTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#331215';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 32) {
    for (let x = 0; x < size; x += 24) {
      const grad = ctx.createLinearGradient(x, y, x + 24, y);
      grad.addColorStop(0, '#1e080a');
      grad.addColorStop(0.45, '#6e1918');
      grad.addColorStop(0.75, '#4b1113');
      grad.addColorStop(1, '#1a0608');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, 22, 30);
      ctx.fillStyle = 'rgba(232, 180, 86, 0.16)';
      ctx.fillRect(x, y + 27, 22, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLotusLantern(glowTex, scale = 1, tint = 0xffc878) {
  const g = new THREE.Group();
  const petalGeo = new THREE.ConeGeometry(0.11 * scale, 0.24 * scale, 4, 1);
  petalGeo.translate(0, 0.08 * scale, 0);
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xffd2d8,
    emissive: tint,
    emissiveIntensity: 0.78,
    roughness: 0.42,
    metalness: 0.05
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p = new THREE.Mesh(petalGeo, petalMat);
    p.rotation.y = a;
    p.rotation.z = -1.08;
    p.position.set(Math.cos(a) * 0.1 * scale, 0.03 * scale, Math.sin(a) * 0.1 * scale);
    g.add(p);
  }
  const padGeo = new THREE.CylinderGeometry(0.28 * scale, 0.26 * scale, 0.025 * scale, 12);
  const padMat = new THREE.MeshStandardMaterial({ color: 0x1e4028, roughness: 0.72, metalness: 0.05 });
  const pad = new THREE.Mesh(padGeo, padMat);
  g.add(pad);

  const flameMat = new THREE.MeshBasicMaterial({ color: 0xfff1bd });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.068 * scale, 10, 10), flameMat);
  flame.position.y = 0.11 * scale;
  g.add(flame);

  const spriteMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: tint,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const glow = new THREE.Sprite(spriteMat);
  glow.scale.set(1.15 * scale, 1.15 * scale, 1);
  glow.position.y = 0.14 * scale;
  g.add(glow);

  g.userData.flameMat = flameMat;
  g.userData.petalMat = petalMat;
  g.userData.spriteMat = spriteMat;
  return g;
}

export function buildPavilionWorld(scene, renderer, textureLoader, initialMood) {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
  const glowTex = createSoftGlowTexture();
  const waterNormal = createWaterRippleTexture();
  const lacquerFloorTex = createLacquerFloorTexture();
  const roofTileTex = createTileRoofTexture();

  const world = new THREE.Group();
  world.name = 'imperial-tet-courtyard';
  scene.add(world);

  // Shared luxury PBR materials
  const matVermilion = new THREE.MeshStandardMaterial({
    color: 0x8f1a18,
    roughness: 0.28,
    metalness: 0.12
  });
  const matDarkLacquer = new THREE.MeshStandardMaterial({
    color: 0x220d0e,
    roughness: 0.22,
    metalness: 0.2
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xe8bc64,
    roughness: 0.24,
    metalness: 0.88,
    emissive: 0x573409,
    emissiveIntensity: 0.18
  });
  const matStone = new THREE.MeshStandardMaterial({
    color: 0x3b3332,
    roughness: 0.82,
    metalness: 0.08
  });
  const matRoof = new THREE.MeshStandardMaterial({
    map: roofTileTex,
    roughness: 0.42,
    metalness: 0.18
  });

  // 1. Reflective Lotus Pond
  const waterGeo = new THREE.CircleGeometry(46, 64);
  const waterMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialMood.waterDeep),
    roughness: 0.12,
    metalness: 0.72,
    normalMap: waterNormal,
    normalScale: new THREE.Vector2(0.22, 0.22),
    emissive: new THREE.Color(initialMood.waterTint),
    emissiveIntensity: 0.06
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0;
  water.receiveShadow = true;
  water.name = 'lotus-pond';
  world.add(water);

  // Subtle decorative lotus pads ring in the foreground water
  const padGeo = new THREE.CylinderGeometry(0.42, 0.38, 0.03, 14);
  const padMat = new THREE.MeshStandardMaterial({ color: 0x183824, roughness: 0.7, metalness: 0.05 });
  const padCount = 24;
  const padMesh = new THREE.InstancedMesh(padGeo, padMat, padCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < padCount; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const angle = side * (0.45 + (i / padCount) * 2.1);
    const rad = 8.4 + ((i * 37) % 10) * 0.95;
    dummy.position.set(Math.sin(angle) * rad, 0.015, -1.5 + Math.cos(angle) * rad);
    dummy.scale.setScalar(0.75 + (i % 4) * 0.28);
    dummy.rotation.y = i * 1.1;
    dummy.updateMatrix();
    padMesh.setMatrixAt(i, dummy.matrix);
  }
  world.add(padMesh);

  // 2. Elevated Octagonal Pavilion Courtyard Island
  const pavCenter = new THREE.Vector3(0, 0, -2.5);
  const pavGroup = new THREE.Group();
  pavGroup.position.copy(pavCenter);
  world.add(pavGroup);

  // Lower stone foundation submerged into pond
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(7.9, 8.5, 0.56, 8), matStone);
  base1.position.y = 0.24;
  base1.rotation.y = Math.PI / 8;
  base1.receiveShadow = true;
  pavGroup.add(base1);

  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.15, 0.42, 8), matDarkLacquer);
  base2.position.y = 0.65;
  base2.rotation.y = Math.PI / 8;
  base2.receiveShadow = true;
  pavGroup.add(base2);

  // Gold plinth trim
  const trimRing = new THREE.Mesh(new THREE.TorusGeometry(6.75, 0.055, 8, 8), matGold);
  trimRing.rotation.x = Math.PI / 2;
  trimRing.rotation.z = Math.PI / 8;
  trimRing.position.y = 0.85;
  pavGroup.add(trimRing);

  // Lacquered medallion floor
  const floorMat = new THREE.MeshStandardMaterial({
    map: lacquerFloorTex,
    roughness: 0.26,
    metalness: 0.35
  });
  const floorMesh = new THREE.Mesh(new THREE.CylinderGeometry(6.25, 6.25, 0.06, 32), floorMat);
  floorMesh.position.y = 0.85;
  floorMesh.receiveShadow = true;
  pavGroup.add(floorMesh);

  // 8 Vermilion Lacquer Pillars (offset by 22.5° so front opening stays wide open!)
  const pillarRadius = 4.95;
  const pillarH = 4.35;
  const pillarGeo = new THREE.CylinderGeometry(0.19, 0.23, pillarH, 16);
  const footGeo = new THREE.CylinderGeometry(0.29, 0.32, 0.24, 16);
  const ringGeo = new THREE.TorusGeometry(0.215, 0.032, 10, 18);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(angle) * pillarRadius;
    const pz = Math.sin(angle) * pillarRadius;

    const p = new THREE.Mesh(pillarGeo, matVermilion);
    p.position.set(px, 0.86 + pillarH / 2, pz);
    p.castShadow = true;
    p.receiveShadow = true;
    pavGroup.add(p);

    const foot = new THREE.Mesh(footGeo, matStone);
    foot.position.set(px, 0.96, pz);
    pavGroup.add(foot);

    const r1 = new THREE.Mesh(ringGeo, matGold);
    r1.rotation.x = Math.PI / 2;
    r1.position.set(px, 1.32, pz);
    pavGroup.add(r1);

    const r2 = new THREE.Mesh(ringGeo, matGold);
    r2.rotation.x = Math.PI / 2;
    r2.position.set(px, 4.9, pz);
    pavGroup.add(r2);

    // Balustrade rail between adjacent pillars EXCEPT front entrance (i === 1 -> i === 2 spans +Z)
    if (i !== 1) {
      const nextAngle = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8;
      const nx = Math.cos(nextAngle) * pillarRadius;
      const nz = Math.sin(nextAngle) * pillarRadius;
      const mx = (px + nx) * 0.5;
      const mz = (pz + nz) * 0.5;
      const segLen = Math.hypot(nx - px, nz - pz) - 0.3;
      const rotY = -Math.atan2(nz - pz, nx - px);

      const topRail = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.1, 0.16), matVermilion);
      topRail.position.set(mx, 1.56, mz);
      topRail.rotation.y = rotY;
      pavGroup.add(topRail);

      const botRail = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.12, 0.18), matDarkLacquer);
      botRail.position.set(mx, 1.02, mz);
      botRail.rotation.y = rotY;
      pavGroup.add(botRail);

      const goldBar = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.035, 0.05), matGold);
      goldBar.position.set(mx, 1.32, mz);
      goldBar.rotation.y = rotY;
      pavGroup.add(goldBar);
    }
  }

  // Ornate octagonal cornice beam ring
  const beamRing = new THREE.Mesh(new THREE.TorusGeometry(4.95, 0.22, 8, 8), matDarkLacquer);
  beamRing.rotation.x = Math.PI / 2;
  beamRing.rotation.z = Math.PI / 8;
  beamRing.position.y = 5.18;
  pavGroup.add(beamRing);

  const goldFrieze = new THREE.Mesh(new THREE.TorusGeometry(5.12, 0.06, 8, 8), matGold);
  goldFrieze.rotation.x = Math.PI / 2;
  goldFrieze.rotation.z = Math.PI / 8;
  goldFrieze.position.y = 5.04;
  pavGroup.add(goldFrieze);

  // Double-tiered upturned Imperial Vietnamese Roof
  const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(7.9, 2.25, 8, 1, false), matRoof);
  lowerRoof.position.y = 6.18;
  lowerRoof.rotation.y = Math.PI / 8;
  lowerRoof.castShadow = true;
  pavGroup.add(lowerRoof);

  // Glowing warm ceiling soffit underneath lower roof
  const soffitMat = new THREE.MeshBasicMaterial({ color: 0xffb368, transparent: true, opacity: 0.22 });
  const soffit = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.08, 8), soffitMat);
  soffit.position.y = 5.12;
  soffit.rotation.y = Math.PI / 8;
  pavGroup.add(soffit);

  // Upper neck & second roof tier
  const upperDrum = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.45, 1.15, 8), matVermilion);
  upperDrum.position.y = 7.12;
  upperDrum.rotation.y = Math.PI / 8;
  pavGroup.add(upperDrum);

  const upperGoldRing = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.055, 8, 8), matGold);
  upperGoldRing.rotation.x = Math.PI / 2;
  upperGoldRing.rotation.z = Math.PI / 8;
  upperGoldRing.position.y = 7.52;
  pavGroup.add(upperGoldRing);

  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(5.15, 2.15, 8, 1, false), matRoof);
  upperRoof.position.y = 8.48;
  upperRoof.rotation.y = Math.PI / 8;
  upperRoof.castShadow = true;
  pavGroup.add(upperRoof);

  // Upturned gilded roof ridge fins on all 8 corners
  const tipGeo = new THREE.ConeGeometry(0.11, 0.72, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const tip = new THREE.Mesh(tipGeo, matGold);
    tip.position.set(Math.cos(a) * 7.65, 5.28, Math.sin(a) * 7.65);
    tip.rotation.z = -Math.cos(a) * 0.65;
    tip.rotation.x = Math.sin(a) * 0.65;
    pavGroup.add(tip);

    const utip = new THREE.Mesh(tipGeo, matGold);
    utip.scale.setScalar(0.8);
    utip.position.set(Math.cos(a) * 4.95, 7.65, Math.sin(a) * 4.95);
    utip.rotation.z = -Math.cos(a) * 0.62;
    utip.rotation.x = Math.sin(a) * 0.62;
    pavGroup.add(utip);
  }

  // Golden Lotus Roof Finial
  const finialBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.56, 0.52, 12), matGold);
  finialBase.position.y = 9.65;
  pavGroup.add(finialBase);
  const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), matGold);
  finialOrb.position.y = 10.12;
  pavGroup.add(finialOrb);
  const finialSpire = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 10), matGold);
  finialSpire.position.y = 10.72;
  pavGroup.add(finialSpire);

  // 3. Curved Vermilion Timber Bridge across foreground pond (z: 4.5 -> 12.6)
  const bridgeGroup = new THREE.Group();
  bridgeGroup.name = 'vermilion-bridge';
  world.add(bridgeGroup);

  const deckSegments = 18;
  const zStart = 4.45;
  const zEnd = 12.9;
  for (let i = 0; i <= deckSegments; i++) {
    const t = i / deckSegments;
    const z = THREE.MathUtils.lerp(zStart, zEnd, t);
    const arch = Math.sin(t * Math.PI) * 0.68;
    const baseSlope = THREE.MathUtils.lerp(0.82, 0.25, t);
    const y = baseSlope + arch;

    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(2.75, 0.14, 0.54),
      i % 2 === 0 ? matDarkLacquer : matStone
    );
    plank.position.set(0, y, z);
    plank.receiveShadow = true;
    bridgeGroup.add(plank);

    if (i % 3 === 0) {
      [-1.32, 1.32].forEach((sideX) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.92, 10), matVermilion);
        post.position.set(sideX, y + 0.45, z);
        bridgeGroup.add(post);

        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), matGold);
        cap.position.set(sideX, y + 0.94, z);
        bridgeGroup.add(cap);
      });
    }
  }

  // Smooth curved bridge handrails
  [-1.32, 1.32].forEach((sideX) => {
    const railPts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const z = THREE.MathUtils.lerp(zStart, zEnd, t);
      const y = THREE.MathUtils.lerp(0.82, 0.25, t) + Math.sin(t * Math.PI) * 0.68 + 0.84;
      railPts.push(new THREE.Vector3(sideX, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(railPts);
    const railMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.055, 8, false), matVermilion);
    bridgeGroup.add(railMesh);
  });

  // 4. Centerpiece: Thầy Hiếu Hero Portrait Shrine Frame
  const portraitGroup = new THREE.Group();
  portraitGroup.name = 'thay-hieu-shrine';
  portraitGroup.position.set(0, 2.95, -3.1);
  portraitGroup.rotation.x = -0.025;
  world.add(portraitGroup);

  // Pedestal stand
  const shrineStand = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.48, 0.72), matDarkLacquer);
  shrineStand.position.set(0, -1.85, 0);
  portraitGroup.add(shrineStand);
  const standTrim = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.07, 0.76), matGold);
  standTrim.position.set(0, -1.61, 0);
  portraitGroup.add(standTrim);

  // Outer carved gold frame + inner dark lacquer mat
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(3.12, 2.42, 0.16), matGold);
  portraitGroup.add(frameOuter);
  const frameMat = new THREE.Mesh(new THREE.BoxGeometry(2.86, 2.18, 0.19), matDarkLacquer);
  portraitGroup.add(frameMat);
  const frameInnerGold = new THREE.Mesh(new THREE.BoxGeometry(2.74, 2.06, 0.205), matGold);
  portraitGroup.add(frameInnerGold);

  const portraitTex = textureLoader.load('./images/thay-hieu.jpg', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.needsUpdate = true;
  });
  portraitTex.colorSpace = THREE.SRGBColorSpace;
  portraitTex.anisotropy = maxAniso;

  const portraitPlaneMat = new THREE.MeshStandardMaterial({
    map: portraitTex,
    roughness: 0.34,
    metalness: 0.04,
    emissive: 0xffffff,
    emissiveMap: portraitTex,
    emissiveIntensity: 0.16
  });
  const portraitPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 1.98), portraitPlaneMat);
  portraitPlane.position.z = 0.11;
  portraitGroup.add(portraitPlane);

  // Glowing halo ring & warm shrine spotlight
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.028, 12, 64), matGold);
  haloRing.position.set(0, 0.08, -0.18);
  portraitGroup.add(haloRing);

  const shrineSpot = new THREE.PointLight(0xffdca0, 4.6, 8.5, 1.6);
  shrineSpot.position.set(0, 1.65, 2.0);
  portraitGroup.add(shrineSpot);

  // 5. Left Artwork Display: Crimson Silk Scroll (tet-calligraphy-phuc-loc.png fallback to stylized canvas if missing)
  const scrollGroup = new THREE.Group();
  scrollGroup.name = 'spring-scroll-alcove';
  scrollGroup.position.set(-4.35, 3.05, 1.15);
  scrollGroup.rotation.y = 0.62;
  world.add(scrollGroup);

  const scrollStand = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 0.88, 16), matDarkLacquer);
  scrollStand.position.y = -1.78;
  scrollGroup.add(scrollStand);

  const createProceduralScrollTex = () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 684;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0, '#7c1012');
    g.addColorStop(0.5, '#9d1818');
    g.addColorStop(1, '#580a0c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);

    // Gold leaf border & flecks
    ctx.strokeStyle = 'rgba(242, 198, 96, 0.85)';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, c.width - 48, c.height - 48);
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, c.width - 76, c.height - 76);

    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(246, 206, 112, ${0.18 + Math.random() * 0.45})`;
      ctx.fillRect(Math.random() * c.width, Math.random() * c.height, 2 + Math.random() * 5, 2 + Math.random() * 5);
    }

    // Golden apricot branch motif
    ctx.strokeStyle = '#3a1a0e';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(40, 560);
    ctx.quadraticCurveTo(210, 420, 415, 210);
    ctx.stroke();

    const blossoms = [
      [150, 465, 20], [220, 405, 24], [285, 345, 19],
      [340, 275, 26], [395, 225, 21], [240, 290, 18], [320, 410, 17]
    ];
    blossoms.forEach(([bx, by, br]) => {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.fillStyle = '#f8d06b';
        ctx.beginPath();
        ctx.arc(bx + Math.cos(a) * br * 0.55, by + Math.sin(a) * br * 0.55, br * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#8b1e16';
      ctx.beginPath();
      ctx.arc(bx, by, br * 0.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stylized Vietnamese New Year blessing text
    ctx.fillStyle = '#f6ce74';
    ctx.textAlign = 'center';
    ctx.font = 'bold 124px Georgia, serif';
    ctx.fillText('PHÚC', c.width / 2, 235);
    ctx.font = '600 44px Georgia, serif';
    ctx.fillText('LỘC · THỌ', c.width / 2, 308);
    ctx.font = 'italic 32px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 232, 178, 0.92)';
    ctx.fillText('Xuân Đinh Mùi 2027', c.width / 2, 576);
    ctx.fillText('Kính Chúc Thầy Hiếu', c.width / 2, 620);

    // Red auspicious seal
    ctx.fillStyle = '#c82b24';
    ctx.fillRect(390, 480, 56, 56);
    ctx.strokeStyle = '#f8d078';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(394, 484, 48, 48);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  };

  const scrollTex = createProceduralScrollTex();
  const scrollMat = new THREE.MeshStandardMaterial({
    map: scrollTex,
    roughness: 0.45,
    metalness: 0.14,
    emissive: 0xffd088,
    emissiveMap: scrollTex,
    emissiveIntensity: 0.22
  });
  const scrollPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.34), scrollMat);
  scrollGroup.add(scrollPanel);

  // Back of scroll + top/bottom wooden roller dowels
  const scrollBack = new THREE.Mesh(new THREE.BoxGeometry(1.88, 2.42, 0.06), matDarkLacquer);
  scrollBack.position.z = -0.04;
  scrollGroup.add(scrollBack);

  [-1.22, 1.22].forEach((ry) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.25, 14), matDarkLacquer);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, ry, 0.02);
    scrollGroup.add(rod);
    [-1.16, 1.16].forEach((ex) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.14, 14), matGold);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(ex, ry, 0.02);
      scrollGroup.add(cap);
    });
  });

  // 6. Right Courtyard Monument: Rotating Gilded Đinh Mùi 2027 Zodiac Medallion
  const zodiacGroup = new THREE.Group();
  zodiacGroup.name = 'dinh-mui-monument';
  zodiacGroup.position.set(4.55, 2.75, 1.25);
  zodiacGroup.rotation.y = -0.58;
  world.add(zodiacGroup);

  const zodiacBase = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.96, 1.35, 12), matDarkLacquer);
  zodiacBase.position.y = -1.65;
  zodiacGroup.add(zodiacBase);
  const zBaseRing = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.045, 10, 24), matGold);
  zBaseRing.rotation.x = Math.PI / 2;
  zBaseRing.position.y = -0.98;
  zodiacGroup.add(zBaseRing);

  const armillaryOuter = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.048, 12, 64), matGold);
  zodiacGroup.add(armillaryOuter);
  const armillaryInner = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.032, 12, 64), matGold);
  zodiacGroup.add(armillaryInner);

  const emblemTex = textureLoader.load('./images/tet-dinh-mui-2027-emblem.jpg');
  emblemTex.colorSpace = THREE.SRGBColorSpace;
  emblemTex.anisotropy = maxAniso;

  const emblemDiskMat = new THREE.MeshStandardMaterial({
    map: emblemTex,
    roughness: 0.28,
    metalness: 0.22,
    emissive: 0xffc668,
    emissiveMap: emblemTex,
    emissiveIntensity: 0.24
  });
  const emblemDisk = new THREE.Mesh(new THREE.CircleGeometry(1.06, 48), emblemDiskMat);
  emblemDisk.position.z = 0.02;
  zodiacGroup.add(emblemDisk);

  const emblemBack = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.08, 48), matDarkLacquer);
  emblemBack.rotation.x = Math.PI / 2;
  emblemBack.position.z = -0.03;
  zodiacGroup.add(emblemBack);

  const zodiacLight = new THREE.PointLight(0xffcb75, 2.8, 6.5, 1.8);
  zodiacLight.position.set(0, 0.9, 1.5);
  zodiacGroup.add(zodiacLight);

  // 7. Rear Backlit Screen displaying tet-lixi-prosperity.jpg
  const rearGroup = new THREE.Group();
  rearGroup.name = 'rear-tet-screen';
  rearGroup.position.set(0, 2.85, -7.15);
  world.add(rearGroup);

  const rearFrame = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.15, 0.14), matDarkLacquer);
  rearGroup.add(rearFrame);
  const rearGold = new THREE.Mesh(new THREE.BoxGeometry(4.02, 2.98, 0.16), matGold);
  rearGroup.add(rearGold);

  const rearTex = textureLoader.load('./images/tet-lixi-prosperity.jpg');
  rearTex.colorSpace = THREE.SRGBColorSpace;
  rearTex.anisotropy = maxAniso;
  const rearMat = new THREE.MeshStandardMaterial({
    map: rearTex,
    roughness: 0.45,
    emissive: 0xffd092,
    emissiveMap: rearTex,
    emissiveIntensity: 0.2
  });
  const rearImg = new THREE.Mesh(new THREE.PlaneGeometry(3.84, 2.82), rearMat);
  rearImg.position.z = 0.095;
  rearGroup.add(rearImg);

  // 8. Floating Hoa Đăng Lotus Lanterns across the pond
  const lotusGroup = new THREE.Group();
  lotusGroup.name = 'hoa-dang-lanterns';
  world.add(lotusGroup);

  const floatingLanterns = [];
  const tints = [0xffc46b, 0xff8ea2, 0xffe096, 0xff9b66];

  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2 + (Math.sin(i * 4.3) * 0.15);
    const radius = 9.4 + (i % 5) * 2.55 + (Math.cos(i * 2.7) * 0.65);
    const lx = Math.sin(angle) * radius;
    const lz = -1.6 + Math.cos(angle) * radius;
    // Keep bridge corridor clear
    if (Math.abs(lx) < 2.25 && lz > 3.2 && lz < 14.2) continue;

    const l = makeLotusLantern(glowTex, 0.92 + (i % 3) * 0.24, tints[i % tints.length]);
    l.position.set(lx, 0.03, lz);
    l.userData.baseX = lx;
    l.userData.baseZ = lz;
    l.userData.phase = i * 0.87;
    l.userData.driftAmp = 0.35 + (i % 3) * 0.15;
    l.userData.speed = 0.32 + (i % 4) * 0.08;
    lotusGroup.add(l);
    floatingLanterns.push(l);
  }

  function addCustomLantern() {
    const l = makeLotusLantern(glowTex, 1.48, 0xffd86e);
    const side = Math.random() > 0.5 ? 1 : -1;
    const startX = side * (1.8 + Math.random() * 1.4);
    const startZ = 10.6 + Math.random() * 1.8;
    l.position.set(startX, 0.55, startZ);
    l.userData.baseX = startX + side * (2.6 + Math.random() * 2.8);
    l.userData.baseZ = 5.5 + Math.random() * 5.2;
    l.userData.phase = Math.random() * Math.PI * 2;
    l.userData.driftAmp = 0.45;
    l.userData.speed = 0.42;
    l.userData.spawning = 1.0;
    l.userData.startPos = new THREE.Vector3(startX, 0.72, startZ);
    lotusGroup.add(l);
    floatingLanterns.push(l);
    return l;
  }

  // Expose method to swap scroll texture if a high-res artwork is added later
  function setScrollTexture(url) {
    textureLoader.load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      scrollMat.map = tex;
      scrollMat.emissiveMap = tex;
      scrollMat.needsUpdate = true;
    });
  }

  const cA = new THREE.Color();
  const cB = new THREE.Color();

  function applyMoodBlend(moodA, moodB, u) {
    cA.setHex(moodA.waterDeep);
    cB.setHex(moodB.waterDeep);
    waterMat.color.lerpColors(cA, cB, u);

    cA.setHex(moodA.waterTint);
    cB.setHex(moodB.waterTint);
    waterMat.emissive.lerpColors(cA, cB, u);

    const ls = THREE.MathUtils.lerp(moodA.lanternScale, moodB.lanternScale, u);
    shrineSpot.intensity = 3.8 * ls;
    zodiacLight.intensity = 2.4 * ls;
    soffitMat.opacity = THREE.MathUtils.clamp(0.16 * ls, 0.1, 0.34);

    for (let i = 0; i < floatingLanterns.length; i++) {
      const f = floatingLanterns[i];
      if (f.userData.petalMat) f.userData.petalMat.emissiveIntensity = 0.65 * ls;
      if (f.userData.spriteMat) f.userData.spriteMat.opacity = THREE.MathUtils.clamp(0.6 * ls, 0.42, 0.92);
    }
  }

  function update(elapsed, dt) {
    // Gentle animated water ripples
    waterNormal.offset.x += dt * 0.018;
    waterNormal.offset.y += dt * 0.012;

    // Subtle shrine halo breathing
    haloRing.rotation.z = elapsed * 0.08;
    armillaryOuter.rotation.x = Math.sin(elapsed * 0.35) * 0.45;
    armillaryOuter.rotation.y = elapsed * 0.28;
    armillaryInner.rotation.x = -elapsed * 0.24;
    armillaryInner.rotation.z = elapsed * 0.18;

    // Animate drifting Hoa Đăng lotus lanterns
    for (let i = 0; i < floatingLanterns.length; i++) {
      const l = floatingLanterns[i];
      const d = l.userData;
      if (d.spawning && d.spawning > 0) {
        d.spawning = Math.max(0, d.spawning - dt * 0.42);
        const ease = 1 - Math.pow(d.spawning, 3);
        l.position.x = THREE.MathUtils.lerp(d.startPos.x, d.baseX, ease);
        l.position.z = THREE.MathUtils.lerp(d.startPos.z, d.baseZ, ease);
        l.position.y = THREE.MathUtils.lerp(0.75, 0.03, ease) + Math.sin(elapsed * 3) * 0.02;
      } else {
        l.position.x = d.baseX + Math.sin(elapsed * d.speed + d.phase) * d.driftAmp;
        l.position.z = d.baseZ + Math.cos(elapsed * d.speed * 0.8 + d.phase) * d.driftAmp;
        l.position.y = 0.03 + Math.sin(elapsed * 1.45 + d.phase) * 0.028;
      }
      l.rotation.y = Math.sin(elapsed * 0.5 + d.phase) * 0.2;
    }
  }

  function dispose() {
    glowTex.dispose();
    waterNormal.dispose();
    lacquerFloorTex.dispose();
    roofTileTex.dispose();
    scrollTex.dispose();
    world.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
  }

  return {
    world,
    glowTex,
    addCustomLantern,
    setScrollTexture,
    applyMoodBlend,
    update,
    dispose
  };
}
