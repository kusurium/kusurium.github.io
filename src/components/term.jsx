import {useEffect, useRef, useState} from 'react';
import {Glyph} from './Glyph';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Pane({title, glyph, children, className = '', tag = 'section', meta, style}) {
  const Tag = tag;
  return <Tag className={`pane ${className}`} style={style}>
    {title && <header className="pane-bar">
      <span className="pane-dots" aria-hidden="true"><i/><i/><i/></span>
      {glyph && <Glyph name={glyph} size={22}/>}
      <h2 className="pane-title">{title}</h2>
      {meta && <span className="pane-meta">{meta}</span>}
    </header>}
    <div className="pane-body">{children}</div>
  </Tag>;
}

export function Typer({text, speed = 28, delay = 0, className = '', as: Tag = 'span', onDone}) {
  const [n, setN] = useState(() => reducedMotion() ? text.length : 0);
  useEffect(() => {
    if (reducedMotion()) { setN(text.length); onDone?.(); return; }
    setN(0);
    let i = 0, id;
    const start = setTimeout(function tick() {
      i++; setN(i);
      if (i < text.length) id = setTimeout(tick, speed * (text[i - 1] === ',' || text[i - 1] === '.' ? 5 : 1));
      else onDone?.();
    }, delay);
    return () => { clearTimeout(start); clearTimeout(id); };
  }, [text]);
  return <Tag className={`typer ${className}`} aria-label={text}>
    <span aria-hidden="true">{text.slice(0, n)}</span><span className="caret" aria-hidden="true"/>
  </Tag>;
}

export function Scramble({text, className = ''}) {
  const [out, setOut] = useState(text);
  const chars = '░▒▓<>/\\|=+*~°.:◇◆✦';
  useEffect(() => {
    if (reducedMotion()) return;
    let f = 0, id;
    const step = () => {
      f++;
      setOut([...text].map((c, i) => c === ' ' || i < f / 2 ? c : chars[(Math.random() * chars.length) | 0]).join(''));
      if (f / 2 < text.length) id = requestAnimationFrame(step); else setOut(text);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [text]);
  return <span className={className} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}

export function Prompt({path = '~', children}) {
  return <p className="prompt"><span className="p-user">vanilla</span><span className="p-at">@</span><span className="p-host">abyss</span> <span className="p-path">{path}</span> <span className="p-sym">❯</span> <span className="p-cmd">{children}</span></p>;
}

export function Meter({value, label}) {
  const cells = 20, on = Math.round(value / 100 * cells);
  return <div className="meter" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
    <span className="meter-cells" aria-hidden="true">{Array.from({length: cells}, (_, i) => <i key={i} className={i < on ? 'on' : ''} style={{'--i': i}}/>)}</span>
    <span className="meter-num">{value}%</span>
  </div>;
}

export function Reveal({children, className = '', as: Tag = 'div', delay = 0, style}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, {rootMargin: '0px 0px -8% 0px'});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{...style, '--delay': `${delay}ms`}}>{children}</Tag>;
}

export function Tilt({children, className = '', as: Tag = 'div', ...rest}) {
  const ref = useRef(null);
  function move(e) {
    if (reducedMotion() || e.pointerType === 'touch') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--rx', `${(.5 - y) * 8}deg`);
    ref.current.style.setProperty('--ry', `${(x - .5) * 10}deg`);
    ref.current.style.setProperty('--mx', `${x * 100}%`);
    ref.current.style.setProperty('--my', `${y * 100}%`);
  }
  function leave() { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg'); }
  return <Tag ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>;
}

export function useCopy() {
  const [msg, setMsg] = useState('');
  async function copy(text, label = text) {
    try { await navigator.clipboard.writeText(text); setMsg(`copied ${label} to clipboard ✓`); }
    catch { setMsg(`couldn’t copy. it’s: ${text}`); }
    clearTimeout(copy.t); copy.t = setTimeout(() => setMsg(''), 2600);
  }
  return [msg, copy];
}

export function Modal({label, onClose, children, className = ''}) {
  const ref = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    (ref.current?.querySelector('input') ?? ref.current?.querySelector('button,[tabindex]'))?.focus();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('a[href],button:not([disabled]),input,textarea,select,[tabindex]:not([tabindex="-1"])')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    document.body.classList.add('locked');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('locked'); opener?.focus?.(); };
  }, []);
  return <div className="modal-scrim" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div ref={ref} className={`modal pane ${className}`} role="dialog" aria-modal="true" aria-label={label}>{children}</div>
  </div>;
}

export function Palette({pages, onClose, go}) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const norm = s => s.normalize('NFKD').toLowerCase();
  const hits = pages.filter(p => !q.trim() || norm(`${p.title} ${p.path} ${p.blurb} ${p.group}`).includes(norm(q.trim())));
  useEffect(() => setSel(0), [q]);
  function key(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(hits.length - 1, s + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(0, s - 1)); }
    if (e.key === 'Enter' && hits[sel]) { onClose(); go(hits[sel].id); }
  }
  return <Modal label="Jump to a page" onClose={onClose} className="palette">
    <header className="pane-bar"><span className="pane-dots" aria-hidden="true"><i/><i/><i/></span><h2 className="pane-title">fzf --pages</h2><button type="button" className="x" onClick={onClose} aria-label="Close">esc</button></header>
    <div className="pane-body">
      <label className="palette-input"><span aria-hidden="true">❯</span><span className="sr">Search pages</span>
        <input autoFocus value={q} onChange={e => setQ(e.target.value)} onKeyDown={key} placeholder="type to filter… (↑ ↓ enter)" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={hits[sel] ? `pal-${hits[sel].id}` : undefined}/>
      </label>
      <p className="palette-count" role="status">{hits.length}/{pages.length}</p>
      <ul id="palette-list" role="listbox" className="palette-list">
        {hits.map((p, i) => <li key={p.id} id={`pal-${p.id}`} role="option" aria-selected={i === sel}>
          <a href={`#${p.id}`} onMouseEnter={() => setSel(i)} onClick={e => { e.preventDefault(); onClose(); go(p.id); }}>
            <Glyph name={p.glyph} size={26}/><span className="pl-path">{p.path}</span><span className="pl-blurb">{p.blurb}</span>
          </a>
        </li>)}
      </ul>
      {!hits.length && <p className="dim">no matches. try “ocean”, “moon” or “games”.</p>}
    </div>
  </Modal>;
}
