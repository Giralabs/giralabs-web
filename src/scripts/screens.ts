import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** The pinned horizontal strip of screens of the case studies. */
export function pinScreens() {
  const section = document.querySelector<HTMLElement>('[data-screens]')!;
  const track = document.querySelector<HTMLElement>('[data-screens-track]')!;
  const bar = document.querySelector<HTMLElement>('[data-screens-bar]')!;
  const idx = document.querySelector<HTMLElement>('[data-screen-i]')!;
  const total = track.querySelectorAll('.screen').length;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          bar.style.transform = `scaleX(${self.progress})`;
          idx.textContent = String(Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1))).padStart(2, '0');
        },
      },
    });
    // Phones tilt with scroll velocity
    track.querySelectorAll<HTMLElement>('.screen__phone').forEach((p) => {
      gsap.fromTo(p, { rotate: 6, y: 40 }, {
        rotate: -6, y: -40, ease: 'none',
        scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
      });
    });
  });
}
