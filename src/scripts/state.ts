// Tiny shared state between the global script and page scripts (the 3D scene,
// the gallery…). Page scripts register what the curtain waits for, and
// subscribe to the moment the visitor actually "enters" the site.

const loaders: Promise<unknown>[] = [];
let entered = false;
const enterCbs: Array<() => void> = [];

export function registerLoader(p: Promise<unknown>) {
  loaders.push(p);
}

export function getLoaders() {
  return loaders;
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
