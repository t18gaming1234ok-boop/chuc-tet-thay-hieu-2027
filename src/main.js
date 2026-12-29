import './styles/main.css';
import { CHAPTERS, MOODS, MOOD_ORDER } from './data/chapters.js';
import { LIXI_CARDS, GALLERY_ITEMS, INITIAL_LANTERN_WISHES } from './data/wishes.js';
import { TetWorld } from './scene/TetWorld.js';
import { ScrollTour } from './motion/ScrollTour.js';
import { MotionSystem } from './motion/MotionSystem.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { FireworksStage, LanternStage } from './effects/CelebrationStages.js';
import {
  playHoverChime,
  playClickBell,
  playLixiOpen,
  setSfxEnabled
} from './audio/UiSounds.js';

const STORAGE_WISHES_KEY = 'tet-2027-thay-hieu-wishes';

// DOM refs
const viewport = document.getElementById('viewport');
const fallback = document.getElementById('webgl-fallback');
const entryOverlay = document.getElementById('entry-overlay');
const moodPillsEl = document.getElementById('mood-pills');
const railEl = document.getElementById('sw-rail');
const scrollCueEl = document.getElementById('scroll-cue');
const galleryGridEl = document.getElementById('gallery-grid');
const lixiRowEl = document.getElementById('lixi-row');
const wishFormEl = document.getElementById('wish-form');
const wishInputEl = document.getElementById('wish-input');
const wishListEl = document.getElementById('wish-list');

const subtitleRibbon = document.getElementById('subtitle-ribbon');
const eqBars = Array.from(document.querySelectorAll('#eq-bars .eq-bar'));
const dockTrackTitle = document.getElementById('dock-track-title');
const dockStatusLabel = document.getElementById('dock-status-label');
const btnBgmToggle = document.getElementById('btn-bgm-toggle');
const btnTrackNext = document.getElementById('btn-track-next');
const btnVoToggle = document.getElementById('btn-vo-toggle');
const btnMuteToggle = document.getElementById('btn-mute-toggle');
const btnOrbitToggle = document.getElementById('btn-orbit-toggle');
const btnHdToggle = document.getElementById('btn-hd-toggle');
const btnFireworksTop = document.getElementById('btn-fireworks-top');
const btnLanternTop = document.getElementById('btn-lantern-top');

const stageFireworksEl = document.getElementById('stage-fireworks');
const canvasFireworksEl = document.getElementById('canvas-fireworks');
const fwStageCountEl = document.getElementById('fw-stage-count');
const stageLanternEl = document.getElementById('stage-lantern');
const canvasLanternEl = document.getElementById('canvas-lantern');
const lanternStageQuoteEl = document.getElementById('lantern-stage-quote');
const lanternStageFormEl = document.getElementById('lantern-stage-form');
const lanternStageInputEl = document.getElementById('lantern-stage-input');

const lixiModalBackdrop = document.getElementById('lixi-modal-backdrop');
const lixiModalKanji = document.getElementById('lixi-modal-kanji');
const lixiModalTitle = document.getElementById('lixi-modal-title');
const lixiModalCouplet = document.getElementById('lixi-modal-couplet');
const lixiModalWish = document.getElementById('lixi-modal-wish');
const lixiModalLucky = document.getElementById('lixi-modal-lucky');

const lightboxBackdrop = document.getElementById('lightbox-backdrop');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCaption = document.getElementById('lightbox-caption');

// 1. Build dynamic UI elements
const moodButtons = {};
MOOD_ORDER.forEach((moodId) => {
  const m = MOODS[moodId];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'chip-btn';
  btn.textContent = m.label;
  btn.addEventListener('click', () => {
    playClickBell();
    world?.setManualMood(moodId);
    setActiveMoodPill(moodId);
  });
  moodPillsEl.appendChild(btn);
  moodButtons[moodId] = btn;
});

