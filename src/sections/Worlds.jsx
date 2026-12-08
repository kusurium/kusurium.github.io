import {useEffect, useRef, useState} from 'react';
import {Glyph} from '../components/Glyph';
import {Modal, Pane, Reveal, Tilt, reducedMotion} from '../components/term';
import {creatures, drawings, moodboard, oceanZones, ref, skyBodies} from '../data/site';
import {moonPhase, sunSign, zodiac} from './sky-math';

export function Ocean({setDepth}) {
  const [depth, setD] = useState(0);
  const zones = useRef([]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const d = +e.target.dataset.depth; setD(d); setDepth?.(Math.min(1, d / 6000)); }
    }), {rootMargin: '-45% 0px -45% 0px'});
    zones.current.forEach(z => z && io.observe(z));
    return () => { io.disconnect(); setDepth?.(0); };
  }, []);
  return <>
    <div className="depth-gauge" aria-live="off"><span>depth</span><b>{depth.toLocaleString()} m</b><i style={{'--p': `${Math.min(100, depth / 110)}%`}}/></div>
    <div className="dive">
      {oceanZones.map((z, i) => <section key={z.name} ref={el => zones.current[i] = el} data-depth={z.depth} className={`zone z${i}`} style={{'--i': i}}>
        <Reveal className="zone-inner">
          <Glyph name={z.glyph} size={96} res={80}/>
          <div><p className="zone-range">{z.range}</p><h2>{z.name}</h2><p>{z.life}</p></div>
        </Reveal>
        <div className="zone-bubbles" aria-hidden="true">{Array.from({length: 6}, (_, k) => <i key={k} style={{'--k': k}}/>)}</div>
      </section>)}
    </div>

    <h2 className="section-label"><span>cat creatures.db</span><small>my favourite weird ones</small></h2>
    <div className="card-grid three">
      {creatures.map(([name, text], i) => <Reveal key={name} delay={i * 50}><Tilt className="creature">
        <Glyph name={['angler', 'fish', 'jelly'][i % 3]} size={52}/>
        <div><h3>{name}</h3><p>{text}</p></div>
      </Tilt></Reveal>)}
    </div>
    <Aquarium/>
  </>;
}

function Aquarium() {
  const [fish, setFish] = useState(() => [{id: 1, y: 30, d: 14, kind: 'fish'}, {id: 2, y: 60, d: 19, kind: 'angler'}]);
  const add = kind => setFish(f => [...f, {id: Date.now(), y: 10 + Math.random() * 70, d: 10 + Math.random() * 14, kind}].slice(-10));
  return <Reveal><Pane title="aquarium.app" glyph="fish" meta={`${fish.length}/10 fish`}>
    <div className="tank">
      {fish.map((f, i) => <div key={f.id} className="swimmer" style={{'--y': `${f.y}%`, '--d': `${f.d}s`, '--delay': `${-i * 3}s`}}><Glyph name={f.kind} size={48}/></div>)}
      <div className="tank-floor" aria-hidden="true"/>
    </div>
    <div className="row-btns">
      <button type="button" className="btn small primary" onClick={() => add('fish')}>+ fish</button>
      <button type="button" className="btn small" onClick={() => add('angler')}>+ anglerfish</button>
      <button type="button" className="btn small" onClick={() => add('jelly')}>+ jellyfish</button>
      <button type="button" className="btn small ghost" onClick={() => setFish([])}>empty tank</button>
    </div>
  </Pane></Reveal>;
}

