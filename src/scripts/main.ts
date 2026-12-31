import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLoaders, loadProgress, markEntered, onEnter, reducedMotion, finePointer } from './state';
import { prefetch } from 'astro:prefetch';
import { setSound, isSoundOn, onSoundChange, tick, wantsSound } from './sound';

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

/* ==========================================================================
   Smooth scroll
   ========================================================================== */
export const lenis = reducedMotion
  ? null
  : new Lenis({ lerp: 0.13 });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
(window as any).__lenis = lenis;

function lockScroll(lock: boolean) {
  if (lenis) lock ? lenis.stop() : lenis.start();
  document.body.classList.toggle('is-locked', lock);
}

/* ==========================================================================
   Intro / curtain / enter
   ========================================================================== */
const intro = $('[data-intro]');
const curtain = $('.curtain__panel');

function enter() {
  markEntered();
  revealHeaderChrome();
}

function revealHeaderChrome() {
  gsap.fromTo(
    ['.header__logo', '.header__nav a', '.eyes', '.bbar__l > *', '.bbar__c', '.bbar__r'],
    { y: -14, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'expo.out', clearProps: 'transform,opacity' },
  );
}

async function runIntro() {
  if (!intro) return;
  lockScroll(true);
  const count = $('[data-intro-count]', intro)!;
  // Let page scripts register their loaders (they run in the same task queue)
  await new Promise((r) => setTimeout(r, 0));
  const fonts = document.fonts?.ready ?? Promise.resolve();
  let done = false;
  Promise.all([fonts, ...getLoaders()]).then(() => (done = true));
  const minTime = performance.now() + 1400;
  let shown = 0;
  let last = performance.now();
  await new Promise<void>((resolve) => {
    const step = () => {
      const now = performance.now();
      const dt = (now - last) / 1000;
      last = now;
      const target = done && now > minTime ? 100 : Math.min(96, loadProgress() * 100 * 0.6 + Math.min(40, (now - (minTime - 1400)) / 35));
      shown += (target - shown) * Math.min(1, dt * 7);
      if (done && now > minTime + 900) shown = 100;
      count.textContent = String(Math.round(shown)).padStart(2, '0');
      if (shown > 99.4 && done) return resolve();
      requestAnimationFrame(step);
    };
    step();
  });
  intro.classList.add('is-ready');
  $$<HTMLButtonElement>('[data-enter]', intro).forEach((b) => (b.disabled = false));
  $<HTMLButtonElement>('[data-enter="sound"]', intro)?.focus({ preventScroll: true });

  await new Promise<void>((resolve) => {
    $$<HTMLButtonElement>('[data-enter]', intro).forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.enter === 'sound') setSound(true);
        resolve();
      }),
    );
  });
  try {
    sessionStorage.setItem('gl-entered', '1');
  } catch {}

  gsap.to(intro.querySelector('.intro__inner'), { y: -30, opacity: 0, duration: 0.8, ease: 'power3.in' });
  gsap.to(intro.querySelector('.intro__mute'), { opacity: 0, duration: 0.4 });
  await gsap.to(intro, { opacity: 0, duration: 1.2, ease: 'power2.inOut', delay: 0.35 });
  intro.remove();
  html.classList.remove('has-intro');
  lockScroll(false);
  enter();
}

async function runArrival() {
  if (!curtain) return enter();
  // Wait for page loaders briefly so the scene does not pop in under the curtain
  await new Promise((r) => setTimeout(r, 0));
  await Promise.race([Promise.all(getLoaders()), new Promise((r) => setTimeout(r, 700))]);
  enter();
  await gsap.to(curtain, { yPercent: -100, duration: 0.65, ease: 'power3.inOut' });
  html.classList.remove('is-arriving');
  gsap.set(curtain, { clearProps: 'transform' });
}

if (html.classList.contains('has-intro')) runIntro();
else if (html.classList.contains('is-arriving')) runArrival();
else enter();

// Leave: cover the page, then navigate
function isInternal(a: HTMLAnchorElement) {
  if (a.target === '_blank' || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname === location.pathname && url.hash) return false;
  return true;
}

let leaving = false;
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (!isInternal(a)) return;
  e.preventDefault();
  if (leaving) return;
  tick('click');
  const href = a.href;
  closeMenu();
  try {
    sessionStorage.setItem('gl-nav', '1');
  } catch {}
  if (reducedMotion || !curtain) {
    location.href = href;
    return;
  }
  leaving = true;
  prefetch(href);
  // y: 0 clears the pixel offset GSAP reads from the stylesheet; without it the
  // panel stays parked below the screen and the wait has nothing to show
  gsap.fromTo(
    curtain,
    { y: 0, yPercent: 100 },
    { yPercent: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => (location.href = href) },
  );
});

