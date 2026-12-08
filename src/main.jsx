import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ChapterSearch,Icon} from './components/ui';
import {profile,groups,pages,characters,games,gallery,projects,menu,facts,siteName,siteWordmark} from './data/profile';
import {Home} from './sections/Home';
import {Anime,Gaming,Favorites,Gallery} from './sections/Archives';
import {About,Personality,Interests,Tech,Art,Collections,Projects,Friends} from './sections/Editorial';
import {Music,Identity,Facts,Cafe,Bedroom,Guestbook} from './sections/Play';
import {LoadingCard} from './components/LoadingCard';
import {Orbit} from './sections/Orbit';
import {Yuri} from './sections/Yuri';
import './styles/site.css';
import './styles/chapters.css';
import './styles/vanilla.css';
import './styles/sparkle.css';

const chapters={home:Home,about:About,personality:Personality,interests:Interests,anime:Anime,gaming:Gaming,technology:Tech,art:Art,music:Music,favorites:Favorites,collections:Collections,identity:Identity,projects:Projects,friends:Friends,facts:Facts,cafe:Cafe,bedroom:Bedroom,gallery:Gallery,guestbook:Guestbook};
const intros={about:['自己紹介','The person behind the little café.'],personality:['プロフィール','A playable-character dossier, minus the boss fights.'],interests:['好きなこと','The shelves where my interests live.'],anime:['キャラクター図鑑','A visual novel-style archive of characters who caught my attention.'],gaming:['ゲーム棚','Sandboxes, ragdolls, and digital dress-up.'],technology:['作業机','Code, software, and spaces made a little more personal.'],art:['お絵描き','Linework, character studies, and drawings from the archive.'],music:['音楽室','A small listening alcove.'],favorites:['お気に入り','Browse the things known to interest me.'],collections:['コレクション','Drawers of references, themes, and visual keepsakes.'],identity:['デジタル工房','Profile styling and a tiny Unicode label laboratory.'],projects:['制作ノート','Things that exist, things brought forward, and what might come next.'],friends:['友だち','A warm table for good company.'],facts:['豆知識','A deck of little things about me.'],bedroom:['小さな部屋','A make-believe room with clickable keepsakes.'],cafe:['ねこカフェ','The drinks are imaginary. The welcome is real.'],gallery:['ギャラリー','A wall of sketches and aesthetic references.'],guestbook:['ゲストブック','Leave a paw print on this device.']};
chapters.mei = Orbit;
chapters.yuri = Yuri;
intros.yuri = ['百合の庭', 'Shh… you found the secret lily garden.'];
const secret = {group: 'Secret', id: 'yuri', title: 'Secret Lily Garden', icon: '🌷'};
intros.mei = ['星の窓', 'A little window into the cosmos.'];
const legacy={agent:'about',city:'home',archive:'projects',signal:'friends',stats:'personality',skills:'interests',equipment:'personality',commissions:'projects',discs:'music',gadgets:'technology',stickers:'gallery',system:'technology'};
const route=()=>{const key=location.hash.slice(1);return key===secret.id||pages.some(x=>x.id===key)?key:Object.hasOwn(legacy,key)?legacy[key]:'home';};
const records=(xs,to,group)=>xs.map(x=>({...x,to,group}));
const searchIndex=[...pages.map(x=>({...x,to:x.id,description:intros[x.id]?.[1]})),...records(characters,'anime','Character'),...records(games,'gaming','Game'),...records(gallery,'gallery','Gallery'),...records(projects.map(([title,category,,,description])=>({title,category,description})),'projects','Project'),...records(menu.map(([title,category,,description])=>({title,category,description})),'cafe','Menu'),...records(facts.map(title=>({title})),'facts','Fact')];
const tabs=[...new Set(pages.map(x=>x.group))].map((group,index)=>[group,['🐈','🍫','🍰','🍯'][index]??'🍦']);
const sweets=['🍦','🍪','🍰','🐾','🤍','🍮','🧁','☁️','✧','🍨','🎀','🍫','♡','🥛','🍩','⋆'];
const sprinkles=['🍦','🍪','🤍','✧','🐾','🍰','♡'];

