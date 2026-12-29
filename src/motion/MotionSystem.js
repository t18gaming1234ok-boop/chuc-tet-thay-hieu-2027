import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.85 });

function splitWords(element) {
  if (element.dataset.motionSplit === 'true') return;
  const text = element.textContent || '';
  const parts = text.split(/(\s+)/);
  element.textContent = '';
  element.setAttribute('aria-label', text.trim());

  parts.forEach((part) => {
    if (!part.trim()) {
      element.appendChild(document.createTextNode(part));
      return;
    }
    const mask = document.createElement('span');
    const word = document.createElement('span');
    mask.className = 'motion-word-mask';
    mask.setAttribute('aria-hidden', 'true');
    word.className = 'motion-word';
    word.textContent = part;
    mask.appendChild(word);
    element.appendChild(mask);
  });
  element.dataset.motionSplit = 'true';
}

export class MotionSystem {
  constructor({ onScroll } = {}) {
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onScroll = onScroll || (() => {});
    this.lenis = null;

    if (!this.reduceMotion) {
      this.lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        anchors: false
      });

      this.lenis.on('scroll', () => {
        ScrollTrigger.update();
        this.onScroll();
      });

      this._tickerCb = (time) => {
        if (this.lenis) this.lenis.raf(time * 1000);
      };
      gsap.ticker.add(this._tickerCb);
      gsap.ticker.lagSmoothing(0);
    } else {
      this._nativeScroll = () => this.onScroll();
      window.addEventListener('scroll', this._nativeScroll, { passive: true });
    }

    this._initReveals();
    this._initMagnetic();
    this._initCursor();
    this._initPortraitTilt();

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  _initReveals() {
    const heroWords = document.querySelectorAll('[data-hero-words]');
    heroWords.forEach((el) => splitWords(el));

    if (this.reduceMotion) {
      gsap.set('[data-hero-item], .motion-word', { autoAlpha: 1, clearProps: 'all' });
      return;
    }

    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(
      '.sw-hero-eyebrow',
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.75, ease: 'power3.out' }
    )
      .fromTo(
        '.sw-hero-title .motion-word',
        { yPercent: 112, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: 'power4.out', stagger: 0.045 },
        '-=0.45'
      )
      .fromTo(
        '.sw-hero-lead',
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        '.sw-hero-actions .btn-action',
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
        '-=0.5'
      );

    // Subtle reveal on gallery images when scrolled into view
    gsap.utils.toArray('[data-image-reveal]').forEach((fig) => {
      const img = fig.querySelector('img');
      if (!img) return;
      gsap.fromTo(
        img,
        { scale: 1.07, opacity: 0.72 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: fig, start: 'top 86%', once: true }
        }
      );
    });
  }

  _initMagnetic() {
    if (this.reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.16);
      const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });

      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * strength);
        yTo((e.clientY - r.top - r.height / 2) * strength);
      });
      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  _initCursor() {
    if (this.reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const cursor = document.getElementById('gold-cursor');
    if (!cursor) return;
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.28, ease: 'power3.out' });

    window.addEventListener('pointermove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      cursor.style.opacity = '1';
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      cursor.style.opacity = '0';
    });

    document.querySelectorAll('a, button, input, .gallery-card, .lixi-chip').forEach((target) => {
      target.addEventListener('pointerenter', () => cursor.classList.add('is-active'));
      target.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
    });
  }

  _initPortraitTilt() {
    if (this.reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const frame = document.querySelector('[data-tilt-card]');
    if (!frame) return;
    const rxTo = gsap.quickTo(frame, 'rotateX', { duration: 0.5, ease: 'power3.out' });
    const ryTo = gsap.quickTo(frame, 'rotateY', { duration: 0.5, ease: 'power3.out' });

    frame.addEventListener('pointermove', (e) => {
      const r = frame.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ryTo(px * 7);
      rxTo(-py * 5.5);
    });
    frame.addEventListener('pointerleave', () => {
      rxTo(0);
      ryTo(0);
    });
  }

  scrollTo(y, immediate = false) {
    if (this.lenis && !immediate) {
      this.lenis.scrollTo(y, { duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3.2) });
    } else {
      window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
    }
  }

  stop() {
    if (this.lenis) this.lenis.stop();
  }

  start() {
    if (this.lenis) this.lenis.start();
  }

  dispose() {
    if (this._tickerCb) gsap.ticker.remove(this._tickerCb);
    if (this._nativeScroll) window.removeEventListener('scroll', this._nativeScroll);
    if (this.lenis) this.lenis.destroy();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  }
}
