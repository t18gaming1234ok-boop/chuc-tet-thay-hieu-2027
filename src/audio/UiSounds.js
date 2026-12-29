// Procedural Web Audio API UI & festive sound effects (zero external dependencies)
// Follows ui-sound-design rules: singleton context, never ramp to 0 (use 0.001), max gain <= 0.8

let audioCtx = null;
let noiseBuffer = null;
let sfxEnabled = true;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = ctx.sampleRate * 1.2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function getSharedAudioContext() {
  return getCtx();
}

// Gentle golden jade chime on hover (barely perceptible)
export function playHoverChime() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1180 + Math.random() * 120, now);
  osc.frequency.exponentialRampToValueAtTime(1420, now + 0.06);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

// Crisp ceremonial temple bell click
export function playClickBell() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const freqs = [587.33, 1174.66, 1760];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(f, now);

    const peak = idx === 0 ? 0.11 : idx === 1 ? 0.05 : 0.025;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42 - idx * 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  });
}

// Ascending pentatonic gold chord when opening a Lì Xì envelope
export function playLixiOpen() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Vietnamese/Asian joyful pentatonic notes (D5, E5, F#5, A5, B5, D6)
  const notes = [587.33, 659.25, 739.99, 880.0, 1174.66];
  notes.forEach((freq, i) => {
    const t = now + i * 0.068;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, t);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.022, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.11, t + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    overtone.start(t);
    osc.stop(t + 0.68);
    overtone.stop(t + 0.68);
  });
}

// Warm shimmering whoosh + chime when releasing a floating lotus lantern
export function playLanternRelease() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Soft silk air whoosh
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(380, now);
  filter.frequency.exponentialRampToValueAtTime(1400, now + 0.45);
  filter.Q.setValueAtTime(2.2, now);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.001, now);
  nGain.gain.linearRampToValueAtTime(0.06, now + 0.14);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);

  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.65);

  // Soft rising chime
  [523.25, 783.99, 1046.5].forEach((f, idx) => {
    const t = now + 0.08 + idx * 0.1;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.065, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.95);
  });
}

// Firework rocket ascent whistle (layered rising whistle + silk hiss)
export function playFireworkLaunch() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Filtered rocket hiss
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(680, now);
  bp.frequency.exponentialRampToValueAtTime(2600, now + 0.56);
  bp.Q.setValueAtTime(3.2, now);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.06, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

  noise.connect(bp);
  bp.connect(g);
  g.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.62);

  // Rising silk-whistle sine sweep
  const whistle = ctx.createOscillator();
  const wg = ctx.createGain();
  whistle.type = 'sine';
  whistle.frequency.setValueAtTime(650 + Math.random() * 140, now);
  whistle.frequency.exponentialRampToValueAtTime(1950 + Math.random() * 260, now + 0.54);
  wg.gain.setValueAtTime(0.001, now);
  wg.gain.linearRampToValueAtTime(0.032, now + 0.12);
  wg.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
  whistle.connect(wg);
  wg.connect(ctx.destination);
  whistle.start(now);
  whistle.stop(now + 0.58);
}

