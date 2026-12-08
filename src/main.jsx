import {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Backdrop} from './components/Backdrop';
import {Glyph} from './components/Glyph';
import {LoadingCard} from './components/LoadingCard';
import {Palette, reducedMotion} from './components/term';
import {groups, legacy, pages, secret, siteName} from './data/site';
import {Home} from './sections/Home';
import {About, Games, Hobbies, Likes} from './sections/Me';
import {Gallery, Ocean, Sky} from './sections/Worlds';
import {Guestbook, Links, Terminal} from './sections/Net';
import {Orbit} from './sections/Orbit';
import {Yuri} from './sections/Yuri';
import {moonPhase} from './sections/sky-math';
import {cycleFx, startFx, useFx} from './utils/perf';
import './styles/fonts.css';
import './styles/base.css';
import './styles/pages.css';

const chapters = {home: Home, about: About, terminal: Terminal, likes: Likes, games: Games, hobbies: Hobbies, ocean: Ocean, sky: Sky, gallery: Gallery, links: Links, mei: Orbit, guestbook: Guestbook, yuri: Yuri};
const all = [...pages, secret];
const route = () => {
  const key = decodeURIComponent(location.hash.slice(1));
  return all.some(p => p.id === key) ? key : Object.hasOwn(legacy, key) ? legacy[key] : 'home';
};
const FONTS = [['jetbrains', 'JetBrains Mono'], ['iosevka', 'Iosevka'], ['codenewroman', 'Code New Roman'], ['comicshanns', 'Comic Shanns']];
const THEMES = ['deep', 'neptune', 'moon'];
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(`vanilla:${k}`); localStorage.setItem(`vanilla:${k}`, v); } catch { return null; } };

function StatusBar({page, loading, onPalette, font, setFont, theme, setTheme}) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(id); }, []);
  const phase = moonPhase(now);
  const [fxMode, fxNow] = useFx();
  return <header className="statusbar">
    <a className="sb-brand" href="#home"><Glyph name="moon" size={26}/><span>vanilla<b>os</b></span></a>
    <span className="sb-seg sb-path" aria-label={`Current page: ${page.path}`}><span aria-hidden="true">{loading ? '◌' : '●'}</span> {page.path}</span>
    <button type="button" className="sb-seg sb-search" onClick={onPalette} aria-label="Jump to a page (Ctrl K)"><span aria-hidden="true">⌕</span> jump <kbd>ctrl k</kbd></button>
    <span className="sb-spacer"/>
    <label className="sb-seg sb-select"><span className="sr">Font</span><span aria-hidden="true">Aa</span>
      <select value={font} onChange={e => setFont(e.target.value)}>{FONTS.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
    </label>
    <button type="button" className="sb-seg" onClick={() => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length])} aria-label={`Colour theme: ${theme}. Click to change.`}><span className={`swatch t-${theme}`} aria-hidden="true"/> {theme}</button>
    <button type="button" className="sb-seg sb-fx" onClick={cycleFx} title="Effects: auto picks lite on slow devices" aria-label={`Effects: ${fxMode}${fxMode === 'auto' ? ` (${fxNow})` : ''}. Click to change.`}><span aria-hidden="true">{fxNow === 'lite' ? '◇' : '◆'}</span><span aria-hidden="true">fx<span className="fx-word">:{fxNow}</span></span>{fxMode === 'auto' && <small aria-hidden="true">auto</small>}</button>
    <span className="sb-seg sb-moon" title={phase.name}><span aria-hidden="true">{phase.emoji}</span><span className="sr">{phase.name}</span></span>
    <span className="sb-seg sb-time">{now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
  </header>;
}

function Trail() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion() || matchMedia('(pointer: coarse)').matches) return;
    let lastT = 0;
    const move = e => {
      const now = performance.now();
      if (now - lastT < 34) return; lastT = now;
      const s = document.createElement('i');
      s.textContent = ['✦', '·', '⋆', '°', '+'][(Math.random() * 5) | 0];
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - .5) * 30}px`;
      s.addEventListener('animationend', () => s.remove());
      ref.current?.append(s);
    };
    const click = e => {
      if (e.button > 0) return;
      for (let n = 0; n < 8; n++) {
        const s = document.createElement('i');
        s.className = 'burst';
        s.textContent = n % 2 ? '✦' : '○';
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--a:${n * 45 + Math.random() * 20}deg;--r:${30 + Math.random() * 30}px`;
        s.addEventListener('animationend', () => s.remove());
        ref.current?.append(s);
      }
    };
    addEventListener('pointermove', move, {passive: true});
    addEventListener('pointerdown', click);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', click); };
  }, []);
  return <div ref={ref} className="trail" aria-hidden="true"/>;
}

