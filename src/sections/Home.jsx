import {Icon} from '../components/ui';
import {profile, interests, labels, journal, siteName, siteWordmark} from '../data/profile';
import vanilla from '../assets/vanilla-sticker.webp';
import ribbon from '../assets/ribbon-divider.webp';
import pudding from '../assets/pudding.webp';
import macaron from '../assets/macaron.webp';
import cheesecake from '../assets/cheesecake.webp';

const shortcuts=[['about','𝘢bout me','🐈','pink'],['anime','character 𝘣ook','🍫','blue'],['cafe','𝘴weet menu','🍯','gold'],['guestbook','paw 𝘮ail','💌','green']];
export function Home(){
  const {status}=profile;
  return <>
    <div className="home-hero">
      <figure className="vanilla-portrait"><img src={profile.portrait} width="736" height="753" alt="Vanilla, with silver hair, blue eyes and matching ribbons"/><figcaption><Icon>🍦</Icon> {profile.name} <Icon>🍪</Icon></figcaption></figure>
      <div className="hero-copy"><p className="issue">୨୧ THE LITTLE WEB CAFÉ</p><h1 className="site-wordmark" tabIndex={-1} aria-label={siteName}>{siteWordmark}</h1><p className="hero-intro">Art, code & a spoonful of honey.</p><p className="japanese" lang="ja">いらっしゃいませ！</p></div>
      <img className="vanilla-sticker" src={vanilla} alt="" width="400" height="379"/>
    </div>
    <div className="scrap-strip" aria-hidden="true"/>
    <div className="home-grid">
       <article className="welcome-note"><p className="eyebrow">01 / A NOTE FROM THE COUNTER</p><h2>about me <Icon>♡</Icon></h2><p>{profile.intro}</p><p>Pick a tab to browse my drawings, meet some favorite characters, or order something sweet.</p><a className="text-link" href="#personality">Open my character sheet <Icon>↗</Icon></a></article>
       <aside className="jump"><p className="eyebrow">୨୧ QUICK MENU ୨୧</p>{shortcuts.map(([id,label,icon,color])=><a key={id} className={`shortcut ${color}`} href={`#${id}`} aria-label={{about:'About me',anime:'Character book',cafe:'Sweet menu',guestbook:'Paw mail'}[id]}><Icon>{icon}</Icon>{label}<Icon>›</Icon></a>)}</aside>
    </div>
     <div className="ribbon-art"><img src={ribbon} alt="" loading="lazy"/></div>
     <div className="subheading"><p className="eyebrow">˚₊‧ FRESH FROM THE COUNTER 🍯</p><h2>Vanilla’s pastry case</h2></div>
     <div className="pastry-case">{[[pudding,'Vanilla pudding','🍮'],[macaron,'Vanilla macaron','୨୧'],[cheesecake,'Cloud cheesecake','♡']].map(([image,title,icon])=><a href="#cafe" key={title}><img src={image} alt="" loading="lazy"/><strong>{title}</strong><Icon>{icon}</Icon></a>)}</div>
     <div className="divider-art"><img src={profile.divider} width="1280" height="263" alt="" loading="lazy"/></div>
    <div className="status-board"><article><Icon>♡</Icon><h3>Mood</h3><p>{status.mood||'No mood posted'}</p></article><article><Icon>♫</Icon><h3>Listening</h3><p>{status.listening||'No track posted'}</p></article><article><Icon>♟</Icon><h3>Playing</h3><p>{status.playing||'No game posted'}</p></article><article><Icon>✎</Icon><h3>Latest update</h3><a href="#journal">{journal[0][2]} ↗</a></article></div>
    <div className="subheading"><p className="eyebrow">CHOOSE YOUR NEXT STOP</p><h2>Little things to explore</h2></div><InterestTiles items={interests.slice(0,3)}/>
    <div className="label-ribbon" aria-hidden="true">{labels.slice(0,4).map(x=><span key={x}>{x}</span>)}</div>
  </>;
}
export function InterestTiles({items=interests}){return <div className="tile-grid">{items.map(([id,icon,title,text])=><a className="interest-tile" key={id} href={`#${id}`}><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p><small>Visit shelf ↗</small></a>)}</div>}
