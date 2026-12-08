import {useState} from 'react';
import {Glyph} from '../components/Glyph';
import {Meter, Pane, Prompt, Reveal, Tilt, Typer} from '../components/term';
import {games, hobbies, lifeLog, likes, moreAbout, poems, ref, sweets, traits, whoami} from '../data/site';

export function About() {
  return <>
    <Reveal><Pane title="cat ~/.profile" glyph="star" className="bio">
      <Prompt path="~/whoami">cat .profile</Prompt>
      <p className="lead"><Typer text={whoami.bio} speed={14}/></p>
      <dl className="kv">
        <div><dt>name</dt><dd>{whoami.name}</dd></div>
        <div><dt>age</dt><dd>{whoami.age}</dd></div>
        <div><dt>status</dt><dd className="pulse-text">{whoami.status}</dd></div>
        <div><dt>goal</dt><dd>{whoami.goal}</dd></div>
      </dl>
    </Pane></Reveal>

    <h2 className="section-label"><span>tail -f life.log</span></h2>
    <ol className="timeline">
      {lifeLog.map((x, i) => <Reveal as="li" key={x.title} delay={i * 70}>
        <span className="tl-node"><Glyph name={x.glyph} size={44}/></span>
        <div><b>{x.title}</b><p>{x.text}</p></div>
      </Reveal>)}
    </ol>

    <div className="two-col">
      <Reveal><Pane title="htop --me" glyph="block">
        <ul className="stats">{traits.map(([k, v]) => <li key={k}><span>{k}</span><Meter value={v} label={k}/></li>)}</ul>
      </Pane></Reveal>
      <Reveal delay={100}><Pane title="more about me" glyph="flower">
        <dl className="kv tight">{moreAbout.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Pane></Reveal>
    </div>
  </>;
}

const coffeeLevels = [
  ['empty', 'zzz… (asleep on the desk)', 0],
  ['low', 'functioning. barely.', 1],
  ['ok', 'can read anatomy notes', 2],
  ['good', 'writing clean code', 3],
  ['high', 'redesigning my whole terminal', 4],
  ['MAX', 'can hear colours', 5],
];

function Caffeine() {
  const [cups, setCups] = useState(2);
  const lv = coffeeLevels[Math.min(5, cups)];
  const asleep = cups === 0;
  return <Pane title="caffeine.sh" glyph="cup" className={`caffeine ${asleep ? 'asleep' : ''}`}>
    <div className="cf-row">
      <div className="mug" aria-hidden="true"><i style={{'--fill': `${Math.min(5, cups) * 20}%`}}/><span className="steam"><b/><b/><b/></span></div>
      <div>
        <p className="cf-level">level: <b>{lv[0]}</b></p>
        <p className="dim" role="status">{lv[1]}</p>
        <div className="row-btns">
          <button type="button" className="btn small primary" onClick={() => setCups(c => Math.min(5, c + 1))} disabled={cups >= 5}>+ drink coffee</button>
          <button type="button" className="btn small" onClick={() => setCups(c => Math.max(0, c - 1))} disabled={cups <= 0}>− wear off</button>
        </div>
      </div>
    </div>
    {asleep && <p className="zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></p>}
  </Pane>;
}

export function Likes() {
  return <>
    <div className="card-grid four">
      {likes.map((x, i) => <Reveal key={x.title} delay={i * 70}><Tilt className="like-card">
        <Glyph name={x.glyph} size={78}/>
        <span className="chip">#{x.tag}</span>
        <h2>{x.title}</h2>
        <p>{x.text}</p>
        <Meter value={x.meter} label={`${x.title} love`}/>
      </Tilt></Reveal>)}
    </div>

    <div className="two-col">
      <Reveal><Caffeine/></Reveal>
      <Reveal delay={100}><Pane title="sleep.service" glyph="moon">
        <Prompt path="~/likes">systemctl status sleep</Prompt>
        <pre className="out">{`● sleep.service - Vanilla's favourite hobby
   Loaded: loaded (/etc/vanilla/sleep.service)
   Active: `}<span className="ok">inactive (dead)</span>{` while caffeine > 0
  Trigger: caffeine runs out → sleeps anywhere
     Docs: man 1 nap`}</pre>
      </Pane></Reveal>
    </div>

    <h2 className="section-label"><span>ls ~/likes/sweets</span><small>vanilla × chocolate, always</small></h2>
    <div className="card-grid four">
      {sweets.map((x, i) => <Reveal key={x.title} delay={i * 70}><Tilt className="sweet-card">
        <img src={ref(x.img)} alt="" loading="lazy" width="200" height="200"/>
        <h3><span aria-hidden="true">{x.emoji}</span> {x.title}</h3>
        <p>{x.text}</p>
      </Tilt></Reveal>)}
    </div>
  </>;
}

export function Games() {
  const [open, setOpen] = useState(0);
  return <>
    <div className="game-select" role="tablist" aria-label="Game genres">
      {games.map((g, i) => <button key={g.genre} id={`gtab-${i}`} role="tab" aria-selected={open === i} aria-controls="game-panel" type="button" onClick={() => setOpen(i)}>
        <Glyph name={g.glyph} size={40}/><span>{g.genre}</span>
      </button>)}
    </div>
    <Pane key={open} title={`${games[open].genre.toLowerCase()}.cfg`} glyph={games[open].glyph} className="game-panel" tag="div">
      <div id="game-panel" role="tabpanel" aria-labelledby={`gtab-${open}`}>
        <h2 className="big">{games[open].title}</h2>
        <p className="lead">{games[open].text}</p>
        <ul className="tags">{games[open].tags.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </Pane>

    <div className="two-col">
      <Reveal><Pane title="crosshair.exe" glyph="star"><Aim/></Pane></Reveal>
      <Reveal delay={100}><Pane title="sandbox — ocean base" glyph="block"><Blocks/></Pane></Reveal>
    </div>
    <Reveal><Pane title="doodle.tty — a tiny drawing game" glyph="flower"><Doodle/></Pane></Reveal>
    <Reveal><div className="ref-strip">{['mc-bee', 'roblox', 'pixel-star'].map(n => <img key={n} src={ref(n)} alt="" loading="lazy"/>)}</div></Reveal>
  </>;
}

function Aim() {
  const [pos, setPos] = useState({x: 50, y: 50});
  const [score, setScore] = useState(0);
  const [miss, setMiss] = useState(0);
  return <div className="aim">
    <div className="aim-field" onClick={e => { if (e.target === e.currentTarget) setMiss(m => m + 1); }}>
      <button type="button" className="aim-target" style={{left: `${pos.x}%`, top: `${pos.y}%`}} aria-label="Hit target" onClick={() => { setScore(s => s + 1); setPos({x: 8 + Math.random() * 84, y: 12 + Math.random() * 76}); }}><Glyph name="star" size={34}/></button>
    </div>
    <p role="status" className="dim">hits {score} · misses {miss} · acc {score + miss ? Math.round(score / (score + miss) * 100) : 100}%</p>
  </div>;
}

const BLOCKS = ['water', 'sand', 'glass', 'coral', 'lamp'];
function Blocks() {
  const [grid, setGrid] = useState(() => Array.from({length: 8 * 6}, (_, i) => i >= 40 ? 'sand' : i >= 32 && i % 3 === 0 ? 'coral' : 'water'));
  const [brush, setBrush] = useState('glass');
  return <div className="blocks">
    <div className="blk-grid" role="grid" aria-label="Build grid. Choose a block, then press cells to place it.">
      {grid.map((b, i) => <button key={i} type="button" className={`blk ${b}`} aria-label={`cell ${i + 1}: ${b}`} onClick={() => setGrid(g => g.map((x, j) => j === i ? (x === brush ? 'water' : brush) : x))}/>)}
    </div>
    <div className="blk-palette" role="radiogroup" aria-label="Block type">
      {BLOCKS.map(b => <button key={b} type="button" role="radio" aria-checked={brush === b} className={`blk ${b}`} onClick={() => setBrush(b)}><span>{b}</span></button>)}
    </div>
  </div>;
}

const PROMPTS = ['a fish wearing a hat', 'the moon eating cake', 'neptune at the gym', 'an anglerfish doctor', 'a jellyfish drinking coffee', 'a sleepy star'];
function Doodle() {
  const W = 32, H = 16;
  const [cells, setCells] = useState(() => Array(W * H).fill(0));
  const [down, setDown] = useState(false);
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const paint = i => setCells(c => c[i] ? c : c.map((v, j) => j === i ? 1 : v));
  return <div className="doodle">
    <p>draw: <b className="accent">{prompt}</b></p>
    <div className="doodle-grid" style={{'--w': W}} onPointerDown={() => setDown(true)} onPointerUp={() => setDown(false)} onPointerLeave={() => setDown(false)}>
      {cells.map((v, i) => <span key={i} className={v ? 'on' : ''} onPointerDown={() => paint(i)} onPointerEnter={() => down && paint(i)}/>)}
    </div>
    <div className="row-btns">
      <button type="button" className="btn small" onClick={() => setCells(Array(W * H).fill(0))}>clear</button>
      <button type="button" className="btn small primary" onClick={() => { setCells(Array(W * H).fill(0)); setPrompt(p => PROMPTS[(PROMPTS.indexOf(p) + 1) % PROMPTS.length]); }}>next prompt →</button>
    </div>
  </div>;
}

export function Hobbies() {
  const [poem, setPoem] = useState(0);
  return <>
    <div className="card-grid five">
      {hobbies.map((x, i) => <Reveal key={x.title} delay={i * 60}><Tilt className="hobby-card">
        <Glyph name={x.glyph} size={70}/>
        <h2>{x.title}</h2>
        <p>{x.text}</p>
      </Tilt></Reveal>)}
    </div>

    <div className="two-col">
      <Reveal><Pane title="~/poems" glyph="moon" meta={`${poem + 1}/${poems.length}`} className="poem-pane">
        <blockquote key={poem} className="poem">{poems[poem].map((l, i) => <span key={i} style={{'--i': i}}>{l}</span>)}</blockquote>
        <div className="row-btns">
          <button type="button" className="btn small" onClick={() => setPoem(p => (p + poems.length - 1) % poems.length)}>← prev</button>
          <button type="button" className="btn small primary" onClick={() => setPoem(p => (p + 1) % poems.length)}>next →</button>
        </div>
      </Pane></Reveal>
      <Reveal delay={100}><Pane title="garden.log" glyph="flower"><Garden/></Pane></Reveal>
    </div>

    <div className="two-col">
      <Reveal><Pane title="~/.zshrc" glyph="block">
        <pre className="out code">{`# vanilla's prompt ✦
`}<span className="c-key">export</span>{` THEME=`}<span className="c-str">"deep-sea"</span>{`
`}<span className="c-key">export</span>{` FONT=`}<span className="c-str">"JetBrains Mono"</span>{`
`}<span className="c-key">alias</span>{` coffee=`}<span className="c-str">"brew --strong"</span>{`
`}<span className="c-key">alias</span>{` study=`}<span className="c-str">"anki && cry"</span>{`
`}<span className="c-key">PROMPT</span>{`=`}<span className="c-str">'%F{39}vanilla%f@%F{75}abyss%f %~ ❯ '</span>{`
`}<span className="c-com"># fetch on every new shell</span>{`
fastfetch --logo moon`}</pre>
      </Pane></Reveal>
      <Reveal delay={100}><Pane title="fx.preview — sfx & vfx" glyph="jelly"><Fx/></Pane></Reveal>
    </div>
  </>;
}

function Garden() {
  const [days, setDays] = useState(0);
  const stage = ['seed  .', 'sprout  ‚', 'leaves  ♣', 'bud  ❀', 'bloom  ✿'][Math.min(4, Math.floor(days / 2))];
  return <div className="garden">
    <div className="pot" aria-hidden="true"><span className={`plant s${Math.min(4, Math.floor(days / 2))}`}/></div>
    <p role="status">day {days}: <b>{stage}</b></p>
    <div className="row-btns">
      <button type="button" className="btn small primary" onClick={() => setDays(d => Math.min(8, d + 1))}>💧 water</button>
      <button type="button" className="btn small" onClick={() => setDays(0)}>replant</button>
    </div>
  </div>;
}

function Fx() {
  const [fx, setFx] = useState(null);
  const [n, setN] = useState(0);
  function play(name) {
    setFx(name); setN(k => k + 1);
    if (name === 'blip') beep();
  }
  return <div className="fx">
    <div key={n} className={`fx-stage ${fx ?? ''}`} aria-hidden="true"><b>VANILLA</b></div>
    <div className="row-btns">{['glow', 'glitch', 'ripple', 'blip'].map(x => <button key={x} type="button" className="btn small" onClick={() => play(x)}>{x}</button>)}</div>
    <p className="dim">blip plays a short sound.</p>
  </div>;
}

let audio;
export function beep(freq = 660) {
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'square'; o.frequency.setValueAtTime(freq, audio.currentTime); o.frequency.exponentialRampToValueAtTime(freq * 2, audio.currentTime + .08);
    g.gain.setValueAtTime(.06, audio.currentTime); g.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .18);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + .2);
  } catch { /* no audio */ }
}
