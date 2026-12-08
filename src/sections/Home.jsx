import {useEffect, useState} from 'react';
import {Glyph} from '../components/Glyph';
import {Pane, Prompt, Reveal, Scramble, Tilt, Typer} from '../components/term';
import {fetch as fetchRows, fortunes, pages, portraitImage, ticker, whoami} from '../data/site';
import {moonPhase} from './sky-math';

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  return <time className="clock" dateTime={now.toISOString()}>{now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', second: '2-digit'})}</time>;
}

export function Home({go}) {
  const phase = moonPhase(new Date());
  const [fortune, setFortune] = useState(() => fortunes[(Math.random() * fortunes.length) | 0]);
  return <>
    <section className="hero">
      <div className="hero-copy">
        <Prompt>./hello --from-the-deep</Prompt>
        <h1 tabIndex={-1} className="hero-title"><Scramble text="Vanilla"/><span className="hero-dot">.</span></h1>
        <p className="hero-sub"><Typer text={`${whoami.role}. 19. taken. powered by caffeine and moonlight.`} speed={24} delay={350}/></p>
        <div className="hero-actions">
          <a className="btn primary" href="#about" onClick={e => { e.preventDefault(); go('about'); }}>❯ whoami</a>
          <a className="btn" href="#terminal" onClick={e => { e.preventDefault(); go('terminal'); }}>open tty</a>
          <a className="btn ghost" href="#links" onClick={e => { e.preventDefault(); go('links'); }}>find me ↗</a>
        </div>
      </div>
      <div className="hero-orbit" aria-hidden="true">
        <div className="orbit-ring r1"><span><Glyph name="star" size={34}/></span></div>
        <div className="orbit-ring r2"><span><Glyph name="neptune" size={54}/></span></div>
        <div className="orbit-ring r3"><span><Glyph name="fish" size={40}/></span></div>
        <Glyph name="moon" size={176} res={120} spin={.25} className="hero-moon"/>
      </div>
    </section>

    <div className="marquee" aria-label="Status ticker"><div className="marquee-track">{[...ticker, ...ticker].map((t, i) => <span key={i} aria-hidden={i >= ticker.length || undefined}>✦ {t}</span>)}</div></div>

    <div className="home-grid">
      <Reveal className="span-2"><Pane title="neofetch" glyph="moon" meta="vanilla@abyss" className="neofetch">
        <Tilt className="nf-art"><img src={portraitImage} alt="Vanilla’s profile picture: a girl with pale hair, blue eyes and blue ribbons" width="220" height="220"/><span className="scan" aria-hidden="true"/></Tilt>
        <dl className="nf-rows">
          <dt className="nf-head">vanilla<span>@</span>abyss</dt><dd className="sr">profile</dd>
          {fetchRows.map(([k, v], i) => <div key={k} style={{'--i': i}}><dt>{k}</dt><dd>{v}</dd></div>)}
          <div className="nf-swatches" aria-hidden="true">{Array.from({length: 8}, (_, i) => <i key={i} style={{'--i': i}}/>)}</div>
        </dl>
      </Pane></Reveal>

      <Reveal delay={80}><Pane title="clock" glyph="sun" className="mini">
        <Clock/>
        <p className="dim">local time on your side of the ocean</p>
        <div className="moon-mini"><span className="phase-emoji" aria-hidden="true">{phase.emoji}</span><div><b>{phase.name}</b><small>{Math.round(phase.illum * 100)}% lit · day {phase.age.toFixed(1)}</small></div></div>
      </Pane></Reveal>

      <Reveal delay={140}><Pane title="fortune" glyph="star" className="mini fortune">
        <p key={fortune} className="fortune-text">“{fortune}”</p>
        <button type="button" className="btn small" onClick={() => setFortune(f => { let n; do n = fortunes[(Math.random() * fortunes.length) | 0]; while (n === f); return n; })}>↻ another</button>
      </Pane></Reveal>
    </div>

    <Reveal><h2 className="section-label"><span>ls -la ~</span></h2></Reveal>
    <div className="ls-grid">
      {pages.filter(p => p.id !== 'home').map((p, i) => <Reveal key={p.id} delay={i * 45}>
        <Tilt as="a" className="ls-card" href={`#${p.id}`} onClick={e => { e.preventDefault(); go(p.id); }}>
          <Glyph name={p.glyph} size={64}/>
          <span className="ls-perm" aria-hidden="true">drwxr-xr-x</span>
          <b>{p.path.replace('~/', '')}/</b>
          <small>{p.blurb}</small>
        </Tilt>
      </Reveal>)}
    </div>
  </>;
}
