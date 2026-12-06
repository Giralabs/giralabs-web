// Tiny shared state between the global script and page scripts (the 3D scene,
// the gallery…). Page scripts register what the intro has to wait for, and
// subscribe to the moment the visitor actually "enters" the site.

const loaders: Promise<unknown>[] = [];
const progressFns: Array<() => number> = [];
let entered = false;
const enterCbs: Array<() => void> = [];

export function registerLoader(p: Promise<unknown>, progress?: () => number) {
  loaders.push(p);
  if (progress) progressFns.push(progress);
}

export function getLoaders() {
  return loaders;
}

export function loadProgress(): number {
  if (!progressFns.length) return 1;
  return progressFns.reduce((a, f) => a + f(), 0) / progressFns.length;
}

export function onEnter(cb: () => void) {
  if (entered) cb();
  else enterCbs.push(cb);
}

export function markEntered() {
  if (entered) return;
  entered = true;
  enterCbs.splice(0).forEach((cb) => cb());
}

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const finePointer =
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
