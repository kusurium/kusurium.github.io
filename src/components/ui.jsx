import {useEffect, useRef, useState} from 'react';
import {pages} from '../data/profile';

export function Icon({children}) {return <span aria-hidden="true">{children}</span>}
export function Tags({items}) {return <ul className="tags">{items.map(x=><li key={x}>{x}</li>)}</ul>}
export function Empty({children}) {return <p className="empty">{children}</p>}
export function FilterBar({categories, category, setCategory, query, setQuery, scope, count}) {
  return <div className="filterbar"><div className="filter-buttons" role="group" aria-label={`${scope} categories`}>{['All',...categories].map(x=><button type="button" key={x} aria-pressed={category===x} onClick={()=>setCategory(x)}>{x}</button>)}</div>{setQuery && <label className="search-inline">Search {scope}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Find in ${scope.toLowerCase()}…`}/></label>}<small role="status">{count} {count===1?'entry':'entries'}</small></div>;
}
export function Modal({name,children,onClose,onKeyDown, className=''}) {
  const ref=useRef(null);
  useEffect(()=>{
    const dialog=ref.current;
    const previouslyFocused=document.activeElement;
    dialog.showModal();
    document.body.classList.add('modal-open');
    return ()=>{dialog.close(); document.body.classList.remove('modal-open'); if(previouslyFocused?.isConnected) previouslyFocused.focus();};
  },[]);
  return <dialog ref={ref} className={`modal ${className}`} aria-label={name} onKeyDown={onKeyDown} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current) onClose();}}><div className="modal-inner"><button type="button" className="close" onClick={onClose} aria-label={`Close ${name}`} autoFocus>×</button>{children}</div></dialog>;
}
export function ChapterSearch({index,onClose,go}) {
  const [q,setQ]=useState('');
  const hits=q.trim()?index.filter(x=>matches(x,q)):pages.map(x=>({...x,to:x.id}));
  return <Modal name="Site search" onClose={onClose}><p className="eyebrow">THE CAFÉ DIRECTORY</p><h2>Find a little something</h2><label className="search-inline">Search chapters and archives<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Try Maomao, gallery, or matcha…"/></label><p role="status">{hits.length} results</p><ul className="search-results">{hits.map(({to,title,group})=><li key={`${to}/${title}`}><a href={`#${to}`} onClick={e=>{e.preventDefault();onClose();go(to);}}>{title}<small>{group} ↗</small></a></li>)}</ul>{!hits.length && <Empty>Nothing on this shelf. Try a shorter search.</Empty>}</Modal>;
}
export const matches=(record,query)=>{
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[’']/g,'');
  const words=normalize(query).trim().split(/\s+/);
  const haystack=normalize(Object.values(record).filter(x=>typeof x==='string'||Array.isArray(x)).flat().join(' '));
  return words.every(word=>haystack.includes(word));
};
export function Tabs({items,label}) {
  const [active,setActive]=useState(0);
  return <><div className="tab-strip" role="tablist" aria-label={label}>{items.map(([title],i)=><button key={title} role="tab" type="button" id={`theme-tab-${i}`} aria-selected={i===active} aria-controls={`theme-panel-${i}`} tabIndex={i===active?0:-1} onClick={()=>setActive(i)} onKeyDown={e=>{const next={ArrowLeft:(i-1+items.length)%items.length,ArrowRight:(i+1)%items.length,Home:0,End:items.length-1}[e.key]; if(next!==undefined){e.preventDefault();setActive(next);e.currentTarget.parentElement.children[next].focus();}}}>{title}</button>)}</div>{items.map(([title,body],i)=><div key={title} id={`theme-panel-${i}`} role="tabpanel" aria-labelledby={`theme-tab-${i}`} hidden={i!==active} tabIndex={0}>{body}</div>)}</>;
}
