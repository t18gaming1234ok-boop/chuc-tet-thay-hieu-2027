function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class ScrollTour {
  constructor({ chapters, onProgress, onChapterChange }) {
    this.chapters = Array.from(chapters);
    this.onProgress = onProgress || (() => {});
    this.onChapterChange = onChapterChange || (() => {});
    this.activeIdx = 0;
    this.progress = 0;
    this.centers = [];

    this.measure = this.measure.bind(this);
    this.update = this.update.bind(this);

    this.measure();
    this.update();
    window.addEventListener('resize', this.measure, { passive: true });
  }

  measure() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    this.centers = this.chapters.map((sec, idx) => {
      if (idx === 0) return 0;
      if (idx === this.chapters.length - 1) return maxScroll;
      return clamp(sec.offsetTop + (sec.offsetHeight - window.innerHeight) * 0.5, 0, maxScroll);
    });
  }

  readProgress() {
    if (!this.centers.length) this.measure();
    const sy = window.scrollY || 0;
    const lastIdx = this.centers.length - 1;
    if (lastIdx <= 0) return 0;
    if (sy <= this.centers[0]) return 0;
    if (sy >= this.centers[lastIdx]) return 1;

    for (let i = 0; i < lastIdx; i++) {
      if (sy >= this.centers[i] && sy <= this.centers[i + 1]) {
        const localT = clamp((sy - this.centers[i]) / Math.max(1, this.centers[i + 1] - this.centers[i]), 0, 1);
        const eased = localT * localT * (3 - 2 * localT);
        return (i + lerp(localT, eased, 0.35)) / lastIdx;
      }
    }
    return 0;
  }

  update() {
    const p = this.readProgress();
    this.progress = p;
    this.onProgress(p);

    const segCount = Math.max(1, this.chapters.length - 1);
    const active = Math.round(p * segCount);
    if (active !== this.activeIdx) {
      this.activeIdx = active;
      this.onChapterChange(active);
    }

    // Update chapter card visibility safely (never animate backdrop-filter ancestor wrappers)
    this.chapters.forEach((sec, idx) => {
      const card = sec.querySelector('.sw-card');
      if (!card) return;
      const dist = Math.abs(p * segCount - idx);
      const vis = clamp(1.0 - Math.max(0, dist - 0.24) * 1.65, 0.14, 1.0);
      if (vis >= 0.99) {
        card.style.opacity = '';
        card.style.transform = '';
      } else {
        const dy = clamp((p * segCount - idx) * -12, -16, 16);
        card.style.opacity = vis.toFixed(3);
        card.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
      }
    });
  }

  getChapterCenter(idx) {
    this.measure();
    const clamped = clamp(idx, 0, this.centers.length - 1);
    return this.centers[clamped] || 0;
  }

  dispose() {
    window.removeEventListener('resize', this.measure);
  }
}
