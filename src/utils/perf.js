import {useSyncExternalStore} from 'react';

const KEY = 'vanilla:fx';
const MODES = ['auto', 'lite', 'full'];
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const guess = () => {
  const n = typeof navigator === 'undefined' ? {} : navigator;
  if (n.connection?.saveData) return 'lite';
  if ((n.deviceMemory && n.deviceMemory <= 2) || (n.hardwareConcurrency && n.hardwareConcurrency <= 2)) return 'lite';
  return 'full';
};

let mode = MODES.includes(read()) ? read() : 'auto';
let auto = guess();
const subs = new Set();

export const fx = () => mode === 'auto' ? auto : mode;
export const lite = () => fx() === 'lite';
export const fxMode = () => mode;
export const onFx = fn => { subs.add(fn); return () => subs.delete(fn); };
const emit = () => { document.documentElement.dataset.fx = fx(); subs.forEach(fn => fn()); };

export function cycleFx() {
  mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
  try { mode === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, mode); } catch { /* private mode */ }
  emit();
  watch();
}

export function useFx() {
  const m = useSyncExternalStore(onFx, fxMode);
  return [m, useSyncExternalStore(onFx, fx)];
}

// In auto mode, drop to lite if the page keeps rendering below ~30fps.
let watching = false;
function watch() {
  if (watching || mode !== 'auto' || auto === 'lite' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  watching = true;
  let frames = 0, start = 0, bad = 0;
  const step = now => {
    if (mode !== 'auto' || auto === 'lite') { watching = false; return; }
    if (document.hidden || !start) { start = now; frames = 0; }
    frames++;
    if (now - start > 3000) {
      bad = frames / ((now - start) / 1000) < 30 ? bad + 1 : 0;
      start = now; frames = 0;
      if (bad >= 2) { auto = 'lite'; emit(); watching = false; return; }
    }
    requestAnimationFrame(step);
  };
  setTimeout(() => requestAnimationFrame(step), 2500);
}

export function startFx() {
  document.documentElement.dataset.fx = fx();
  watch();
}
