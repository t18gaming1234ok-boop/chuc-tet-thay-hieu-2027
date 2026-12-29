import * as THREE from 'three';

function createPetalTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(size / 2, size / 2, size * 0.42, size * 0.28, 0.35, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLanternSilkTexture(baseHex, ribHex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, '#a81e1a');
  grad.addColorStop(0.5, baseHex);
  grad.addColorStop(1, '#9e1918');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = ribHex;
  ctx.lineWidth = 2.5;
  for (let x = 0; x < c.width; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(248, 206, 108, 0.45)';
  ctx.fillRect(0, 6, c.width, 5);
  ctx.fillRect(0, c.height - 11, c.width, 5);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLanternAndBlossomSystem(scene, glowTex) {
  const group = new THREE.Group();
  group.name = 'lanterns-and-blossoms';
  scene.add(group);

  // 1. Hanging Hội An Silk Lanterns around Pavilion Eaves
  const lanterns = [];
  const silkRed = createLanternSilkTexture('#f24b2e', 'rgba(110,18,14,0.45)');
  const silkGold = createLanternSilkTexture('#f5a638', 'rgba(130,60,10,0.42)');
  const capMat = new THREE.MeshStandardMaterial({ color: 0xe6b656, roughness: 0.28, metalness: 0.85 });
  const bodyGeo = new THREE.SphereGeometry(0.36, 16, 14);
  bodyGeo.scale(1.0, 1.18, 1.0);
  const tasselGeo = new THREE.CylinderGeometry(0.02, 0.055, 0.48, 8);

  const eaveRadius = 6.9;
  const centerZ = -2.5;
  const lanternMats = [];
  const spriteMats = [];

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const isGold = i % 2 === 1;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * eaveRadius, 5.15, centerZ + Math.sin(a) * eaveRadius);

    // Hang cord
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.65, 6),
      capMat
    );
    cord.position.y = -0.32;
    pivot.add(cord);

    const mat = new THREE.MeshStandardMaterial({
      map: isGold ? silkGold : silkRed,
      emissive: isGold ? 0xffae3d : 0xff4924,
      emissiveIntensity: 0.92,
      roughness: 0.42
    });
    lanternMats.push(mat);

    const body = new THREE.Mesh(bodyGeo, mat);
    body.position.y = -0.92;
    pivot.add(body);

    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.09, 12), capMat);
    topCap.position.y = -0.52;
    pivot.add(topCap);

    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.09, 12), capMat);
    botCap.position.y = -1.32;
    pivot.add(botCap);

    const tassel = new THREE.Mesh(
      tasselGeo,
      new THREE.MeshStandardMaterial({ color: 0xdf2e26, roughness: 0.6 })
    );
    tassel.position.y = -1.58;
    pivot.add(tassel);

    const sMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: isGold ? 0xffcb68 : 0xff6e3b,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    spriteMats.push(sMat);
    const glow = new THREE.Sprite(sMat);
    glow.scale.set(2.4, 2.4, 1);
    glow.position.y = -0.92;
    pivot.add(glow);

    pivot.userData.phase = i * 0.92;
    group.add(pivot);
    lanterns.push(pivot);
  }

  // Warm ambient bounce lights from hanging lanterns (kept to 2 lights for performance)
  const warmLeft = new THREE.PointLight(0xff8e45, 5.2, 16, 1.5);
  warmLeft.position.set(-5.2, 4.1, 1.2);
  group.add(warmLeft);

  const warmRight = new THREE.PointLight(0xffa452, 5.2, 16, 1.5);
  warmRight.position.set(5.2, 4.1, 1.2);
  group.add(warmRight);

  // 2. Sculpted Vietnamese Hoa Mai (Golden) & Hoa Đào (Pink) Blossom Trees
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x2a1812,
    roughness: 0.88,
    metalness: 0.04
  });

  function buildBlossomTree(x, z, rotY, scale, isMai) {
    const tree = new THREE.Group();
    tree.position.set(x, 0.15, z);
    tree.rotation.y = rotY;
    tree.scale.setScalar(scale);

    // Subtle rocky mound at water edge
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({ color: 0x2f282a, roughness: 0.9 })
    );
    rock.scale.set(1.25, 0.52, 1.15);
    rock.position.y = 0.05;
    tree.add(rock);

    const branchTips = [];
    const mainPts = [
      new THREE.Vector3(0, 0.0, 0),
      new THREE.Vector3(-0.35, 1.35, 0.2),
      new THREE.Vector3(0.28, 2.7, -0.15),
      new THREE.Vector3(0.85, 3.9, 0.35),
      new THREE.Vector3(1.55, 4.55, 0.12)
    ];
    const mainCurve = new THREE.CatmullRomCurve3(mainPts);
    tree.add(new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 18, 0.19, 8, false), trunkMat));
    branchTips.push(mainPts[2], mainPts[3], mainPts[4]);

    const sideBranches = [
      [mainPts[1], new THREE.Vector3(-1.15, 2.35, 0.55), new THREE.Vector3(-1.85, 3.15, 0.85)],
      [mainPts[2], new THREE.Vector3(-0.75, 3.75, -0.85), new THREE.Vector3(-1.45, 4.45, -1.1)],
      [mainPts[2], new THREE.Vector3(1.45, 3.35, 1.05), new THREE.Vector3(2.15, 3.95, 1.25)],
      [mainPts[3], new THREE.Vector3(0.35, 4.85, 0.8), new THREE.Vector3(-0.15, 5.25, 1.05)]
    ];

    sideBranches.forEach((pts) => {
      const c = new THREE.CatmullRomCurve3(pts);
      tree.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.095, 7, false), trunkMat));
      branchTips.push(pts[1], pts[2]);
    });

    // Instanced clusters of glowing golden Hoa Mai or pink Hoa Đào blossoms
    const blossomColor = isMai ? 0xffcb3c : 0xff7fa2;
    const blossomEmissive = isMai ? 0xff9f1a : 0xd94472;
    const blossomGeo = new THREE.IcosahedronGeometry(0.145, 0);
    const blossomMat = new THREE.MeshStandardMaterial({
      color: blossomColor,
      emissive: blossomEmissive,
      emissiveIntensity: 0.16,
      roughness: 0.58
    });

    const blossomsPerTip = 24;
    const total = branchTips.length * blossomsPerTip;
    const inst = new THREE.InstancedMesh(blossomGeo, blossomMat, total);
    const dummy = new THREE.Object3D();
    let idx = 0;

    branchTips.forEach((tip, ti) => {
      for (let b = 0; b < blossomsPerTip; b++) {
        const seed = ti * 53 + b * 17;
        const r = 0.18 + (Math.sin(seed * 1.9) * 0.5 + 0.5) * 0.92;
        const theta = seed * 2.3999;
        const phi = ((b / blossomsPerTip) - 0.5) * Math.PI * 0.88;
        dummy.position.set(
          tip.x + Math.cos(theta) * Math.cos(phi) * r,
          tip.y + Math.sin(phi) * r * 0.72,
          tip.z + Math.sin(theta) * Math.cos(phi) * r
        );
        dummy.scale.setScalar(0.62 + (Math.cos(seed) * 0.5 + 0.5) * 0.95);
        dummy.rotation.set(seed * 0.3, seed * 0.7, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(idx++, dummy.matrix);
      }
    });
    tree.add(inst);
    group.add(tree);
  }

  // Hoa Mai (Left side — golden apricot blossoms)
  buildBlossomTree(-7.6, 2.3, 0.35, 1.08, true);
  buildBlossomTree(-6.8, -5.8, 1.2, 0.96, true);
  buildBlossomTree(-9.8, -1.6, 0.65, 0.85, true);

  // Hoa Đào (Right side — pink peach blossoms)
  buildBlossomTree(7.6, 2.3, Math.PI - 0.35, 1.08, false);
  buildBlossomTree(6.8, -5.8, Math.PI - 1.2, 0.96, false);
  buildBlossomTree(9.8, -1.6, Math.PI - 0.65, 0.85, false);

  // 3. Fluttering Instanced Petals & Golden Embers (850 particles)
  const petalCount = 850;
  const petalTex = createPetalTexture();
  const petalGeo = new THREE.PlaneGeometry(0.16, 0.12);
  const pPos = new Float32Array(petalCount * 3);
  const pColors = new Float32Array(petalCount * 3);
  const pMeta = [];

  const colMai = new THREE.Color(0xffd24d);
  const colDao = new THREE.Color(0xff8fb0);
  const colGold = new THREE.Color(0xffebb0);

  for (let i = 0; i < petalCount; i++) {
    const x = (Math.random() - 0.5) * 30;
    const y = Math.random() * 13 + 0.4;
    const z = (Math.random() - 0.5) * 28;
    pPos[i * 3] = x;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = z;

    const r = Math.random();
    const chosen = r < 0.38 ? colMai : r < 0.72 ? colDao : colGold;
    pColors[i * 3] = chosen.r;
    pColors[i * 3 + 1] = chosen.g;
    pColors[i * 3 + 2] = chosen.b;

    pMeta.push({
      speedY: r > 0.72 ? -(0.35 + Math.random() * 0.4) : 0.45 + Math.random() * 0.55, // gold embers drift UP!
      swayAmp: 0.4 + Math.random() * 0.9,
      swayFreq: 0.6 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      baseX: x,
      baseZ: z
    });
  }

  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  ptsGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

  const ptsMat = new THREE.PointsMaterial({
    size: 0.24,
    map: petalTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const petalPoints = new THREE.Points(ptsGeo, ptsMat);
  petalPoints.name = 'floating-petals-and-embers';
  group.add(petalPoints);

  function applyMoodBlend(moodA, moodB, u) {
    const ls = THREE.MathUtils.lerp(moodA.lanternScale, moodB.lanternScale, u);
    lanternMats.forEach((m) => {
      m.emissiveIntensity = 0.78 * ls;
    });
    spriteMats.forEach((s) => {
      s.opacity = THREE.MathUtils.clamp(0.48 * ls, 0.32, 0.82);
    });
    warmLeft.intensity = 4.4 * ls;
    warmRight.intensity = 4.4 * ls;
  }

  function update(elapsed, dt) {
    // Wind-sway hanging silk lanterns
    for (let i = 0; i < lanterns.length; i++) {
      const l = lanterns[i];
      const p = l.userData.phase;
      l.rotation.z = Math.sin(elapsed * 1.15 + p) * 0.065;
      l.rotation.x = Math.cos(elapsed * 0.85 + p) * 0.04;
    }

    // Drift petals & rising golden embers
    const attr = ptsGeo.attributes.position;
    const arr = attr.array;
    for (let i = 0; i < petalCount; i++) {
      const m = pMeta[i];
      let y = arr[i * 3 + 1] - m.speedY * dt;
      if (y < 0.25) y = 12.8;
      if (y > 13.5) y = 0.45;
      arr[i * 3] = m.baseX + Math.sin(elapsed * m.swayFreq + m.phase) * m.swayAmp;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = m.baseZ + Math.cos(elapsed * m.swayFreq * 0.7 + m.phase) * m.swayAmp;
    }
    attr.needsUpdate = true;
  }

  function dispose() {
    silkRed.dispose();
    silkGold.dispose();
    petalTex.dispose();
    petalGeo.dispose();
    ptsGeo.dispose();
    ptsMat.dispose();
    group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
  }

  return { group, applyMoodBlend, update, dispose };
}
