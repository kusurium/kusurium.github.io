import {useEffect, useRef, useState} from 'react';
import {lite, onFx} from '../utils/perf';

const fallback = {fish: '><>', angler: '<°)))<', jelly: '(:∴:)', star: '✦', moon: '☾', neptune: '♆', sun: '☼', block: '▣', cup: '☕︎', flower: '✿', pill: '⬭'};
let engine;
const load = () => engine ??= import('../three/glyphs.js').then(m => {
  m.setGlyphRate(lite());
  onFx(() => m.setGlyphRate(lite()));
  return m;
});

export function Glyph({name, size = 48, res, spin, className = '', label}) {
  const canvas = useRef(null);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    let alive = true, stop;
    load().then(({mountGlyph}) => {
      if (!alive || !canvas.current) return;
      stop = mountGlyph(canvas.current, name, {res: res ?? Math.max(28, size * .62), spin});
      if (!stop) setBroken(true);
    }).catch(() => alive && setBroken(true));
    return () => { alive = false; stop?.(); };
  }, [name, size, res, spin]);
  const a11y = label ? {role: 'img', 'aria-label': label} : {'aria-hidden': true};
  return <span className={`glyph glyph-${name} ${className}`} style={{'--g': `${size}px`}} {...a11y}>
    {broken ? <span className="glyph-text">{fallback[name]}</span> : <canvas ref={canvas}/>}
  </span>;
}
