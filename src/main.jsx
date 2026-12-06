import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ChapterSearch,Icon} from './components/ui';
import {profile,groups,pages,characters,games,gallery,projects,menu,facts,siteName,siteWordmark} from './data/profile';
import {Home} from './sections/Home';
import {Anime,Gaming,Favorites,Gallery} from './sections/Archives';
import {About,Personality,Interests,Tech,Art,Collections,Projects,Journal,Friends,Credits} from './sections/Editorial';
import {Music,Identity,Facts,Cafe,Bedroom,Guestbook} from './sections/Play';
import {LoadingCard} from './components/LoadingCard';
import {Orbit} from './sections/Orbit';
import './styles/site.css';
import './styles/chapters.css';
import './styles/vanilla.css';

const chapters={home:Home,about:About,personality:Personality,interests:Interests,anime:Anime,gaming:Gaming,technology:Tech,art:Art,music:Music,favorites:Favorites,collections:Collections,identity:Identity,projects:Projects,journal:Journal,friends:Friends,facts:Facts,cafe:Cafe,bedroom:Bedroom,gallery:Gallery,guestbook:Guestbook,credits:Credits};
const intros={about:['自己紹介','The person behind the little café.'],personality:['プロフィール','A playable-character dossier, minus the boss fights.'],interests:['好きなこと','The shelves where my interests live.'],anime:['キャラクター図鑑','A visual novel-style archive of characters who caught my attention.'],gaming:['ゲーム棚','Sandboxes, ragdolls, and digital dress-up.'],technology:['作業机','Code, software, and spaces made a little more personal.'],art:['お絵描き','Linework, character studies, and drawings from the archive.'],music:['音楽室','A small listening alcove.'],favorites:['お気に入り','Browse the things known to interest me.'],collections:['コレクション','Drawers of references, themes, and visual keepsakes.'],identity:['デジタル工房','Profile styling and a tiny Unicode label laboratory.'],projects:['制作ノート','Things that exist, things brought forward, and what might come next.'],journal:['日記','Site notes, creative reflections, and ideas to revisit.'],friends:['友だち','A warm table for good company.'],facts:['豆知識','A deck of little things about me.'],bedroom:['小さな部屋','A make-believe room with clickable keepsakes.'],cafe:['ねこカフェ','The drinks are imaginary. The welcome is real.'],gallery:['ギャラリー','A wall of sketches and aesthetic references.'],guestbook:['ゲストブック','Leave a paw print on this device.'],credits:['クレジット','A few thank-yous before you go.']};
chapters.mei = Orbit;
intros.mei = ['星の窓', 'A little window into the cosmos.'];
const legacy={agent:'about',city:'home',archive:'projects',signal:'friends',stats:'personality',skills:'interests',equipment:'personality',commissions:'projects',discs:'music',gadgets:'technology',stickers:'gallery',system:'technology'};
const route=()=>{const key=location.hash.slice(1);return pages.some(x=>x.id===key)?key:Object.hasOwn(legacy,key)?legacy[key]:'home';};
const records=(xs,to,group)=>xs.map(x=>({...x,to,group}));
const searchIndex=[...pages.map(x=>({...x,to:x.id,description:intros[x.id]?.[1]})),...records(characters,'anime','Character'),...records(games,'gaming','Game'),...records(gallery,'gallery','Gallery'),...records(projects.map(([title,category,,,description])=>({title,category,description})),'projects','Project'),...records(menu.map(([title,category,,description])=>({title,category,description})),'cafe','Menu'),...records(facts.map(title=>({title})),'facts','Fact')];
const topLinks=[['home','Home','⌂','pink'],['about','About','♡','blue'],['cafe','Cat Café','♨','gold'],['gallery','Gallery','▧','green']];