// Back/forward cache: make sure the curtain is not left covering the page
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  leaving = false;
  if (curtain) gsap.set(curtain, { y: 0, yPercent: 100 });
});

/* ==========================================================================
   Menu
   ========================================================================== */
const menuBtn = $<HTMLButtonElement>('[data-menu-toggle]');
const menu = $('[data-menu]');

function openMenu() {
  html.classList.add('menu-open');
  menu?.setAttribute('aria-hidden', 'false');
  menuBtn?.setAttribute('aria-expanded', 'true');
  menuBtn?.setAttribute('aria-label', 'Cerrar menú');
  tick('click');
}
function closeMenu() {
  if (!html.classList.contains('menu-open')) return;
  html.classList.remove('menu-open');
  menu?.setAttribute('aria-hidden', 'true');
  menuBtn?.setAttribute('aria-expanded', 'false');
  menuBtn?.setAttribute('aria-label', 'Abrir menú');
}
menuBtn?.addEventListener('click', () => (html.classList.contains('menu-open') ? closeMenu() : openMenu()));
$$('[data-menu-close]').forEach((el) => el.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

/* ==========================================================================
   Eyes follow the pointer, and blink now and then
   ========================================================================== */
const eyes = $$('.eyes__eye i');
// The header is fixed, so the eyes only move when the window is resized
let eyeCentres: { x: number; y: number }[] = [];
const measureEyes = () =>
  (eyeCentres = eyes.map((eye) => {
    // The header is fixed, so viewport coordinates stay valid while scrolling
    const r = eye.parentElement!.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }));
if (menuBtn) {
  measureEyes();
  window.addEventListener('resize', measureEyes);
}
let mx = innerWidth / 2;
let my = innerHeight / 2;
window.addEventListener(
  'pointermove',
  (e) => {
    mx = e.clientX;
    my = e.clientY;
    eyes.forEach((eye, i) => {
      const c = eyeCentres[i];
      if (!c) return;
      const a = Math.atan2(my - c.y, mx - c.x);
      eye.style.setProperty('--ex', `${Math.cos(a) * 1.6}px`);
      eye.style.setProperty('--ey', `${Math.sin(a) * 1.6}px`);
    });
  },
  { passive: true },
);
(function blink() {
  setTimeout(() => {
    menuBtn?.classList.add('is-blink');
    setTimeout(() => menuBtn?.classList.remove('is-blink'), 130);
    blink();
  }, 2500 + Math.random() * 4000);
})();

/* ==========================================================================
   Clock (Sevilla)
   ========================================================================== */
const clocks = $$('[data-clock]');
const fmt = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
const updateClock = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
updateClock();
setInterval(updateClock, 15000);

/* ==========================================================================
   Sound toggle
   ========================================================================== */
const soundBtn = $<HTMLButtonElement>('[data-sound-toggle]');
soundBtn?.addEventListener('click', () => setSound(!isSoundOn()));
onSoundChange((on) => {
  soundBtn?.classList.toggle('is-on', on);
  soundBtn?.setAttribute('aria-pressed', String(on));
  soundBtn?.setAttribute('aria-label', on ? 'Silenciar sonido ambiente' : 'Activar sonido ambiente');
});
// Sound stays on across pages, but browsers need a gesture to start audio
if (wantsSound() && !html.classList.contains('has-intro')) {
  soundBtn?.classList.add('is-on');
  const resume = () => {
    setSound(true);
    window.removeEventListener('pointerdown', resume);
    window.removeEventListener('keydown', resume);
  };
  window.addEventListener('pointerdown', resume);
  window.addEventListener('keydown', resume);
}
document.addEventListener('pointerover', (e) => {
  const t = (e.target as HTMLElement).closest('a, button');
  if (t && !t.contains(e.relatedTarget as Node)) tick('hover');
});

/* ==========================================================================
   Cursor
   ========================================================================== */
const cursor = $('.cursor');
if (cursor && finePointer) {
  const label = $('[data-cursor-label]', cursor)!;
  let cx = mx;
  let cy = my;
  gsap.ticker.add(() => {
    if (Math.abs(mx - cx) + Math.abs(my - cy) < 0.1) return;
    cx += (mx - cx) * 0.28;
    cy += (my - cy) * 0.28;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
  });
  document.addEventListener('pointerover', (e) => {
    const el = e.target as HTMLElement;
    const lab = el.closest<HTMLElement>('[data-cursor]');
    if (lab) {
      label.textContent = lab.dataset.cursor || '';
      cursor.classList.add('has-label');
    } else cursor.classList.remove('has-label');
    cursor.classList.toggle('is-link', !!el.closest('a, button, input, textarea, label, select'));
  });
  document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cursor.classList.remove('is-hidden'));
}

