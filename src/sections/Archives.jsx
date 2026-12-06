import {useState} from 'react';
import {characters,games,favorites,gallery} from '../data/profile';
import {Empty,FilterBar,Icon,Modal,Tags,matches} from '../components/ui';

function useArchive(entries, search=true){
  const [category,setCategory]=useState('All'); const [query,setQuery]=useState('');
  const visible=entries.filter(x=>(category==='All'||x.category===category)&&matches(x,query));
  return [visible,{category,setCategory,query,setQuery:search?setQuery:undefined,count:visible.length,categories:[...new Set(entries.map(x=>x.category))]}];
}
export function Anime(){
  const [visible,filter]=useArchive(characters); const [choice,setChoice]=useState('Vanilla');
  const selected=visible.find(x=>x.title===choice)||visible[0];
  return <><FilterBar scope="Characters" {...filter}/>{selected?<div className="character-layout"><div className="character-roster" role="group" aria-label="Character selection">{visible.map(x=><button type="button" key={x.title} onClick={()=>setChoice(x.title)} aria-pressed={selected.title===x.title}><Icon>{x.icon}</Icon><span><strong>{x.title}</strong><small>{x.series}</small></span></button>)}</div><article className="character-file" aria-live="polite"><div className="portrait-placeholder"><>{selected.image ? <img src={selected.image} alt="" /> : <Icon>{selected.icon}</Icon>}<small>{selected.series}</small></></div><div><p className="eyebrow">{selected.category} / {selected.archetype}</p><h2>{selected.title}</h2><p><strong>{selected.series}</strong></p><p>{selected.description}</p><p><b>Personality:</b> {selected.personality}</p><p><b>Design note:</b> {selected.note}</p><Tags items={selected.tags}/></div></article></div>:<Empty>No character files match this search.</Empty>}<div className="paper aside-note"><h2>Screening shelf</h2><p>The series in these files are starting points to explore, not a ranked favorites list. Slice-of-life comedy, fantasy, mystery, music and supernatural action are all represented. No current watch or watchlist titles have been posted.</p></div></>;
}
export function Gaming(){
  const [visible,filter]=useArchive(games);
  return <><FilterBar scope="Games" {...filter}/><div className="game-shelf">{visible.map(x=><details key={x.title} className="game-file"><summary><span className="game-art" aria-hidden="true">{x.icon}</span><span><strong>{x.title}</strong><small>{x.category}</small></span></summary><div><p>{x.description}</p><p>{x.note}</p><Tags items={x.tags}/><a href={x.url}>Official site ↗</a></div></details>)}</div>{!visible.length&&<Empty>No games match these filters.</Empty>}<div className="paper aside-note"><h2>Party lobby</h2><p>Sandbox building, avatar dress-up, and chaotic co-op all have a seat here. No current game, wishlist picks, or gameplay memories have been posted.</p></div></>;
}
export function Favorites(){
  const [visible,filter]=useArchive(favorites);
  return <><p className="intro">Known interests, not a ranked list or a claim that every title is a current favorite.</p><FilterBar scope="Favorites" {...filter}/>{visible.length?<dl className="index-list">{visible.map(x=><div key={x.title}><dt>{x.title}<small>{x.category}</small></dt><dd>{x.note}</dd></div>)}</dl>:<Empty>No matching entries in the favorites index.</Empty>}</>;
}
export function Gallery(){
  const [visible,filter]=useArchive(gallery,false);
  const [active,setActive]=useState(null);
  const selected=active!==null&&visible[active];
  const step=d=>setActive(i=>(i+d+visible.length)%visible.length);
  return <><FilterBar scope="Gallery" {...filter}/><div className="gallery-grid">{visible.map((x,i)=><figure key={x.title} className="polaroid"><button type="button" onClick={()=>setActive(i)} aria-label={`Enlarge ${x.title}`}><img src={x.image} alt={x.alt} loading="lazy"/></button><figcaption><strong>{x.title}</strong><small>{x.category}</small></figcaption></figure>)}</div>{!visible.length&&<Empty>No images in this category yet. Try Art or Aesthetic references.</Empty>}{selected&&<Modal name="Gallery lightbox" onClose={()=>setActive(null)} className="lightbox" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}}}><div className="lightbox-content"><figure><img src={selected.image} alt={selected.alt}/><figcaption aria-live="polite"><h2>{selected.title}</h2><p>{selected.note}</p></figcaption></figure><div className="lightbox-controls"><button type="button" aria-label="Previous image" disabled={visible.length===1} onClick={()=>step(-1)}>←</button><span>{active+1} / {visible.length}</span><button type="button" aria-label="Next image" disabled={visible.length===1} onClick={()=>step(1)}>→</button></div></div></Modal>}</>;
}