function App(){
  const [id,setId]=useState(route);const [search,setSearch]=useState(false);const [mobile,setMobile]=useState(false);const main=useRef(null);const first=useRef(true);
  const [readyId, setReadyId] = useState(null);
  const loading = readyId !== id;
  const i=pages.findIndex(x=>x.id===id);const page=pages[i];const Chapter=chapters[id];
  useEffect(()=>{const read=()=>{setId(route());setMobile(false)};window.addEventListener('hashchange',read);return()=>window.removeEventListener('hashchange',read);},[]);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: 'instant'});
    const timeout = window.setTimeout(() => setReadyId(id), reduced ? 140 : first.current ? 1000 : 620);
    return () => window.clearTimeout(timeout);
  }, [id]);
  useEffect(() => {
    document.title = id === 'home' ? siteWordmark : `${page.title} · ${siteWordmark}`;
    if (loading) return;
    window.scrollTo({top: 0, behavior: 'instant'});
    if (first.current) first.current = false;
    else main.current.querySelector('h1')?.focus({preventScroll: true});
  }, [id, page.title, loading]);
  function go(to){if(route()!==to)location.hash=to;else window.requestAnimationFrame(()=>main.current.querySelector('h1')?.focus({preventScroll:true}));}
  return <>
    <a className="skip" href="#content" onClick={event => { event.preventDefault(); main.current.focus(); }}>Skip to content</a>
    <div className="site-wrap">
      <div className="top-caption"><span>୨୧ &nbsp; VANILLA, HONEY & LITTLE DELIGHTS</span><span lang="ja">小さなインターネット喫茶 &nbsp; ♡</span></div>
      <div className="cafe-frame">
        <header className="masthead">
          <a className="brand" href="#home" aria-label={`${siteName} home`}><span className="brand-stamp" aria-hidden="true">♡</span><span><span className="site-wordmark" aria-hidden="true">{siteWordmark}</span><small>{siteName.toUpperCase()}’S LITTLE WEB CAFÉ</small></span></a>
          <nav className="top-nav" aria-label="Featured chapters">
            {topLinks.map(([key,title,icon,color]) => <a key={key} className={color} aria-current={key===id?'page':undefined} href={`#${key}`}><Icon>{icon}</Icon>{title}</a>)}
          </nav>
          <button className="search-trigger" type="button" onClick={() => setSearch(true)} aria-label="Search website"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg><span>Search</span></button>
        </header>
        <div className="awning" aria-hidden="true"/>
        <div className="workspace">
          <button className="mobile-menu" type="button" aria-expanded={mobile} aria-controls="directory" onClick={() => setMobile(open => !open)}><Icon>୨୧</Icon> {mobile?'Hide chapter menu':'Open chapter menu'} <Icon>{mobile?'−':'+'}</Icon></button>
          <aside id="directory" className={`directory ${mobile?'is-open':''}`}>
            <div className="directory-head"><Icon>୨୧</Icon><span>Table of Contents<small lang="ja">ご案内</small></span><Icon>୨୧</Icon></div>
            <nav aria-label="All chapters">
              {groups.map(([title,links],index) => <div key={title} className="nav-group">
                <p><Icon>{['🐈','🍫','🍰','🍯'][index]}</Icon> {title}</p>
                {links.map(([key,label,icon]) => <a key={key} href={`#${key}`} aria-current={key===id?'page':undefined} onClick={() => setMobile(false)}><Icon>{icon}</Icon>{label}{key===id&&<span className="current-mark" aria-hidden="true">✦</span>}</a>)}
              </div>)}
            </nav>
            <div className="directory-foot" aria-hidden="true">ฅ^•ﻌ•^ฅ <small>COME BACK SOON</small></div>
          </aside>
          <main id="content" tabIndex={-1} ref={main} className={`chapter chapter-${id}`}>
            <div className="crumb"><span><Icon>⌂</Icon> {siteName} <Icon>›</Icon> {page.title}</span><span>{String(i+1).padStart(2,'0')} / {pages.length}</span></div>
            {loading ? <LoadingCard key={id} title={page.title}/> : <>
              <div key={id} className="chapter-body">
                {id!=='home'&&<header className="chapter-title"><span className="chapter-glyph" aria-hidden="true">{page.icon}</span><div><p lang="ja">{intros[id][0]} <Icon>୨୧</Icon></p><h1 tabIndex={-1}>{page.title}</h1><div>{intros[id][1]}</div></div></header>}
                <Chapter/>
              </div>
              <nav className="chapter-pager" aria-label="Adjacent chapters">
                {pages[i-1]?<a href={`#${pages[i-1].id}`}>← {pages[i-1].title}</a>:<span/>}
                {pages[i+1]?<a href={`#${pages[i+1].id}`}>{pages[i+1].title} →</a>:<a href="#home">Back home ↗</a>}
              </nav>
            </>}
          </main>
        </div>
        <footer className="footer">
          <div><strong aria-label={siteName}><span className="site-wordmark" aria-hidden="true">{siteWordmark}</span></strong><p>A little corner of the internet, decorated by hand.</p></div>
          <div><a href={profile.links.GitHub}>GitHub ↗</a><a href="#credits">Credits</a><button type="button" onClick={() => { window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); document.querySelector('.brand').focus({preventScroll:true}); }}>↑ Top</button></div>
        </footer>
      </div>
      <div className="bottom-caption"><span>♡ &nbsp; THANK YOU FOR VISITING</span><span>ฅ(^•ﻌ•^)ฅ</span></div>
    </div>
    {search&&<ChapterSearch index={searchIndex} onClose={() => setSearch(false)} go={go}/>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