function App() {
  const [id, setId] = useState(route);
  const [readyId, setReadyId] = useState(null);
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const [depth, setDepth] = useState(0);
  const [font, setFont] = useState(() => store('font') || 'jetbrains');
  const [theme, setTheme] = useState(() => store('theme') || 'deep');
  const first = useRef(true);
  const main = useRef(null);
  const loading = readyId !== id;
  const page = all.find(p => p.id === id);
  const index = pages.indexOf(page);
  const Chapter = chapters[id];

  useEffect(() => { document.documentElement.dataset.font = font; store('font', font); }, [font]);
  useEffect(() => { document.documentElement.dataset.theme = theme; store('theme', theme); }, [theme]);
  useEffect(() => {
    const read = () => { setId(route()); setMenu(false); };
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); } };
    addEventListener('hashchange', read); addEventListener('keydown', key);
    return () => { removeEventListener('hashchange', read); removeEventListener('keydown', key); };
  }, []);
  useEffect(() => {
    scrollTo({top: 0, behavior: 'instant'});
    const delay = reducedMotion() ? 120 : first.current ? 1050 : 560;
    const t = setTimeout(() => setReadyId(id), delay);
    return () => clearTimeout(t);
  }, [id]);
  useEffect(() => {
    document.title = id === 'home' ? `${siteName} ✦ ~` : `${page.title} ✦ ${siteName}`;
    if (loading) return;
    if (first.current) first.current = false;
    else main.current?.querySelector('h1')?.focus({preventScroll: true});
  }, [id, loading]);
  useEffect(() => {
    const bar = document.querySelector('.scroll-meter');
    const on = () => bar?.style.setProperty('--p', `${(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100}%`);
    addEventListener('scroll', on, {passive: true}); on();
    return () => removeEventListener('scroll', on);
  }, []);

  const go = to => { if (route() !== to) location.hash = to; else main.current?.querySelector('h1')?.focus({preventScroll: true}); };
  const nav = (e, to) => { e.preventDefault(); go(to); setMenu(false); };

  return <>
    <a className="skip" href="#content" onClick={e => { e.preventDefault(); main.current.focus(); }}>Skip to content</a>
    <Backdrop depth={depth}/>
    <div className="crt" aria-hidden="true"/>
    <div className="scroll-meter" aria-hidden="true"/>
    <Trail/>
    <StatusBar page={page} loading={loading} onPalette={() => setPalette(true)} font={font} setFont={setFont} theme={theme} setTheme={setTheme}/>

    <div className="shell">
      <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="tree" onClick={() => setMenu(m => !m)}>{menu ? '✕ close' : '☰ ~/ tree'}</button>
      <aside id="tree" className={`tree ${menu ? 'open' : ''}`}>
        <p className="tree-root"><Glyph name="neptune" size={30}/><span>~/vanilla</span></p>
        <nav aria-label="Pages">
          {groups.map(([g, label]) => <div key={g} className="tree-group">
            <p className="tree-dir"><span aria-hidden="true">▾</span> {g}/ <small>{label}</small></p>
            <ul>{pages.filter(p => p.group === g).map((p, i, arr) => <li key={p.id}>
              <a href={`#${p.id}`} aria-current={p.id === id ? 'page' : undefined} onClick={e => nav(e, p.id)}>
                <span className="branch" aria-hidden="true">{i === arr.length - 1 ? '└─' : '├─'}</span>
                <Glyph name={p.glyph} size={22}/>
                <span>{p.title}</span>
              </a>
            </li>)}</ul>
          </div>)}
        </nav>
        <div className="tree-foot" aria-hidden="true"><span className="ascii-fish">{'><>'}</span> <small>{pages.length} dirs · 1 hidden</small></div>
      </aside>

      <main id="content" ref={main} tabIndex={-1} className={`page page-${id}`}>
        <div className="tabs-row" aria-hidden="true">
          <span className="tab on"><Glyph name={page.glyph} size={18}/>{page.path}<i>×</i></span>
          {index > 0 && <span className="tab">{pages[index - 1].path}</span>}
          {pages[index + 1] && <span className="tab">{pages[index + 1].path}</span>}
        </div>
        {loading ? <LoadingCard key={id} page={page} first={first.current}/> : <div key={id} className="page-body">
          {id !== 'home' && <header className="page-head">
            <Glyph name={page.glyph} size={92} res={72}/>
            <div>
              <p className="crumb"><span>{index < 0 ? 'hidden' : `${String(index + 1).padStart(2, '0')}/${pages.length}`}</span> {page.path}</p>
              <h1 tabIndex={-1}>{page.title}<span className="caret" aria-hidden="true"/></h1>
              <p className="page-blurb">{page.blurb}</p>
            </div>
          </header>}
          <Chapter go={go} setDepth={setDepth} theme={theme} setTheme={setTheme}/>
          <nav className="pager" aria-label="Next and previous pages">
            {index > 0 ? <a href={`#${pages[index - 1].id}`} onClick={e => nav(e, pages[index - 1].id)}>← cd {pages[index - 1].path}</a> : <span/>}
            {index >= 0 && pages[index + 1] ? <a href={`#${pages[index + 1].id}`} onClick={e => nav(e, pages[index + 1].id)}>cd {pages[index + 1].path} →</a> : <a href="#home" onClick={e => nav(e, 'home')}>cd ~ ↺</a>}
          </nav>
        </div>}
      </main>
    </div>

    <footer className="foot">
      <p><Glyph name="fish" size={24}/> made by {siteName} at the bottom of the sea · <a href="https://github.com/vanilla-phu">github</a></p>
      <p className="foot-secret"><span aria-hidden="true">ฅ^•ﻌ•^ฅ</span> <a href="#yuri" className="secret-lily" aria-label="A secret page" onClick={e => nav(e, 'yuri')}>🌷</a></p>
    </footer>
    {palette && <Palette pages={pages} onClose={() => setPalette(false)} go={go}/>}
  </>;
}

startFx();
createRoot(document.getElementById('root')).render(<App/>);
