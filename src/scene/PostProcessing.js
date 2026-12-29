import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uWarmth: { value: 0.08 },
    uVignette: { value: 0.32 },
    uTime: { value: 0.0 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uWarmth;
    uniform float uVignette;
    uniform float uTime;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Subtle warm golden film tint in highlights
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col += vec3(uWarmth, uWarmth * 0.45, -uWarmth * 0.35) * smoothstep(0.18, 0.9, luma);

      // Restrained cinematic vignette
      vec2 dist = vUv - 0.5;
      float vig = 1.0 - smoothstep(0.42, 0.92, length(dist) * 1.18) * uVignette;
      col *= vig;

      // Ultra-subtle film grain
      float grain = (rand(vUv + fract(uTime * 0.1)) - 0.5) * 0.018;
      col += grain;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `
};

export function createPostProcessing(renderer, scene, camera, width, height, ratio) {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(ratio);
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, Math.floor(width * 0.5)), Math.max(1, Math.floor(height * 0.5))),
    0.38,
    0.42,
    0.76
  );
  composer.addPass(bloomPass);

  const gradePass = new ShaderPass(GradeShader);
  composer.addPass(gradePass);

  function resize(w, h, r) {
    composer.setPixelRatio(r);
    composer.setSize(w, h);
    bloomPass.resolution.set(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
  }

  function applyMoodBlend(moodA, moodB, u) {
    bloomPass.strength = THREE.MathUtils.lerp(moodA.bloomStrength, moodB.bloomStrength, u);
    gradePass.uniforms.uWarmth.value = THREE.MathUtils.lerp(moodA.warmth, moodB.warmth, u);
    gradePass.uniforms.uVignette.value = THREE.MathUtils.lerp(moodA.vignette, moodB.vignette, u);
  }

  function update(elapsed) {
    gradePass.uniforms.uTime.value = elapsed;
  }

  function dispose() {
    bloomPass.dispose();
    composer.dispose();
  }

  return { composer, bloomPass, gradePass, resize, applyMoodBlend, update, dispose };
}