function App(){
  const [id,setId]=useState(route);const [search,setSearch]=useState(false);const [mobile,setMobile]=useState(false);const main=useRef(null);const first=useRef(true);
  const [readyId, setReadyId] = useState(null);
  const [reloads, setReloads] = useState(0);
  const loading = readyId !== id;
  const i=pages.findIndex(x=>x.id===id);const page=pages[i]??secret;const Chapter=chapters[id];
  const [tab,setTab]=useState(page.group);
  useEffect(()=>{if(page!==secret)setTab(page.group);},[page]);
  useEffect(()=>{
    const burst=event=>{
      if(matchMedia('(prefers-reduced-motion: reduce)').matches||event.button>0)return;
      const layer=document.querySelector('.sprinkle-layer');
      sprinkles.forEach((emoji,n)=>{
        const bit=document.createElement('span');
        bit.textContent=emoji;
        bit.style.cssText=`left:${event.clientX}px;top:${event.clientY}px;--angle:${n*(360/sprinkles.length)+Math.random()*30}deg;--reach:${38+Math.random()*34}px`;
        bit.addEventListener('animationend',()=>bit.remove());
        layer.append(bit);
      });
    };
    document.addEventListener('pointerdown',burst);
    return()=>document.removeEventListener('pointerdown',burst);
  },[]);
  useEffect(()=>{const read=()=>{setId(route());setMobile(false)};window.addEventListener('hashchange',read);return()=>window.removeEventListener('hashchange',read);},[]);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: 'instant'});
    const timeout = window.setTimeout(() => setReadyId(id), reduced ? 140 : first.current ? 1000 : 620);
    return () => window.clearTimeout(timeout);
  }, [id, reloads]);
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
    <div className="sweet-sky" aria-hidden="true">{sweets.map((sweet,n)=><span key={n} style={{'--x':`${(n*61)%100}%`,'--d':`${11+(n*7)%13}s`,'--delay':`${-(n*2.3)}s`,'--size':`${1+(n%4)*.35}rem`}}>{sweet}</span>)}</div>
    <div className="sprinkle-layer" aria-hidden="true"/>
    <div className="scroll-meter" aria-hidden="true"/>
    <div className="site-wrap">
      <div className="top-caption"><span>୨୧ &nbsp; VANILLA, HONEY & LITTLE DELIGHTS</span><span lang="ja">小さなインターネット喫茶 &nbsp; ♡</span></div>
      <div className="cafe-frame">
        <div className="browser-chrome">
          <div className="browser-tabs">
            <span className="window-dots" aria-hidden="true"><i/><i/><i/></span>
            <div className="tab-row" role="group" aria-label="Chapter categories">
              {tabs.map(([group,icon])=><button key={group} type="button" className="browser-tab" aria-pressed={tab===group} onClick={()=>setTab(group)}><Icon>{icon}</Icon><span>{group.replace(/^The /,'')}</span>{page.group===group&&<span className="tab-live" aria-hidden="true">✦</span>}<span className="tab-x" aria-hidden="true">×</span></button>)}
              <span className="tab-plus" aria-hidden="true">＋</span>
            </div>
          </div>
          <div className="browser-toolbar">
            <button type="button" className="nav-bubble" onClick={()=>history.back()} aria-label="Go back">‹</button>
            <button type="button" className="nav-bubble" onClick={()=>history.forward()} aria-label="Go forward">›</button>
            <button type="button" className="nav-bubble reload" onClick={()=>{setReadyId(null);setReloads(n=>n+1);}} aria-label="Reload this chapter">↻</button>
            <button type="button" className="url-bar" onClick={()=>setSearch(true)} aria-label={`Search website. Current address: vanilla.cafe.cute/${id==='home'?'':id}`}>
              <span className="url-lock" aria-hidden="true">🍦</span>
              <span className="url-text" aria-hidden="true"><span className="url-scheme">https://</span><b>vanilla.cafe.cute</b><span key={`${id}-${reloads}`} className="url-path">/{id==='home'?'':id}</span><span className="url-caret"/></span>
              <span className="url-star" aria-hidden="true">★</span>
            </button>
            <a className="browser-cat" href="#yuri" tabIndex={-1} aria-hidden="true">ฅ^•ﻌ•^ฅ</a>
          </div>
          <nav key={tab} className="bookmark-bar" aria-label={`${tab} chapters`}>
            {pages.filter(x=>x.group===tab).map(x=><a key={x.id} href={`#${x.id}`} aria-current={x.id===id?'page':undefined}><Icon>{x.icon}</Icon>{x.title}</a>)}
          </nav>
          {loading&&<div className="browser-progress" aria-hidden="true"/>}
        </div>
        <header className="masthead">
          <a className="brand" href="#home" aria-label={`${siteName} home`}><span className="brand-stamp" aria-hidden="true">♡</span><span><span className="site-wordmark" aria-hidden="true">{siteWordmark}</span><small>{siteName.toUpperCase()}’S LITTLE WEB CAFÉ</small></span></a>
          <button className="search-trigger" type="button" onClick={() => setSearch(true)} aria-label="Search website"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg><span>Search</span></button>
        </header>
        <div className="awning" aria-hidden="true"/>
        <div className="workspace">
          <button className="mobile-menu" type="button" aria-expanded={mobile} aria-controls="directory" onClick={() => setMobile(open => !open)}><Icon>୨୧</Icon> {mobile?'Hide chapter menu':'Open chapter menu'} <Icon>{mobile?'−':'+'}</Icon></button>
          <aside id="directory" className={`directory ${mobile?'is-open':''}`}>
            <div className="directory-head"><Icon>୨୧</Icon><span>Table of Contents<small lang="ja">ご案内</small></span><Icon>୨୧</Icon></div>
            <nav aria-label="All chapters">
              {groups.map(([title,links],index) => <div key={title} className="nav-group">
                <p><Icon>{['🐈','🍰','🍯'][index]}</Icon> {title}</p>
                {links.map(([key,label,icon]) => <a key={key} href={`#${key}`} aria-current={key===id?'page':undefined} onClick={() => setMobile(false)}><Icon>{icon}</Icon>{label}{key===id&&<span className="current-mark" aria-hidden="true">✦</span>}</a>)}
              </div>)}
            </nav>
            <div className="directory-foot" aria-hidden="true">ฅ^•ﻌ•^ฅ <small>COME BACK SOON</small></div>
          </aside>
          <main id="content" tabIndex={-1} ref={main} className={`chapter chapter-${id}`}>
            <div className="crumb"><span><Icon>⌂</Icon> {siteName} <Icon>›</Icon> {page.title}</span><span>{i<0?'🔒 SECRET':`${String(i+1).padStart(2,'0')} / ${pages.length}`}</span></div>
            {loading ? <LoadingCard key={id} title={page.title}/> : <>
              <div key={id} className="chapter-body">
                {id!=='home'&&<header className="chapter-title"><span className="chapter-glyph" aria-hidden="true">{page.icon}</span><div><p lang="ja">{intros[id][0]} <Icon>୨୧</Icon></p><h1 tabIndex={-1}>{page.title}</h1><div>{intros[id][1]}</div></div></header>}
                <Chapter/>
              </div>
              <nav className="chapter-pager" aria-label="Adjacent chapters">
                {i<0?<span/>:pages[i-1]?<a href={`#${pages[i-1].id}`}>← {pages[i-1].title}</a>:<span/>}
                {i>=0&&pages[i+1]?<a href={`#${pages[i+1].id}`}>{pages[i+1].title} →</a>:<a href="#home">Back home ↗</a>}
              </nav>
            </>}
          </main>
        </div>
        <footer className="footer">
          <div><strong aria-label={siteName}><span className="site-wordmark" aria-hidden="true">{siteWordmark}</span></strong><p>A little corner of the internet, decorated by hand.</p></div>
          <div><a href={profile.links.GitHub}>GitHub ↗</a><button type="button" onClick={() => { window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); document.querySelector('.brand').focus({preventScroll:true}); }}>↑ Top</button></div>
        </footer>
      </div>
      <div className="bottom-caption"><span>♡ &nbsp; THANK YOU FOR VISITING</span><span>ฅ(^•ﻌ•^)ฅ <a className="secret-heart" href="#yuri" aria-label="A secret page">🌷</a></span></div>
    </div>
    {search&&<ChapterSearch index={searchIndex} onClose={() => setSearch(false)} go={go}/>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