function setActiveMoodPill(moodId) {
  Object.entries(moodButtons).forEach(([id, btn]) => {
    btn.classList.toggle('is-active', id === moodId);
  });
}
setActiveMoodPill('twilight');

const railButtons = CHAPTERS.map((ch, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rail-btn' + (idx === 0 ? ' is-active' : '');
  btn.textContent = ch.num;
  btn.dataset.label = ch.shortTitle;
  btn.setAttribute('aria-label', `Tới chương ${ch.num}: ${ch.shortTitle}`);
  btn.addEventListener('click', () => {
    playClickBell();
    goToChapter(idx);
  });
  railEl.appendChild(btn);
  return btn;
});

function setActiveRail(idx) {
  railButtons.forEach((b, i) => b.classList.toggle('is-active', i === idx));
}

// Gallery cards
GALLERY_ITEMS.forEach((item) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gallery-card';
  btn.innerHTML = `
    <figure data-image-reveal>
      <img src="${item.src}" alt="${item.alt}" loading="lazy" />
    </figure>
    <div class="gallery-meta">
      <strong>${item.title}</strong>
      <span>${item.caption}</span>
    </div>
  `;
  btn.addEventListener('click', () => {
    playClickBell();
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxBackdrop.classList.add('is-open');
  });
  galleryGridEl.appendChild(btn);
});

// Lì Xì picker buttons
const lixiButtons = LIXI_CARDS.map((card, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lixi-chip';
  btn.innerHTML = `<span class="lixi-kanji">${card.kanji}</span><span class="lixi-sub">${card.title}</span>`;
  btn.addEventListener('click', () => openLixi(idx));
  btn.addEventListener('pointerenter', () => playHoverChime());
  lixiRowEl.appendChild(btn);
  return btn;
});

function openLixi(idx) {
  const card = LIXI_CARDS[idx];
  if (!card) return;
  playLixiOpen();
  world?.markLixiOpened(idx);
  lixiButtons[idx]?.classList.add('is-opened');

  lixiModalKanji.textContent = card.kanji;
  lixiModalTitle.textContent = card.title;
  lixiModalCouplet.textContent = `“${card.couplet}”`;
  lixiModalWish.textContent = card.wish;
  lixiModalLucky.textContent = `${card.blessing} · ${card.lucky}`;
  lixiModalBackdrop.classList.add('is-open');
}

// Persistent wishes
function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_WISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_LANTERN_WISHES.slice();
}

let wishes = loadWishes();
function renderWishes() {
  wishListEl.innerHTML = '';
  wishes.slice().reverse().slice(0, 8).forEach((text) => {
    const pill = document.createElement('span');
    pill.className = 'wish-pill';
    pill.textContent = text;
    wishListEl.appendChild(pill);
  });
}
renderWishes();

// 2. Audio Engine (BGM + Neural Vietnamese Voice-Over 2027 + ducking)
const audio = new AudioEngine({
  onStateChange(st) {
    dockTrackTitle.textContent = st.track.title;
    btnBgmToggle.classList.toggle('is-active', st.bgmPlaying);
    btnVoToggle.classList.toggle('is-active', st.voPlaying);
    btnMuteToggle.classList.toggle('is-active', st.muted);
    btnMuteToggle.textContent = st.muted ? 'Tắt Tiếng' : 'Tiếng';

    if (st.muted) {
      dockStatusLabel.textContent = 'Đã tắt tiếng';
    } else if (st.voPlaying) {
      dockStatusLabel.textContent = `Đang đọc lời chúc ${Math.floor(st.voTime)}s`;
    } else if (st.bgmPlaying) {
      dockStatusLabel.textContent = 'Đang phát nhạc xuân';
    } else {
      dockStatusLabel.textContent = 'Sẵn sàng';
    }
    setSfxEnabled(!st.muted);
  },
  onSubtitle(line) {
    if (line) {
      subtitleRibbon.textContent = `“${line}”`;
      subtitleRibbon.classList.add('is-visible');
    } else {
      subtitleRibbon.classList.remove('is-visible');
    }
  },
  onSpectrum(bars) {
    eqBars.forEach((bar, i) => {
      const val = bars[i] ?? 0.1;
      bar.style.height = `${Math.max(3, Math.round(3 + val * 14))}px`;
    });
  }
});

