import * as THREE from 'three';
import { LIXI_CARDS } from '../data/wishes.js';

function createEnvelopeTexture(kanji) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');

  // Deep imperial crimson silk gradient
  const grad = ctx.createLinearGradient(0, 0, 256, 384);
  grad.addColorStop(0, '#c21b1e');
  grad.addColorStop(0.5, '#9d1118');
  grad.addColorStop(1, '#6c0a10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 384);

  // Ornate gold double border
  ctx.strokeStyle = '#f2c868';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 228, 356);
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 204, 332);

  // Flap curve at top
  ctx.strokeStyle = '#f5d27b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, 96);
  ctx.quadraticCurveTo(128, 152, 242, 96);
  ctx.stroke();

  // Golden circular medallion
  ctx.fillStyle = '#e8b954';
  ctx.beginPath();
  ctx.arc(128, 204, 62, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#8b1015';
  ctx.beginPath();
  ctx.arc(128, 204, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffd980';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(kanji, 128, 204);

  ctx.font = '600 18px Georgia, serif';
  ctx.fillStyle = 'rgba(255, 226, 156, 0.9)';
  ctx.fillText('XUÂN ĐINH MÙI', 128, 314);
  ctx.fillText('2027', 128, 338);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLixiSystem(scene, glowTex) {
  const group = new THREE.Group();
  group.name = 'floating-lixi-envelopes';
  scene.add(group);

  const positions = [
    [-2.75, 2.02, 7.05],
    [-1.02, 2.38, 7.85],
    [1.02, 2.38, 7.85],
    [2.75, 2.02, 7.05]
  ];

  const envelopes = [];
  const hitMeshes = [];

  LIXI_CARDS.forEach((card, i) => {
    const tex = createEnvelopeTexture(card.kanji);
    const holder = new THREE.Group();
    holder.position.set(...positions[i]);
    holder.rotation.y = (positions[i][0] * -0.14);

    const envMatFront = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.22,
      emissive: 0xffb852,
      emissiveMap: tex,
      emissiveIntensity: 0.22
    });
    const envMatEdge = new THREE.MeshStandardMaterial({
      color: 0xe8bc5a,
      roughness: 0.24,
      metalness: 0.88
    });

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.26, 0.06),
      [envMatEdge, envMatEdge, envMatEdge, envMatEdge, envMatFront, envMatFront]
    );
    mesh.userData.lixiIndex = i;
    mesh.userData.cardId = card.id;
    holder.add(mesh);
    hitMeshes.push(mesh);

    const haloMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffba54,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(2.0, 2.2, 1);
    halo.position.z = -0.05;
    holder.add(halo);

    holder.userData = {
      baseY: positions[i][1],
      phase: i * 1.35,
      hovered: false,
      opened: false,
      frontMat: envMatFront,
      haloMat,
      scaleCur: 1.0,
      tex
    };

    group.add(holder);
    envelopes.push(holder);
  });

  function setHovered(index) {
    envelopes.forEach((env, i) => {
      env.userData.hovered = (i === index);
    });
  }

  function markOpened(index) {
    if (envelopes[index]) {
      envelopes[index].userData.opened = true;
    }
  }

  function update(elapsed, dt) {
    envelopes.forEach((env) => {
      const d = env.userData;
      const targetScale = d.hovered ? 1.15 : d.opened ? 0.96 : 1.0;
      d.scaleCur = THREE.MathUtils.lerp(d.scaleCur, targetScale, Math.min(1, dt * 9));
      env.scale.setScalar(d.scaleCur);

      env.position.y = d.baseY + Math.sin(elapsed * 1.65 + d.phase) * 0.14;
      env.rotation.z = Math.sin(elapsed * 0.9 + d.phase) * 0.045;
      d.frontMat.emissiveIntensity = d.hovered ? 0.56 : d.opened ? 0.14 : 0.24;
      d.haloMat.opacity = d.hovered ? 0.68 : d.opened ? 0.18 : 0.34;
    });
  }

  function dispose() {
    envelopes.forEach((env) => {
      if (env.userData.tex) env.userData.tex.dispose();
    });
    group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
  }

  return { group, hitMeshes, setHovered, markOpened, update, dispose };
}
