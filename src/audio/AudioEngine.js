import { AUDIO_TRACKS } from '../data/chapters.js';
import { FALLBACK_SUBTITLES } from '../data/wishes.js';
import { getSharedAudioContext } from './UiSounds.js';

function parseTimecode(tc) {
  const clean = tc.trim().replace(',', '.');
  const parts = clean.split(':').map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return Number(clean) || 0;
}

function parseVtt(raw) {
  const lines = raw.replace(/\r/g, '').split('\n');
  const cues = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('-->')) {
      const [s, e] = lines[i].split('-->');
      const start = parseTimecode(s);
      const end = parseTimecode(e.trim().split(' ')[0]);
      const textLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '') {
        textLines.push(lines[i].trim());
        i++;
      }
      const text = textLines.join(' ').replace(/<[^>]+>/g, '');
      if (text) cues.push({ start, end, text });
    }
  }
  return cues;
}

export class AudioEngine {
  constructor({ onStateChange, onSubtitle, onSpectrum } = {}) {
    this.onStateChange = onStateChange || (() => {});
    this.onSubtitle = onSubtitle || (() => {});
    this.onSpectrum = onSpectrum || (() => {});

    this.trackIndex = 0;
    this.bgmEl = new Audio();
    this.bgmEl.loop = true;
    this.bgmEl.crossOrigin = 'anonymous';
    this.bgmEl.preload = 'auto';
    this.bgmEl.src = AUDIO_TRACKS[0].src;

    this.voEl = new Audio();
    this.voEl.crossOrigin = 'anonymous';
    this.voEl.preload = 'auto';
    this.voEl.src = './audio/loi-chuc-tet-2027.mp3';

    this.ctx = null;
    this.bgmGain = null;
    this.voGain = null;
    this.analyser = null;
    this.freqData = null;
    this.connected = false;

    this.bgmPlaying = false;
    this.voPlaying = false;
    this.bgmTargetVol = 0.48;
    this.bgmDuckVol = 0.10;
    this.muted = false;
    this.subtitles = FALLBACK_SUBTITLES;
    this.lastSubtitle = '';
    this.rafId = 0;

    this._loadVtt();

    this.voEl.addEventListener('ended', () => {
      this.voPlaying = false;
      this._duckBgm(false);
      this.onSubtitle('');
      this.lastSubtitle = '';
      this._emitState();
    });

    this.voEl.addEventListener('pause', () => {
      if (!this.voEl.ended) {
        this.voPlaying = false;
        this._duckBgm(false);
        this._emitState();
      }
    });

    this.voEl.addEventListener('play', () => {
      this.voPlaying = true;
      this._duckBgm(true);
      this._emitState();
    });

    this.bgmEl.addEventListener('play', () => {
      this.bgmPlaying = true;
      this._emitState();
    });

    this.bgmEl.addEventListener('pause', () => {
      this.bgmPlaying = false;
      this._emitState();
    });

    this._tick = this._tick.bind(this);
  }

  async _loadVtt() {
    try {
      const res = await fetch('./audio/loi-chuc-tet-2027.vtt');
      if (!res.ok) return;
      const text = await res.text();
      const parsed = parseVtt(text);
      if (parsed.length > 0) this.subtitles = parsed;
    } catch {
      // keep fallback subtitles
    }
  }

  _ensureGraph() {
    if (this.connected) return;
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    this.ctx = ctx;

    try {
      const bgmSrc = ctx.createMediaElementSource(this.bgmEl);
      const voSrc = ctx.createMediaElementSource(this.voEl);

      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.setValueAtTime(this.muted ? 0.001 : this.bgmTargetVol, ctx.currentTime);

      this.voGain = ctx.createGain();
      this.voGain.gain.setValueAtTime(this.muted ? 0.001 : 0.95, ctx.currentTime);

      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      bgmSrc.connect(this.bgmGain);
      this.bgmGain.connect(this.analyser);
      voSrc.connect(this.voGain);
      this.voGain.connect(this.analyser);
      this.analyser.connect(ctx.destination);

      this.connected = true;
    } catch {
      // fallback to HTMLAudioElement volume if media element graph cannot connect
      this.bgmEl.volume = this.muted ? 0 : this.bgmTargetVol;
      this.voEl.volume = this.muted ? 0 : 0.95;
    }
  }

