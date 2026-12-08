import {useEffect, useState} from 'react';
import {Glyph} from './Glyph';
import {reducedMotion} from './term';

const steps = page => [
  `[ ok ] mounting ${page.path}`,
  '[ ok ] pressurising hull ………… 1.00 atm',
  '[ ok ] calibrating moonlight',
  `[ ok ] loading ${page.title.toLowerCase()}`,
];

export function LoadingCard({page, first}) {
  const lines = steps(page);
  const [n, setN] = useState(() => reducedMotion() ? lines.length : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    const per = first ? 190 : 110;
    const id = setInterval(() => setN(k => Math.min(lines.length, k + 1)), per);
    return () => clearInterval(id);
  }, []);
  return <div className="boot" role="status" aria-live="polite">
    <span className="sr">Loading {page.title}…</span>
    <div className="boot-card pane" aria-hidden="true">
      <div className="boot-head"><Glyph name={first ? 'moon' : page.glyph} size={58}/><div><b>vanilla<span>os</span></b><small>{first ? 'cold boot · v2.0 abyss' : `cd ${page.path}`}</small></div></div>
      <ul className="boot-log">{lines.slice(0, n).map(l => <li key={l}><span className="ok">{l.slice(0, 6)}</span>{l.slice(6)}</li>)}</ul>
      <div className="boot-bar"><i style={{'--p': `${(n / lines.length) * 100}%`}}/></div>
      <div className="boot-fish">{'><>  ><>   ><> '.split('').map((c, i) => <span key={i} style={{'--i': i}}>{c}</span>)}</div>
    </div>
  </div>;
}
