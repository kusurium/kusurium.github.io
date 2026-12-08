import {useEffect, useRef} from 'react';
import {lite, onFx} from '../utils/perf';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const PAL = [[2, 6, 20], [4, 12, 36], [7, 21, 58], [10, 32, 86], [14, 46, 118], [20, 64, 150]];
const SCALE = 3;
const fishSprite = ['..##...', '.####.#', '#######', '.####.#', '..##...'];

export function Backdrop({depth = 0}) {
  const ref = useRef(null);
  const depthRef = useRef(depth);
  depthRef.current = depth;
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, h = 0, base, stars = [], bubbles = [], schools = [], meteors = [], raf = 0, last = 0;
    const rnd = (a, b) => a + Math.random() * (b - a);

    function resize() {
      w = Math.ceil(innerWidth / SCALE); h = Math.ceil(innerHeight / SCALE);
      canvas.width = w; canvas.height = h;
      base = ctx.createImageData(w, h);
      stars = Array.from({length: Math.round(w * h / 260)}, () => ({x: rnd(0, w) | 0, y: rnd(0, h * .62) | 0, p: rnd(0, 6.3), s: rnd(.6, 2.2), big: Math.random() < .06}));
      bubbles = Array.from({length: Math.round(w / 9)}, () => ({x: rnd(0, w), y: rnd(h * .5, h), v: rnd(4, 12), p: rnd(0, 6)}));
      schools = Array.from({length: 3}, (_, i) => ({x: rnd(0, w), y: h * (.66 + i * .1), v: rnd(5, 11) * (i % 2 ? -1 : 1), n: 4 + i * 2, p: rnd(0, 6)}));
      paintBase();
    }
    function paintBase() {
      const d = base.data, horizon = .58;
      for (let y = 0; y < h; y++) {
        const t = y / h;
        const v = t < horizon ? 1.2 + (t / horizon) * 2.6 : 3.8 - ((t - horizon) / (1 - horizon)) * 3.7;
        for (let x = 0; x < w; x++) {
          const glow = Math.max(0, 1 - Math.hypot((x - w * .78) / (w * .35), (y - h * .2) / (h * .3)));
          const lv = Math.max(0, Math.min(5, Math.floor(v + glow * 1.4 + BAYER[(x & 3) + (y & 3) * 4] - .5)));
          const [r, g, b] = PAL[lv], i = (y * w + x) * 4;
          d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
        }
      }
    }
    let frameBuf, d32, base32;
    const hex = {};
    const col = c => hex[c] ??= (() => { const n = parseInt(c.slice(1), 16); return (255 << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16); })();
    function px(x, y, c) {
      x |= 0; y |= 0;
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      d32[y * w + x] = col(c);
    }
    function render(t, dt) {
      if (!frameBuf || frameBuf.width !== w || frameBuf.height !== h) { frameBuf = ctx.createImageData(w, h); d32 = new Uint32Array(frameBuf.data.buffer); base32 = new Uint32Array(base.data.buffer); }
      d32.set(base32);
      const shift = depthRef.current * 6;
      // moon
      const mx = w * .78 | 0, my = h * .2 - shift | 0, mr = Math.max(7, Math.min(w, h) * .07) | 0;
      for (let y = -mr; y <= mr; y++) for (let x = -mr; x <= mr; x++) {
        const dd = Math.hypot(x, y) / mr;
        if (dd > 1) continue;
        const shade = (1 - dd) * .8 + (x < 0 ? .1 : -.05) + (Math.hypot(x + mr * .55, y - mr * .3) < mr * .9 ? .18 : -.25);
        const lv = Math.floor(shade * 4 + BAYER[((x + 64) & 3) + ((y + 64) & 3) * 4]);
        if (lv <= 0) continue;
        px(mx + x, my + y, ['#3a5aa8', '#8fb2ea', '#cfe2ff', '#ffffff'][Math.min(3, lv - 1)]);
      }
      // stars
      for (const s of stars) {
        const tw = Math.sin(t * s.s + s.p);
        if (tw < -.3) continue;
        const y = s.y - shift * .5;
        const c = tw > .85 ? '#ffffff' : tw > .3 ? '#9fd0ff' : '#3f78cf';
        px(s.x, y, c);
        if (s.big && tw > .6) { px(s.x - 1, y, '#5f9cf0'); px(s.x + 1, y, '#5f9cf0'); px(s.x, y - 1, '#5f9cf0'); px(s.x, y + 1, '#5f9cf0'); }
      }
      // meteors
      if (!reduced.matches && Math.random() < dt * .25) meteors.push({x: rnd(w * .1, w), y: rnd(0, h * .25), l: 0});
      meteors = meteors.filter(m => {
        m.l += dt * 1.6;
        for (let k = 0; k < 10; k++) px(m.x - (m.l * 90 - k * 2), m.y + (m.l * 45 - k), k < 2 ? '#ffffff' : k < 5 ? '#8fc6ff' : '#2d5fb8');
        return m.l < 1.2;
      });
      // surface line
      const sy = h * .58 | 0;
      for (let x = 0; x < w; x++) if ((x + Math.floor(t * 8)) % 7 < 3) px(x, sy + Math.round(Math.sin(x * .12 + t * 1.5)), '#4d8fe8');
      // schools of fish
      for (const sc of schools) {
        sc.x += sc.v * dt;
        if (sc.v > 0 && sc.x > w + 40) sc.x = -60; if (sc.v < 0 && sc.x < -60) sc.x = w + 40;
        for (let i = 0; i < sc.n; i++) {
          const fx = sc.x - Math.sign(sc.v) * i * 10 + (i % 2) * 3, fy = sc.y + Math.sin(t * 1.4 + i + sc.p) * 3 + (i % 3) * 4 + shift * .3;
          fishSprite.forEach((row, ry) => [...row].forEach((ch, rx) => ch === '#' && px(fx + (sc.v > 0 ? rx : 6 - rx), fy + ry, i === 0 ? '#5aa8ff' : '#2e6ccc')));
        }
      }
      // bubbles
      for (const b of bubbles) {
        b.y -= b.v * dt;
        if (b.y < sy + 3) { b.y = h + rnd(0, 20); b.x = rnd(0, w); }
        const x = b.x + Math.sin(t * 2 + b.p) * 2;
        px(x, b.y, '#7fc0ff'); if (b.v > 9) { px(x + 1, b.y, '#3d7fe0'); px(x, b.y + 1, '#3d7fe0'); }
      }
      ctx.putImageData(frameBuf, 0, 0);
    }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < (lite() ? 90 : 40)) return;
      const dt = Math.min(.1, (now - last) / 1000); last = now;
      render(now / 1000, dt);
    }
    const start = () => { cancelAnimationFrame(raf); if (reduced.matches || document.hidden) render(4, 0); else { last = performance.now(); raf = requestAnimationFrame(loop); } };
    resize(); start();
    let rt;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { resize(); start(); }, 150); };
    addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', start);
    reduced.addEventListener?.('change', start);
    const offFx = onFx(start);
    return () => { offFx(); cancelAnimationFrame(raf); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', start); reduced.removeEventListener?.('change', start); };
  }, []);
  return <canvas ref={ref} className="backdrop" aria-hidden="true"/>;
}