// Firework aerial chrysanthemum boom + mid-crack + 6 staggered crackles
export function playFireworkBurst(volume = 0.28) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const v = Math.min(0.65, Math.max(0.06, volume));

  // Deep sub-bass thump
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(155, now);
  sub.frequency.exponentialRampToValueAtTime(34, now + 0.42);
  subGain.gain.setValueAtTime(0.001, now);
  subGain.gain.linearRampToValueAtTime(v * 0.85, now + 0.012);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
  sub.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 0.55);

  // Crisp mid-crack transient
  const crack = ctx.createBufferSource();
  crack.buffer = getNoiseBuffer(ctx);
  const cbp = ctx.createBiquadFilter();
  cbp.type = 'bandpass';
  cbp.frequency.setValueAtTime(1400, now);
  cbp.Q.setValueAtTime(1.1, now);
  const cg = ctx.createGain();
  cg.gain.setValueAtTime(0.001, now);
  cg.gain.linearRampToValueAtTime(v * 0.72, now + 0.006);
  cg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  crack.connect(cbp);
  cbp.connect(cg);
  cg.connect(ctx.destination);
  crack.start(now);
  crack.stop(now + 0.18);

  // Filtered burst roar
  const burst = ctx.createBufferSource();
  burst.buffer = getNoiseBuffer(ctx);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2400, now);
  lp.frequency.exponentialRampToValueAtTime(240, now + 0.92);

  const bGain = ctx.createGain();
  bGain.gain.setValueAtTime(0.001, now);
  bGain.gain.linearRampToValueAtTime(v, now + 0.015);
  bGain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

  burst.connect(lp);
  lp.connect(bGain);
  bGain.connect(ctx.destination);
  burst.start(now);
  burst.stop(now + 1.08);

  // 6 staggered sparkling crackle pops
  for (let i = 0; i < 6; i++) {
    const dt = 0.07 + i * 0.085 + Math.random() * 0.055;
    const sp = ctx.createBufferSource();
    sp.buffer = getNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(3100 + Math.random() * 2100, now + dt);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, now + dt);
    sg.gain.linearRampToValueAtTime(v * (0.28 - i * 0.025), now + dt + 0.005);
    sg.gain.exponentialRampToValueAtTime(0.001, now + dt + 0.075);
    sp.connect(hp);
    hp.connect(sg);
    sg.connect(ctx.destination);
    sp.start(now + dt);
    sp.stop(now + dt + 0.09);
  }
}

// Rapid 3-stage celebratory crescendo for Grand Salvo
export function playGrandSalvoSound() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const chimes = [587.33, 739.99, 880, 1174.66];
  chimes.forEach((freq, i) => {
    const t = now + i * 0.075;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.095, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.48);
  });

  // Layered rapid boom crescendo
  [0.12, 0.34, 0.56].forEach((offset, i) => {
    setTimeout(() => playFireworkBurst(0.22 + i * 0.06), Math.round(offset * 1000));
  });
}

// Soft resonant water drop / ripple shimmer on moonlit river
export function playWaterRippleSound() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const baseFreq = 420 + Math.random() * 140;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, now + 0.36);

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.085, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.5);

  const over = ctx.createOscillator();
  const og = ctx.createGain();
  over.type = 'sine';
  over.frequency.setValueAtTime(baseFreq * 2.5, now + 0.04);
  og.gain.setValueAtTime(0.001, now + 0.04);
  og.gain.linearRampToValueAtTime(0.032, now + 0.06);
  og.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
  over.connect(og);
  og.connect(ctx.destination);
  over.start(now + 0.04);
  over.stop(now + 0.36);
}

// Poetic Vietnamese đàn tranh pentatonic arpeggio + water touchdown ripple
export function playLanternReleaseCinematic() {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Soft silk air exhale
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(320, now);
  filter.frequency.exponentialRampToValueAtTime(1250, now + 0.72);
  filter.Q.setValueAtTime(2.4, now);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.001, now);
  nGain.gain.linearRampToValueAtTime(0.048, now + 0.16);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.96);

  // Đàn tranh plucked pentatonic sweep (D4, F#4, A4, B4, D5, F#5, A5)
  const zitherNotes = [293.66, 369.99, 440.0, 493.88, 587.33, 739.99, 880.0];
  zitherNotes.forEach((freq, i) => {
    const t = now + i * 0.095;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const g = ctx.createGain();
    const hg = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2, t);

    hg.gain.setValueAtTime(0.024, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.095 - i * 0.006, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.25);

    osc.connect(g);
    harm.connect(hg);
    hg.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    harm.start(t);
    osc.stop(t + 1.3);
    harm.stop(t + 1.3);
  });

  // Gentle water touchdown ripple chime at +0.65s
  setTimeout(() => playWaterRippleSound(), 650);
}
