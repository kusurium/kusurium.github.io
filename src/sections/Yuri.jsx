import {useState} from 'react';
const Icon = ({children}) => <span aria-hidden="true">{children}</span>;
import kiss from '../assets/yuri-kiss.webp';

const notes = [
  ['🌷', 'Soft confessions', 'Hand-holding, flustered blushes, and finally saying it out loud.'],
  ['🎀', 'Sweet & cozy', 'Shared scarves, matching cups of cocoa, and falling asleep on each other’s shoulders.'],
  ['💌', 'Love letters', 'Notes slipped into lockers and doodled hearts in the margins.'],
];

export function Yuri() {
  const [hearts, setHearts] = useState(0);
  return <>
    <div className="pane yuri-dedication">
      <p className="zone-range">🌷 A SECRET PAGE FOR A FRIEND 🌷</p>
      <h2>Welcome to the lily garden <Icon>♡</Icon></h2>
      <p>My friend asked for a little corner of girls’ love here, so this hidden garden is hers. You found it, so you’re welcome to stay for a while. 🤍</p>
    </div>
    <figure className="yuri-frame">
      <div className="yuri-petals" aria-hidden="true">{['🌸','💗','🌷','✿','💕','🌸','♡','🌷'].map((petal, n) => <span key={n} style={{'--n': n}}>{petal}</span>)}</div>
      <img src={kiss} width="735" height="822" alt="Two girls with cat ears in an affectionate embrace. The dark-haired girl in a beige sweater kisses the cheek of the long-haired girl in a black sweater, who blushes and smiles." />
      <figcaption><Icon>💞</Icon> a little kiss on the cheek <Icon>💞</Icon></figcaption>
    </figure>
    <div className="card-grid three yuri-notes">{notes.map(([icon, title, text]) => <article className="hobby-card" key={title}><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <div className="yuri-love">
      <button type="button" onClick={() => setHearts(n => n + 1)}><Icon>💗</Icon> Send love</button>
      <p role="status">{hearts ? `${hearts} ${hearts === 1 ? 'heart' : 'hearts'} sent to the garden 🌷` : 'Leave a heart for the couple.'}</p>
    </div>
    <p className="yuri-hint">Psst… keep this page a secret. <Icon>🤫</Icon></p>
  </>;
}