/* ==========================================================================
   Magnetic elements
   ========================================================================== */
if (finePointer && !reducedMotion) {
  $$('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.3;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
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

/* ==========================================================================
   Header hides on scroll down
   ========================================================================== */
const header = $('[data-header]');
const bbar = $('[data-bbar]');
let lastY = 0;
const onScroll = (y: number) => {
  if (!html.classList.contains('menu-open')) header?.classList.toggle('is-hidden', y > 200 && y > lastY);
  bbar?.classList.toggle('is-compact', y > innerHeight * 0.4);
  lastY = y;
};
if (lenis) lenis.on('scroll', ({ scroll }: { scroll: number }) => onScroll(scroll));
else window.addEventListener('scroll', () => onScroll(scrollY), { passive: true });

/* ==========================================================================
   Text splitting + reveals
   ========================================================================== */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  const walk = (node: Node): Node[] => {
    if (node.nodeType === 3) {
      return (node.textContent || '').split(/(\s+)/).map((part) => {
        if (/^\s+$/.test(part) || part === '') return document.createTextNode(part);
        const outer = document.createElement('span');
        outer.className = 'split-line';
        outer.style.display = 'inline-block';
        const inner = document.createElement('span');
        inner.textContent = part;
        outer.appendChild(inner);
        return outer;
      });
    }
    if (node.nodeType === 1 && (node as HTMLElement).tagName !== 'BR') {
      const clone = node.cloneNode(false) as HTMLElement;
      Array.from(node.childNodes).forEach((c) => walk(c).forEach((n) => clone.appendChild(n)));
      return [clone];
    }
    return [node.cloneNode(true)];
  };
  const out = Array.from(el.childNodes).flatMap(walk);
  el.replaceChildren(...out);
}

onEnter(() => {
  // Words rising from a mask
  $$('[data-split]').forEach((el) => {
    splitWords(el);
    const words = $$('.split-line > span', el);
    if (reducedMotion) return;
    gsap.set(words, { yPercent: 115 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () =>
        gsap.to(words, {
          yPercent: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: Number(el.dataset.stagger || 0.035),
          delay: Number(el.dataset.delay || 0),
          clearProps: 'transform',
        }),
    });
  });

  // Paragraph words that light up as you scroll past
  $$('[data-scrub]').forEach((el) => {
    splitWords(el);
    const words = $$('.split-line > span', el);
    if (reducedMotion) return;
    gsap.fromTo(
      words,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
      },
    );
  });

  // Simple fades and clip reveals
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const el = en.target as HTMLElement;
          setTimeout(() => el.classList.add('is-in'), Number(el.dataset.delay || 0) * 1000);
          io.unobserve(el);
        }
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  $$('[data-fade], [data-clip]').forEach((el) => io.observe(el));

  // Lines that draw in
  $$('[data-line]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  // Parallax
  if (!reducedMotion)
    $$('[data-parallax]').forEach((el) => {
      const amt = Number(el.dataset.parallax) || 0.15;
      gsap.fromTo(
        el,
        { yPercent: -amt * 100 },
        { yPercent: amt * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });

  // Counters
  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count);
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(obj, { v: to, duration: 2, ease: 'expo.out', onUpdate: () => (el.textContent = String(Math.round(obj.v))) }),
    });
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
});

window.addEventListener('load', () => ScrollTrigger.refresh());

/* ==========================================================================
   Nothing moves off screen: loops and videos rest until they are seen
   ========================================================================== */
const rest = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (target instanceof HTMLVideoElement) {
        if (isIntersecting && !reducedMotion) target.play().catch(() => {});
        else target.pause();
      } else target.classList.toggle('is-resting', !isIntersecting);
    }),
  { rootMargin: '100px' },
);
$$('.marquee, .reel, .st-tech__row, .bp__panel, video[autoplay]').forEach((el) => rest.observe(el));

/* ==========================================================================
   Marquees pick up speed with the scroll, then settle
   ========================================================================== */
if (lenis && !reducedMotion) {
  const loops = $$('.marquee__track, .st-tech__track').flatMap((el) => el.getAnimations());
  let rate = 1;
  if (loops.length)
    gsap.ticker.add(() => {
      const want = 1 + Math.min(4, Math.abs(lenis.velocity) * 0.08);
      if (Math.abs(want - rate) < 0.01) return;
      rate += (want - rate) * 0.08;
      loops.forEach((a) => (a.playbackRate = rate));
    });
}

export { gsap, ScrollTrigger };