  _duckBgm(ducking) {
    const target = this.muted ? 0.001 : (ducking ? this.bgmDuckVol : this.bgmTargetVol);
    if (this.connected && this.bgmGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(Math.max(0.001, this.bgmGain.gain.value), now);
      this.bgmGain.gain.exponentialRampToValueAtTime(Math.max(0.001, target), now + (ducking ? 0.45 : 0.9));
    } else {
      this.bgmEl.volume = this.muted ? 0 : (ducking ? this.bgmDuckVol : this.bgmTargetVol);
    }
  }

  _emitState() {
    this.onStateChange({
      bgmPlaying: this.bgmPlaying,
      voPlaying: this.voPlaying,
      muted: this.muted,
      trackIndex: this.trackIndex,
      track: AUDIO_TRACKS[this.trackIndex],
      voProgress: this.voEl.duration ? this.voEl.currentTime / this.voEl.duration : 0,
      voTime: this.voEl.currentTime || 0,
      voDuration: this.voEl.duration || 0
    });
  }

  _startLoop() {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(this._tick);
  }

  _tick() {
    if (this.voPlaying) {
      const t = this.voEl.currentTime;
      let matched = '';
      for (let i = 0; i < this.subtitles.length; i++) {
        const cue = this.subtitles[i];
        if (t >= cue.start && t <= cue.end + 0.35) {
          matched = cue.text;
          break;
        }
      }
      if (matched !== this.lastSubtitle) {
        this.lastSubtitle = matched;
        this.onSubtitle(matched);
      }
      this._emitState();
    }

    if (this.analyser && this.freqData && (this.bgmPlaying || this.voPlaying) && !this.muted) {
      this.analyser.getByteFrequencyData(this.freqData);
      const bars = [];
      for (let i = 0; i < 8; i++) {
        bars.push(this.freqData[i * 2] / 255);
      }
      this.onSpectrum(bars);
    } else if (!this.bgmPlaying && !this.voPlaying) {
      this.onSpectrum([0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12]);
    }

    this.rafId = requestAnimationFrame(this._tick);
  }

  async unlockAndPlayAll({ withVoice = true } = {}) {
    this._ensureGraph();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume().catch(() => {});
    }
    this._startLoop();
    try {
      await this.bgmEl.play();
    } catch {
      // autoplay blocked or unavailable
    }
    if (withVoice) {
      this.voEl.currentTime = 0;
      this._duckBgm(true);
      setTimeout(() => {
        this.voEl.play().catch(() => {
          this._duckBgm(false);
        });
      }, 380);
    }
    this._emitState();
  }

  async toggleBgm() {
    this._ensureGraph();
    this._startLoop();
    if (this.bgmEl.paused) {
      await this.bgmEl.play().catch(() => {});
    } else {
      this.bgmEl.pause();
    }
    this._emitState();
  }

  async switchTrack(nextIndex) {
    this._ensureGraph();
    const wasPlaying = !this.bgmEl.paused;
    this.trackIndex = ((nextIndex % AUDIO_TRACKS.length) + AUDIO_TRACKS.length) % AUDIO_TRACKS.length;
    this.bgmEl.src = AUDIO_TRACKS[this.trackIndex].src;
    this.bgmEl.load();
    if (wasPlaying) {
      await this.bgmEl.play().catch(() => {});
    }
    this._emitState();
  }

  async toggleVoiceOver() {
    this._ensureGraph();
    this._startLoop();
    if (this.voEl.paused) {
      if (this.voEl.ended || this.voEl.currentTime > (this.voEl.duration || 40) - 0.5) {
        this.voEl.currentTime = 0;
      }
      this._duckBgm(true);
      await this.voEl.play().catch(() => this._duckBgm(false));
    } else {
      this.voEl.pause();
      this._duckBgm(false);
    }
    this._emitState();
  }

  async replayVoiceOver() {
    this._ensureGraph();
    this._startLoop();
    this.voEl.currentTime = 0;
    this._duckBgm(true);
    await this.voEl.play().catch(() => this._duckBgm(false));
    this._emitState();
  }

  toggleMute() {
    this.muted = !this.muted;
    this._ensureGraph();
    if (this.connected && this.ctx && this.bgmGain && this.voGain) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.voGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(
        this.muted ? 0.001 : (this.voPlaying ? this.bgmDuckVol : this.bgmTargetVol),
        now
      );
      this.voGain.gain.setValueAtTime(this.muted ? 0.001 : 0.95, now);
    } else {
      this.bgmEl.muted = this.muted;
      this.voEl.muted = this.muted;
    }
    this._emitState();
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
    this.bgmEl.pause();
    this.voEl.pause();
    this.bgmEl.src = '';
    this.voEl.src = '';
  }
}
