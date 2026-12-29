import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CHAPTERS, MOODS } from '../data/chapters.js';
import { createSkySystem } from './SkySystem.js';
import { buildPavilionWorld } from './PavilionBuilder.js';
import { createLanternAndBlossomSystem } from './LanternAndBlossomSystem.js';
import { createFireworksSystem } from './FireworksSystem.js';
import { createLixiSystem } from './LixiSystem.js';
import { createPostProcessing } from './PostProcessing.js';
import { playFireworkLaunch, playFireworkBurst } from '../audio/UiSounds.js';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class TetWorld {
  constructor(container, { onLixiClick, onLixiHover, onMoodAutoChange, onContextLost } = {}) {
    this.container = container;
    this.onLixiClick = onLixiClick || (() => {});
    this.onLixiHover = onLixiHover || (() => {});
    this.onMoodAutoChange = onMoodAutoChange || (() => {});
    this.onContextLost = onContextLost || (() => {});

    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isMobile = window.innerWidth < 768;
    this.mode = 'scroll'; // 'scroll' | 'orbit'
    this.userLockedMood = false;
    this.activeMoodId = 'twilight';
    this.hdMode = 'auto'; // 'auto' | 'fixed200'

    this.scrollProgress = 0;
    this.smoothProgress = 0;
    this.pointer = new THREE.Vector2(0, 0);
    this.pointerNDC = new THREE.Vector2(-9, -9);
    this.pointerDamped = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this.hoveredLixi = -1;

    this.curPos = new THREE.Vector3();
    this.curTarget = new THREE.Vector3();
    this.goalPos = new THREE.Vector3();
    this.goalTarget = new THREE.Vector3();
    this.curFov = 40;
    this.goalFov = 40;
    this.lastTime = 0;
    this.elapsed = 0;
    this.rafId = 0;
    this.running = true;

    this._initRenderer();
    this._initScene();
    this._initCameraRig();
    this._initEvents();

    this.applyMood(MOODS.twilight, MOODS.twilight, 0);
    this._sampleCamera(0, this.curPos, this.curTarget);
    this.camera.position.copy(this.curPos);
    this.camera.lookAt(this.curTarget);
    this.camera.updateProjectionMatrix();

    this._loop = this._loop.bind(this);
    this.rafId = requestAnimationFrame(this._loop);
  }

  _effectiveRatio() {
    if (this.hdMode === 'fixed200') return 2;
    return Math.min(window.devicePixelRatio || 1, 2);
  }

  _initRenderer() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const ratio = this._effectiveRatio();

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = MOODS.twilight.exposure;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    this.container.appendChild(canvas);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(MOODS.twilight.fogColor, MOODS.twilight.fogDensity);

    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.25, 160);
    this.post = createPostProcessing(this.renderer, this.scene, this.camera, w, h, ratio);
  }

  _initScene() {
    const texLoader = new THREE.TextureLoader();

    // Lighting hierarchy (coherent single directional key + hemi fill + warm front fill)
    this.sunLight = new THREE.DirectionalLight(MOODS.twilight.sunColor, MOODS.twilight.sunIntensity);
    this.sunLight.position.set(-14, 10, -22);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 55;
    this.sunLight.shadow.camera.left = -16;
    this.sunLight.shadow.camera.right = 16;
    this.sunLight.shadow.camera.top = 14;
    this.sunLight.shadow.camera.bottom = -6;
    this.sunLight.shadow.bias = -0.0008;
    this.scene.add(this.sunLight);

    this.hemiLight = new THREE.HemisphereLight(
      MOODS.twilight.hemiSky,
      MOODS.twilight.hemiGround,
      MOODS.twilight.hemiIntensity
    );
    this.scene.add(this.hemiLight);

    this.fillLight = new THREE.DirectionalLight(MOODS.twilight.fillColor, MOODS.twilight.fillIntensity);
    this.fillLight.position.set(10, 8, 16);
    this.scene.add(this.fillLight);

    // World modules
    this.sky = createSkySystem(this.scene, MOODS.twilight);
    this.pavilion = buildPavilionWorld(this.scene, this.renderer, texLoader, MOODS.twilight);
    this.lanterns = createLanternAndBlossomSystem(this.scene, this.pavilion.glowTex);
    this.lixi = createLixiSystem(this.scene, this.pavilion.glowTex);
    this.fireworks = createFireworksSystem(this.scene, {
      onLaunch: () => playFireworkLaunch(),
      onBurst: () => playFireworkBurst(0.18)
    });

    // Free Orbit Controls (disabled during scroll tour)
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 5.5;
    this.controls.maxDistance = 30.0;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.16;
    this.controls.enabled = false;
  }

  _initCameraRig() {
    this._rebuildCurves();
  }

  _rebuildCurves() {
    const mobile = window.innerWidth < 768;
    this.isMobile = mobile;
    this.keyframes = CHAPTERS.map((ch) => {
      const cam = mobile && ch.camera.mobile ? ch.camera.mobile : ch.camera;
      return {
        pos: new THREE.Vector3(...cam.pos),
        target: new THREE.Vector3(...cam.target),
        fov: cam.fov
      };
    });
    this.posCurve = new THREE.CatmullRomCurve3(
      this.keyframes.map((k) => k.pos),
      false,
      'centripetal',
      0.45
    );
    this.targetCurve = new THREE.CatmullRomCurve3(
      this.keyframes.map((k) => k.target),
      false,
      'centripetal',
      0.45
    );
  }

  _sampleCamera(p, outPos, outTarget) {
    const cp = clamp(p, 0, 1);
    const segCount = this.keyframes.length - 1;
    const scaled = cp * segCount;
    const i0 = Math.min(segCount - 1, Math.floor(scaled));
    const i1 = Math.min(segCount, i0 + 1);
    const lt = scaled - i0;
    const smoothT = lt * lt * (3 - 2 * lt);

    const curvePos = this.posCurve.getPoint(cp);
    const linPos = new THREE.Vector3().lerpVectors(this.keyframes[i0].pos, this.keyframes[i1].pos, smoothT);
    const curveTgt = this.targetCurve.getPoint(cp);
    const linTgt = new THREE.Vector3().lerpVectors(this.keyframes[i0].target, this.keyframes[i1].target, smoothT);

    const arcWeight = Math.sin(lt * Math.PI) * 0.58;
    outPos.lerpVectors(linPos, curvePos, arcWeight);
    outTarget.lerpVectors(linTgt, curveTgt, arcWeight);
    this.goalFov = lerp(this.keyframes[i0].fov, this.keyframes[i1].fov, smoothT);
  }

  _initEvents() {
    this._onResize = () => {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      const wasMobile = this.isMobile;
      const ratio = this._effectiveRatio();
      this.renderer.setPixelRatio(ratio);
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.post.resize(w, h, ratio);
      if (wasMobile !== (w < 768)) {
        this._rebuildCurves();
      }
    };

    this.resizeObserver = new ResizeObserver(this._onResize);
    this.resizeObserver.observe(this.container);

    this._onPointerMove = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointer.set(nx, ny);
      this.pointerNDC.set(nx, ny);
      this._checkLixiHover();
    };

    this._onPointerDown = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera({ x: nx, y: ny }, this.camera);
      const hits = this.raycaster.intersectObjects(this.lixi.hitMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.lixiIndex;
        this.lixi.markOpened(idx);
        this.fireworks.launchSalvo(2);
        this.onLixiClick(idx);
      }
    };

    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.renderer.domElement.addEventListener('pointerdown', this._onPointerDown);

    this._onVisibility = () => {
      if (document.hidden) {
        this.running = false;
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
        this.lastTime = 0;
      } else {
        this.running = true;
        if (!this.rafId) this.rafId = requestAnimationFrame(this._loop);
      }
    };
    document.addEventListener('visibilitychange', this._onVisibility);

    this._onContextLost = (ev) => {
      ev.preventDefault();
      this.running = false;
      cancelAnimationFrame(this.rafId);
      this.onContextLost();
    };
    this.renderer.domElement.addEventListener('webglcontextlost', this._onContextLost);
  }

  _checkLixiHover() {
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.lixi.hitMeshes, false);
    const idx = hits.length > 0 ? hits[0].object.userData.lixiIndex : -1;
    if (idx !== this.hoveredLixi) {
      this.hoveredLixi = idx;
      this.lixi.setHovered(idx);
      this.renderer.domElement.style.cursor = idx >= 0 ? 'pointer' : (this.mode === 'orbit' ? 'grab' : '');
      this.onLixiHover(idx);
    }
  }

  setScrollProgress(p) {
    this.scrollProgress = clamp(p, 0, 1);
    if (!this.userLockedMood) {
      this._syncMoodFromScroll(this.scrollProgress);
    }
  }

  _syncMoodFromScroll(p) {
    const ss = (x) => { const c = clamp(x, 0, 1); return c * c * (3 - 2 * c); };
    let a = MOODS.twilight;
    let b = MOODS.radiant;
    let u = 0;

    if (p <= 0.35) {
      a = MOODS.twilight; b = MOODS.radiant; u = ss(p / 0.35);
    } else if (p <= 0.65) {
      a = MOODS.radiant; b = MOODS.midnight; u = ss((p - 0.35) / 0.3);
    } else {
      a = MOODS.midnight; b = MOODS.midnight; u = 1;
    }

    const dominant = u < 0.5 ? a.id : b.id;
    if (dominant !== this.activeMoodId) {
      this.activeMoodId = dominant;
      this.onMoodAutoChange(dominant);
    }
    this.applyMood(a, b, u);
  }

  setManualMood(moodId) {
    const m = MOODS[moodId];
    if (!m) return;
    this.userLockedMood = true;
    this.activeMoodId = moodId;
    this.applyMood(m, m, 0);
  }

  resetAutoMood() {
    this.userLockedMood = false;
    this._syncMoodFromScroll(this.scrollProgress);
  }

  applyMood(moodA, moodB, u) {
    const c1 = new THREE.Color();
    const c2 = new THREE.Color();

    c1.setHex(moodA.fogColor); c2.setHex(moodB.fogColor);
    this.scene.fog.color.lerpColors(c1, c2, u);
    this.scene.fog.density = lerp(moodA.fogDensity, moodB.fogDensity, u);

    c1.setHex(moodA.sunColor); c2.setHex(moodB.sunColor);
    this.sunLight.color.lerpColors(c1, c2, u);
    this.sunLight.intensity = lerp(moodA.sunIntensity, moodB.sunIntensity, u);

    const sdA = new THREE.Vector3(...moodA.sunDir).normalize();
    const sdB = new THREE.Vector3(...moodB.sunDir).normalize();
    this.sunLight.position.lerpVectors(sdA, sdB, u).multiplyScalar(32);

    c1.setHex(moodA.hemiSky); c2.setHex(moodB.hemiSky);
    this.hemiLight.color.lerpColors(c1, c2, u);
    c1.setHex(moodA.hemiGround); c2.setHex(moodB.hemiGround);
    this.hemiLight.groundColor.lerpColors(c1, c2, u);
    this.hemiLight.intensity = lerp(moodA.hemiIntensity, moodB.hemiIntensity, u);

    c1.setHex(moodA.fillColor); c2.setHex(moodB.fillColor);
    this.fillLight.color.lerpColors(c1, c2, u);
    this.fillLight.intensity = lerp(moodA.fillIntensity, moodB.fillIntensity, u);

    this.renderer.toneMappingExposure = lerp(moodA.exposure, moodB.exposure, u);

    this.sky.applyMoodBlend(moodA, moodB, u);
    this.pavilion.applyMoodBlend(moodA, moodB, u);
    this.lanterns.applyMoodBlend(moodA, moodB, u);
    this.post.applyMoodBlend(moodA, moodB, u);

    const fwActive = (u < 0.5 ? moodA.autoFireworks : moodB.autoFireworks) || this.scrollProgress > 0.58;
    this.fireworks.setAuto(fwActive);
  }

  setMode(mode) {
    this.mode = mode === 'orbit' ? 'orbit' : 'scroll';
    if (this.mode === 'orbit') {
      this.controls.enabled = true;
      this.controls.target.copy(this.curTarget);
      this.controls.update();
    } else {
      this.controls.enabled = false;
    }
  }

  setHdMode(mode) {
    this.hdMode = mode === 'fixed200' ? 'fixed200' : 'auto';
    this._onResize();
  }

  triggerFireworks(count = 3) {
    this.fireworks.launchSalvo(count);
  }

  releaseWishLantern() {
    this.pavilion.addCustomLantern();
    this.fireworks.launchSalvo(2);
  }

  markLixiOpened(index) {
    this.lixi.markOpened(index);
    this.fireworks.launchSalvo(2);
  }

  swapScrollArtwork(url) {
    this.pavilion.setScrollTexture(url);
  }

  _loop(now) {
    if (!this.running) return;
    const dt = this.lastTime ? Math.min((now - this.lastTime) / 1000, 1 / 30) : 1 / 60;
    this.lastTime = now;
    this.elapsed += dt;

    if (this.mode === 'scroll') {
      const dampAmt = this.reduceMotion ? 1 : 1 - Math.exp(-dt * 5.8);
      this.smoothProgress = lerp(this.smoothProgress, this.scrollProgress, dampAmt);

      this._sampleCamera(this.smoothProgress, this.goalPos, this.goalTarget);

      // Restrained pointer parallax
      const pDamp = this.reduceMotion ? 0 : 1 - Math.exp(-dt * 4.5);
      this.pointerDamped.lerp(this.pointer, pDamp);

      this.curPos.lerp(this.goalPos, dampAmt);
      this.curTarget.lerp(this.goalTarget, dampAmt);
      this.curFov = lerp(this.curFov, this.goalFov, dampAmt);

      const offsetX = this.pointerDamped.x * 0.55;
      const offsetY = this.pointerDamped.y * 0.28;
      this.camera.position.set(this.curPos.x + offsetX, this.curPos.y + offsetY, this.curPos.z);
      this.camera.lookAt(this.curTarget);

      if (Math.abs(this.camera.fov - this.curFov) > 0.02) {
        this.camera.fov = this.curFov;
        this.camera.updateProjectionMatrix();
      }
    } else {
      this.controls.update();
      // Clamp orbit camera safely above pond surface
      if (this.camera.position.y < 1.15) this.camera.position.y = 1.15;
    }

    this.sky.update(this.elapsed, this.camera.position);
    this.pavilion.update(this.elapsed, dt);
    this.lanterns.update(this.elapsed, dt);
    this.lixi.update(this.elapsed, dt);
    this.fireworks.update(dt);
    this.post.update(this.elapsed);

    this.post.composer.render();
    this.rafId = requestAnimationFrame(this._loop);
  }

  dispose() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    window.removeEventListener('pointermove', this._onPointerMove);
    document.removeEventListener('visibilitychange', this._onVisibility);
    this.renderer.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.removeEventListener('webglcontextlost', this._onContextLost);

    this.controls.dispose();
    this.sky.dispose();
    this.pavilion.dispose();
    this.lanterns.dispose();
    this.lixi.dispose();
    this.fireworks.dispose();
    this.post.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