// 3. Three.js Persistent World + Scroll Tour + Lenis/GSAP
let world = null;
try {
  world = new TetWorld(viewport, {
    onLixiClick: (idx) => openLixi(idx),
    onLixiHover: (idx) => { if (idx >= 0) playHoverChime(); },
    onMoodAutoChange: (moodId) => setActiveMoodPill(moodId),
    onContextLost: () => fallback.classList.remove('hidden')
  });
  fallback.classList.add('hidden');
} catch (err) {
  console.warn('WebGL unavailable, using static fallback poster:', err);
  fallback.classList.remove('hidden');
}

const chapterEls = Array.from(document.querySelectorAll('.sw-chapter'));
const tour = new ScrollTour({
  chapters: chapterEls,
  onProgress(p) {
    world?.setScrollProgress(p);
    if (scrollCueEl) {
      scrollCueEl.style.opacity = String(Math.max(0, 1 - p * 12));
    }
  },
  onChapterChange(idx) {
    setActiveRail(idx);
  }
});

const motion = new MotionSystem({
  onScroll() {
    tour.update();
  }
});

// 3b. Dedicated Full-Screen Fireworks & Moonlit Lotus Lantern Stages
function persistWish(txt) {
  wishes.push(txt);
  try {
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes.slice(-24)));
  } catch {
    // ignore storage errors
  }
  renderWishes();
  world?.releaseWishLantern();
}

const fireworksStage = new FireworksStage(stageFireworksEl, canvasFireworksEl, {
  countEl: fwStageCountEl,
  onOpen: () => motion.stop(),
  onClose: () => {
    if (!isOrbit) motion.start();
    world?.triggerFireworks(2);
  }
});

const lanternStage = new LanternStage(stageLanternEl, canvasLanternEl, {
  quoteEl: lanternStageQuoteEl,
  onOpen: () => motion.stop(),
  onClose: () => {
    if (!isOrbit) motion.start();
  },
  onNewWish: (txt) => persistWish(txt)
});

function goToChapter(idx) {
  if (document.body.classList.contains('free-orbit')) {
    setOrbitMode(false);
  }
  const y = tour.getChapterCenter(idx);
  motion.scrollTo(y);
}

let isOrbit = false;
function setOrbitMode(active) {
  isOrbit = Boolean(active);
  document.body.classList.toggle('free-orbit', isOrbit);
  btnOrbitToggle.classList.toggle('is-active', isOrbit);
  world?.setMode(isOrbit ? 'orbit' : 'scroll');
  if (isOrbit) {
    motion.stop();
  } else {
    motion.start();
    tour.update();
  }
}

let isHd200 = false;
function toggleHd200() {
  isHd200 = !isHd200;
  btnHdToggle.classList.toggle('is-active', isHd200);
  world?.setHdMode(isHd200 ? 'fixed200' : 'auto');
}

// 4. Event Wiring
function dismissEntry(withAudio) {
  entryOverlay.classList.add('is-dismissed');
  if (withAudio) {
    playClickBell();
    world?.triggerFireworks(2);
    audio.unlockAndPlayAll({ withVoice: true });
  }
}

document.getElementById('btn-enter-sound').addEventListener('click', () => dismissEntry(true));
document.getElementById('btn-enter-silent').addEventListener('click', () => dismissEntry(false));

