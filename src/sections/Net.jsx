import {useEffect, useRef, useState} from 'react';
import {Glyph} from '../components/Glyph';
import {Pane, Prompt, Reveal, Tilt, useCopy} from '../components/term';
import {fetch as fetchRows, fortunes, hobbies, likes, links, pages, poems, whoami} from '../data/site';
import {useLocal} from '../utils/storage';
import {moonPhase} from './sky-math';

export function Links() {
  const [msg, copy] = useCopy();
  return <>
    <div className="card-grid three">
      {links.map((l, i) => <Reveal key={l.id} delay={i * 60}>
        {l.copy
          ? <Tilt as="button" type="button" className="link-card" onClick={() => copy(l.handle, `${l.label} username`)} aria-label={`Copy ${l.label} username ${l.handle}`}>
              <LinkBody l={l} action="copy ⧉"/>
            </Tilt>
          : <Tilt as="a" className="link-card" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${l.handle} (opens in a new tab)`}>
              <LinkBody l={l} action="open ↗"/>
            </Tilt>}
      </Reveal>)}
    </div>
    <p className="toast" role="status" aria-live="polite">{msg}</p>
    <Reveal><Pane title="contact.txt" glyph="jelly">
      <Prompt path="~/links">cat contact.txt</Prompt>
      <p>The fastest way to reach me is Discord (<b className="accent">vanilla.phu</b>). For edits and SFX/VFX, TikTok. On Janitor AI I’m <b className="accent">kusurium</b>. Be nice, I bite only in FPS games.</p>
    </Pane></Reveal>
  </>;
}
function LinkBody({l, action}) {
  return <>
    <Glyph name={l.glyph} size={60}/>
    <span className="lk-label">{l.label}</span>
    <b className="lk-handle">{l.handle}</b>
    <small>{l.note}</small>
    <span className="lk-action" aria-hidden="true">{action}</span>
  </>;
}

const BOTTLES = ['🫧', '🐟', '🌙', '⭐', '🪐', '🐚'];
export function Guestbook() {
  const [entries, setEntries, available] = useLocal('guestbook', []);
  const [feedback, setFeedback] = useState('');
  function sign(e) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const name = data.get('name').trim(), message = data.get('message').trim();
    if (!name || !message) { setFeedback('please write a name and a message.'); return; }
    setEntries([{id: crypto.randomUUID?.() || String(Date.now()), name, message, avatar: data.get('avatar'), at: new Date().toISOString()}, ...entries].slice(0, 40));
    setFeedback(available ? 'bottle thrown into the sea ✓ (saved in this browser)' : 'bottle thrown for this visit only.');
    form.reset();
  }
  return <>
    <p className="dim">This guestbook lives only in your browser. {available ? 'Messages aren’t sent to me or shown to other visitors.' : 'Browser storage is off, so messages reset when you leave.'}</p>
    <div className="two-col">
      <Reveal><Pane title="write.msg" glyph="pill" tag="div">
        <form className="form" onSubmit={sign}>
          <label className="field">name<input name="name" required maxLength={40} autoComplete="nickname"/></label>
          <fieldset className="field"><legend>bottle</legend><div className="bottle-pick">{BOTTLES.map((b, i) => <label key={b}><input type="radio" name="avatar" value={b} defaultChecked={i === 0}/><span>{b}</span></label>)}</div></fieldset>
          <label className="field">message<textarea name="message" required maxLength={400} rows={4}/></label>
          <button type="submit" className="btn primary">❯ throw bottle</button>
          <p role="status" className="dim">{feedback}</p>
        </form>
      </Pane></Reveal>
      <div className="bottles">
        <article className="bottle example"><span aria-hidden="true">🫧</span><div><b>the tide</b><small>example</small><p>Your message will wash up here.</p></div></article>
        {entries.map(x => <article key={x.id} className="bottle">
          <span aria-hidden="true">{x.avatar}</span>
          <div><b>{x.name}</b>{x.at && <small>{new Date(x.at).toLocaleDateString()}</small>}<p>{x.message}</p>
            <button type="button" className="link-btn" aria-label={`Remove note from ${x.name}`} onClick={() => { setEntries(entries.filter(y => y.id !== x.id)); setFeedback('note removed.'); }}>rm</button></div>
        </article>)}
      </div>
    </div>
  </>;
}

export function Terminal({go, theme, setTheme}) {
  const [lines, setLines] = useState(() => [{t: 'sys', v: 'vanillaOS 2.0 (abyss) tty1'}, {t: 'sys', v: 'type “help” to see what you can do. tab completes, ↑ ↓ for history.'}]);
  const [val, setVal] = useState('');
  const [hist, setHist] = useState([]);
  const [hi, setHi] = useState(-1);
  const box = useRef(null), input = useRef(null);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [lines]);
  const names = pages.map(p => p.id);

  const cmds = {
    help: () => ['commands:', '  whoami · neofetch · ls · cd <page> · cat <file>', '  likes · hobbies · moon · fortune · poem · fish', '  socials · theme <deep|neptune|moon> · date · echo · sudo · clear', '  (there may also be a secret…)'],
    whoami: () => [whoami.bio],
    neofetch: () => fetchRows.map(([k, v]) => `${k.padEnd(9)}│ ${v}`),
    ls: a => a[0] === '-a' || a[0] === '-la' ? ['.', '..', '.lily/', ...names.map(n => `${n}/`), 'contact.txt', 'poems.txt'] : [names.map(n => `${n}/`).join('  ') + '  contact.txt  poems.txt'],
    cd: a => {
      const to = (a[0] || 'home').replace(/^~\/?/, '').replace(/\/$/, '') || 'home';
      if (to === '.lily' || to === 'lily') { setTimeout(() => go('yuri'), 300); return ['…shh. opening the garden.']; }
      if (to === '..') return ['you are already at the bottom of the ocean.'];
      if (!names.includes(to)) return [`cd: no such directory: ${to}`];
      setTimeout(() => go(to), 300); return [`→ ${to}`];
    },
    cat: a => a[0] === 'contact.txt' ? ['discord: vanilla.phu', 'tiktok/instagram/janitor: kusurium', 'github: vanilla-phu'] : a[0] === 'poems.txt' ? poems[0] : [`cat: ${a[0] ?? ''}: no such file`],
    likes: () => likes.map(l => `♥ ${l.title.toLowerCase()} — ${l.text}`).concat(['♥ sweets — vanilla & chocolate cake, ice cream, chocolate donuts', '♥ sleeping (when the caffeine runs out)']),
    hobbies: () => hobbies.map(h => `✦ ${h.title.toLowerCase()}`),
    moon: () => { const p = moonPhase(new Date()); return [`${p.emoji} ${p.name} · ${Math.round(p.illum * 100)}% lit · full moon in ${p.toFull.toFixed(1)}d`]; },
    fortune: () => [fortunes[(Math.random() * fortunes.length) | 0]],
    poem: () => poems[(Math.random() * poems.length) | 0],
    fish: () => ['    ><>       ><>', '         <°)))><     ><>', '  ><>          ><(((°>'],
    socials: () => links.map(l => `${l.label.padEnd(10)} ${l.handle}`),
    theme: a => { if (!['deep', 'neptune', 'moon'].includes(a[0])) return ['usage: theme deep|neptune|moon']; setTheme(a[0]); return [`theme → ${a[0]}`]; },
    date: () => [new Date().toString()],
    echo: a => [a.join(' ')],
    sudo: a => a.join(' ') === 'make me a sandwich' ? ['okay. 🥪'] : ['vanilla is not in the sudoers file. this incident will be reported to the moon.'],
    coffee: () => ['☕ caffeine +1. productivity restored.'],
    sleep: () => ['zzz… (out of caffeine)'],
    yuri: () => { setTimeout(() => go('yuri'), 300); return ['🌷 …you knew the password.']; },
    exit: () => ['there is no escape from the abyss ><>'],
    rm: () => ['nice try.'],
    vim: () => ['you are now trapped forever. (just kidding. :q)'],
  };
  function run(e) {
    e.preventDefault();
    const raw = val.trim();
    setVal(''); setHi(-1);
    if (!raw) return;
    setHist(h => [raw, ...h].slice(0, 30));
    const [c, ...args] = raw.split(/\s+/);
    if (c === 'clear') { setLines([]); return; }
    const out = cmds[c.toLowerCase()]?.(args) ?? [`zsh: command not found: ${c}. try “help”.`];
    setLines(l => [...l, {t: 'in', v: raw}, ...out.map(v => ({t: 'out', v}))].slice(-200));
  }
  function key(e) {
    if (e.key === 'ArrowUp') { e.preventDefault(); const n = Math.min(hist.length - 1, hi + 1); if (hist[n]) { setHi(n); setVal(hist[n]); } }
    if (e.key === 'ArrowDown') { e.preventDefault(); const n = hi - 1; setHi(Math.max(-1, n)); setVal(n < 0 ? '' : hist[n]); }
    if (e.key === 'Tab') {
      const parts = val.split(' ');
      const pool = parts.length > 1 && parts[0] === 'cd' ? names : Object.keys(cmds).concat('clear');
      const hit = pool.filter(x => x.startsWith(parts.at(-1)));
      if (hit.length === 1 && val) { e.preventDefault(); parts[parts.length - 1] = hit[0]; setVal(parts.join(' ') + ' '); }
    }
    if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); setLines([]); }
  }
  return <>
    <Pane title="zsh — vanilla@abyss" glyph="block" className="tty" meta={`theme: ${theme}`}>
      <div className="tty-out" ref={box} onClick={() => input.current.focus()} role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((l, i) => l.t === 'in'
          ? <Prompt key={i} path="~">{l.v}</Prompt>
          : <p key={i} className={l.t}>{l.v}</p>)}
      </div>
      <form onSubmit={run} className="tty-in">
        <label htmlFor="tty-input" className="prompt"><span className="p-user">vanilla</span><span className="p-at">@</span><span className="p-host">abyss</span> <span className="p-path">~</span> <span className="p-sym">❯</span><span className="sr">command</span></label>
        <input id="tty-input" ref={input} value={val} onChange={e => setVal(e.target.value)} onKeyDown={key} autoComplete="off" autoCapitalize="off" spellCheck={false}/>
      </form>
    </Pane>
    <div className="chips-row" aria-label="Try these commands">{['help', 'neofetch', 'moon', 'fortune', 'fish', 'socials', 'theme neptune', 'ls -a'].map(c => <button key={c} type="button" className="chip" onClick={() => { setVal(c); input.current.focus(); }}>{c}</button>)}</div>
  </>;
}