export function Sky() {
  const today = new Date();
  const phase = moonPhase(today);
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [day, setDay] = useState(today.getDate());
  const sign = sunSign(month, day);
  return <>
    <Reveal><Pane title="moonwatch" glyph="moon" className="moonwatch">
      <div className="mw">
        <div className="moon-disc" style={{'--lit': phase.illum, '--wax': phase.frac < .5 ? 1 : -1}} role="img" aria-label={`Moon tonight: ${phase.name}, ${Math.round(phase.illum * 100)} percent lit`}><i/></div>
        <div>
          <p className="zone-range">tonight</p>
          <h2 className="big">{phase.emoji} {phase.name}</h2>
          <dl className="kv tight">
            <div><dt>illumination</dt><dd>{Math.round(phase.illum * 100)}%</dd></div>
            <div><dt>moon age</dt><dd>{phase.age.toFixed(1)} days</dd></div>
            <div><dt>next full moon</dt><dd>in {phase.toFull.toFixed(1)} days</dd></div>
            <div><dt>next new moon</dt><dd>in {phase.toNew.toFixed(1)} days</dd></div>
          </dl>
        </div>
      </div>
    </Pane></Reveal>

    <div className="card-grid four">
      {skyBodies.map((b, i) => <Reveal key={b.name} delay={i * 70}><Tilt className="body-card">
        <Glyph name={b.glyph} size={110} res={84}/>
        <span className="chip">{b.kicker}</span>
        <h2>{b.name}</h2>
        <ul>{b.facts.map(f => <li key={f}>{f}</li>)}</ul>
      </Tilt></Reveal>)}
    </div>

    <div className="two-col">
      <Reveal><Pane title="orrery" glyph="sun"><Orrery/></Pane></Reveal>
      <Reveal delay={100}><Pane title="astrology.sh" glyph="star">
        <p className="dim">pick a birthday to find its sun sign</p>
        <div className="row-btns">
          <label className="field">month<select value={month} onChange={e => setMonth(+e.target.value)}>{Array.from({length: 12}, (_, i) => <option key={i} value={i + 1}>{new Date(2000, i, 1).toLocaleString('en', {month: 'short'})}</option>)}</select></label>
          <label className="field">day<input type="number" min={1} max={31} value={day} onChange={e => setDay(Math.max(1, Math.min(31, +e.target.value || 1)))}/></label>
        </div>
        <p className="sign" role="status"><span className="sign-glyph" aria-hidden="true">{sign[1] + '\uFE0E'}</span> <b>{sign[0]}</b></p>
        <ul className="zodiac-ring" aria-hidden="true">{zodiac.map(([n, s], i) => <li key={n} className={n === sign[0] ? 'on' : ''} style={{'--i': i}}>{s + '\uFE0E'}</li>)}</ul>
      </Pane></Reveal>
    </div>
    <Reveal><div className="ref-strip wide">{['galaxy', 'meteors', 'moon-emblem'].map(n => <img key={n} src={ref(n)} alt="" loading="lazy"/>)}</div></Reveal>
  </>;
}

function Orrery() {
  const planets = [['mercury', .24, 3], ['venus', .62, 5], ['earth', 1, 5], ['mars', 1.88, 4], ['jupiter', 11.9, 9], ['saturn', 29.5, 8], ['uranus', 84, 7], ['neptune', 165, 7]];
  return <div className="orrery" role="img" aria-label="An animated model of the solar system, with Neptune highlighted on the outermost orbit">
    <span className="sun-core"/>
    {planets.map(([n, period, size], i) => <span key={n} className={`orbit o-${n}`} style={{'--r': `${9 + i * 5.8}%`, '--t': `${Math.pow(period, .5) * 6}s`, '--s': `${size}px`}}><i/></span>)}
  </div>;
}

export function Gallery() {
  const [tab, setTab] = useState('drawings');
  const [open, setOpen] = useState(null);
  const items = tab === 'drawings' ? drawings : moodboard[tab].map(n => ({image: ref(n), title: n.replace(/-/g, ' '), alt: '', note: 'moodboard reference'}));
  const tabs = ['drawings', ...Object.keys(moodboard)];
  return <>
    <div className="filter" role="tablist" aria-label="Gallery folders">
      {tabs.map(t => <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)}>{t === 'drawings' ? '✎ ' : '▧ '}{t}</button>)}
    </div>
    {tab !== 'drawings' && <p className="dim">Inspiration I saved. These are other artists’ works, not mine.</p>}
    <div key={tab} className={`masonry ${tab === 'drawings' ? 'art' : ''}`}>
      {items.map((x, i) => <figure key={x.title + i} className="shot" style={{'--i': i}}>
        <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${x.title}`}>
          <img src={x.image} alt={x.alt} loading="lazy"/>
          <span className="shot-scan" aria-hidden="true"/>
        </button>
        {tab === 'drawings' && <figcaption><b>{x.title}</b><small>{x.note}</small></figcaption>}
      </figure>)}
    </div>
    {open != null && <Modal label={items[open].title} onClose={() => setOpen(null)} className="viewer">
      <header className="pane-bar"><span className="pane-dots" aria-hidden="true"><i/><i/><i/></span><h2 className="pane-title">feh {items[open].title}</h2><button type="button" className="x" onClick={() => setOpen(null)} aria-label="Close">esc</button></header>
      <div className="pane-body">
        <img src={items[open].image} alt={items[open].alt}/>
        <p>{items[open].note}</p>
        <div className="row-btns">
          <button type="button" className="btn small" onClick={() => setOpen((open + items.length - 1) % items.length)}>← prev</button>
          <span className="dim">{open + 1}/{items.length}</span>
          <button type="button" className="btn small" onClick={() => setOpen((open + 1) % items.length)}>next →</button>
        </div>
      </div>
    </Modal>}
  </>;
}
