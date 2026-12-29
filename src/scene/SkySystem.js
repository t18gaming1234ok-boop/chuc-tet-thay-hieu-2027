import * as THREE from 'three';

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform float uStarsOpacity;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.03;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, -0.25, 1.0);
    float hPos = clamp(dir.y, 0.0, 1.0);

    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, hPos));
    col = mix(col, uTopColor, smoothstep(0.22, 0.78, hPos));

    // Lower hemisphere warm haze blend so there is no hard edge
    if (h < 0.0) {
      col = mix(uHorizonColor * 0.55, uTopColor * 0.25, clamp(-h * 4.0, 0.0, 1.0));
    }

    // Soft drifting twilight silk clouds
    if (dir.y > 0.02) {
      vec2 cloudUV = dir.xz / (dir.y + 0.18) * 1.45 + vec2(uTime * 0.008, uTime * 0.003);
      float c = fbm(cloudUV);
      float cMask = smoothstep(0.46, 0.8, c) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.92, 0.35, dir.y);
      vec3 cloudTint = mix(uMidColor * 1.25, uSunColor * 0.95, 0.45);
      col = mix(col, cloudTint, cMask * 0.34);
    }

    // Sun / moon glow & disk
    vec3 sunN = normalize(uSunDir);
    float sunDot = max(dot(dir, sunN), 0.0);
    float halo = pow(sunDot, 12.0) * 0.42 + pow(sunDot, 64.0) * 0.45;
    float disk = smoothstep(0.9968, 0.9988, sunDot) * 1.15;
    col += uSunColor * (halo + disk) * smoothstep(-0.04, 0.08, dir.y);

    // Subtle procedural twinkling starfield
    if (uStarsOpacity > 0.01 && dir.y > 0.05) {
      vec2 suv = floor(dir.xz / (dir.y + 0.35) * 110.0);
      float s = hash(suv);
      if (s > 0.992) {
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.1 + s * 913.0);
        float starMask = smoothstep(0.05, 0.35, dir.y) * (1.0 - smoothstep(0.96, 0.995, sunDot));
        col += vec3(1.0, 0.94, 0.82) * ((s - 0.992) / 0.008) * twinkle * starMask * uStarsOpacity * 0.95;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSkySystem(scene, initialMood) {
  const skyGeo = new THREE.SphereGeometry(95, 40, 28);
  const uniforms = {
    uTopColor: { value: new THREE.Color(initialMood.skyTop) },
    uMidColor: { value: new THREE.Color(initialMood.skyMid) },
    uHorizonColor: { value: new THREE.Color(initialMood.skyHorizon) },
    uSunColor: { value: new THREE.Color(initialMood.sunColor) },
    uSunDir: { value: new THREE.Vector3(...initialMood.sunDir).normalize() },
    uTime: { value: 0 },
    uStarsOpacity: { value: initialMood.starsOpacity }
  };

  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });

  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.name = 'tet-sky-dome';
  skyMesh.renderOrder = -10;
  scene.add(skyMesh);

  // Distant silhouetted Vietnamese limestone mountain ring around horizon
  const mountainGroup = new THREE.Group();
  mountainGroup.name = 'distant-mountains';
  const mtnMat = new THREE.MeshStandardMaterial({
    color: 0x161124,
    roughness: 0.95,
    metalness: 0.05,
    emissive: 0x1a0c1c,
    emissiveIntensity: 0.25
  });

  const count = 26;
  const ringR = 52;
  const ridgeGeo = new THREE.ConeGeometry(9.5, 16, 7);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const hScale = 0.55 + (Math.sin(i * 2.3) * 0.5 + 0.5) * 1.15;
    const wScale = 0.95 + (Math.cos(i * 1.7) * 0.5 + 0.5) * 0.95;
    const r = ringR + Math.sin(i * 3.1) * 5.0;
    const m = new THREE.Mesh(ridgeGeo, mtnMat);
    m.position.set(Math.cos(angle) * r, (hScale * 16) * 0.34 - 2.2, Math.sin(angle) * r);
    m.scale.set(wScale, hScale, wScale * 0.65);
    m.rotation.y = angle + Math.PI * 0.5;
    mountainGroup.add(m);
  }
  scene.add(mountainGroup);

  // Pre-build a reusable static cubemap-like PMREM environment once so PBR gold gleams richly
  const tmpA = new THREE.Color();
  const tmpB = new THREE.Color();
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();

  function applyMoodBlend(moodA, moodB, u) {
    tmpA.setHex(moodA.skyTop);
    tmpB.setHex(moodB.skyTop);
    uniforms.uTopColor.value.lerpColors(tmpA, tmpB, u);

    tmpA.setHex(moodA.skyMid);
    tmpB.setHex(moodB.skyMid);
    uniforms.uMidColor.value.lerpColors(tmpA, tmpB, u);

    tmpA.setHex(moodA.skyHorizon);
    tmpB.setHex(moodB.skyHorizon);
    uniforms.uHorizonColor.value.lerpColors(tmpA, tmpB, u);

    tmpA.setHex(moodA.sunColor);
    tmpB.setHex(moodB.sunColor);
    uniforms.uSunColor.value.lerpColors(tmpA, tmpB, u);

    vA.set(...moodA.sunDir).normalize();
    vB.set(...moodB.sunDir).normalize();
    uniforms.uSunDir.value.lerpVectors(vA, vB, u).normalize();

    uniforms.uStarsOpacity.value = THREE.MathUtils.lerp(moodA.starsOpacity, moodB.starsOpacity, u);

    // Subtle mountain tint matches horizon mist
    mtnMat.emissive.copy(uniforms.uMidColor.value).multiplyScalar(0.32);
  }

  function update(elapsed, cameraPos) {
    uniforms.uTime.value = elapsed;
    if (cameraPos) {
      skyMesh.position.copy(cameraPos);
    }
  }

  function dispose() {
    skyGeo.dispose();
    skyMat.dispose();
    ridgeGeo.dispose();
    mtnMat.dispose();
  }

  return { skyMesh, mountainGroup, uniforms, applyMoodBlend, update, dispose };
}