document.getElementById('btn-hero-explore').addEventListener('click', () => {
  playClickBell();
  goToChapter(1);
});
document.getElementById('btn-hero-voice').addEventListener('click', () => {
  playClickBell();
  audio.replayVoiceOver();
});
document.getElementById('btn-hero-orbit').addEventListener('click', () => {
  playClickBell();
  setOrbitMode(true);
});
document.getElementById('btn-ch3-voice').addEventListener('click', () => {
  playClickBell();
  audio.replayVoiceOver();
});
document.getElementById('btn-ch3-next').addEventListener('click', () => {
  playClickBell();
  goToChapter(3);
});
document.getElementById('brand-home').addEventListener('click', (e) => {
  e.preventDefault();
  playClickBell();
  world?.resetAutoMood();
  goToChapter(0);
});

btnFireworksTop.addEventListener('click', () => {
  playClickBell();
  fireworksStage.open();
});
btnLanternTop.addEventListener('click', () => {
  playClickBell();
  lanternStage.open(wishes[wishes.length - 1] || '');
});
document.getElementById('btn-finale-fireworks').addEventListener('click', () => {
  playClickBell();
  fireworksStage.open();
});
document.getElementById('btn-fw-salvo').addEventListener('click', () => {
  fireworksStage.launchGrandSalvo();
});
document.getElementById('btn-fw-close').addEventListener('click', () => {
  playClickBell();
  fireworksStage.close();
});
document.getElementById('btn-lantern-close').addEventListener('click', () => {
  playClickBell();
  lanternStage.close();
});
lanternStageFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const txt = lanternStageInputEl.value.trim();
  if (!txt) return;
  lanternStage.releaseLantern(txt, true);
  lanternStageInputEl.value = '';
});

btnOrbitToggle.addEventListener('click', () => {
  playClickBell();
  setOrbitMode(!isOrbit);
});
document.getElementById('btn-orbit-exit').addEventListener('click', () => {
  playClickBell();
  setOrbitMode(false);
});
btnHdToggle.addEventListener('click', () => {
  playClickBell();
  toggleHd200();
});

btnBgmToggle.addEventListener('click', () => {
  playClickBell();
  audio.toggleBgm();
});
btnTrackNext.addEventListener('click', () => {
  playClickBell();
  audio.switchTrack(audio.trackIndex + 1);
});
btnVoToggle.addEventListener('click', () => {
  playClickBell();
  audio.toggleVoiceOver();
});
btnMuteToggle.addEventListener('click', () => {
  audio.toggleMute();
});

wishFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const txt = wishInputEl.value.trim() || 'Kính chúc Thầy Hiếu năm mới Đinh Mùi 2027 an khang thịnh vượng, vạn sự như ý!';
  persistWish(txt);
  wishInputEl.value = '';
  lanternStage.open(txt);
});

// Modals
document.getElementById('lixi-modal-close').addEventListener('click', () => {
  playClickBell();
  lixiModalBackdrop.classList.remove('is-open');
});
lixiModalBackdrop.addEventListener('click', (e) => {
  if (e.target === lixiModalBackdrop) lixiModalBackdrop.classList.remove('is-open');
});

document.getElementById('lightbox-close').addEventListener('click', () => {
  lightboxBackdrop.classList.remove('is-open');
});
lightboxBackdrop.addEventListener('click', (e) => {
  if (e.target === lightboxBackdrop) lightboxBackdrop.classList.remove('is-open');
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'Escape') {
    fireworksStage.close();
    lanternStage.close();
    lixiModalBackdrop.classList.remove('is-open');
    lightboxBackdrop.classList.remove('is-open');
  } else if (e.key === 'o' || e.key === 'O') {
    setOrbitMode(!isOrbit);
  } else if (e.key === 'h' || e.key === 'H') {
    document.body.classList.toggle('hud-hidden');
  } else if (e.key === 'f' || e.key === 'F') {
    fireworksStage.open();
  } else if (e.key === 'r' || e.key === 'R') {
    world?.resetAutoMood();
    goToChapter(0);
  }
});

// Cleanup on unload
window.addEventListener('beforeunload', () => {
  fireworksStage.dispose();
  lanternStage.dispose();
  tour.dispose();
  motion.dispose();
  audio.dispose();
  world?.dispose();
});
