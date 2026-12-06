import {useState} from 'react';

export function useLocal(key,fallback){
  const storageKey=`kusurium-cafe:${key}`;
  const [value,setValue]=useState(()=>{try{const item=JSON.parse(localStorage.getItem(storageKey));return Array.isArray(item)?item:fallback;}catch{return fallback;}});
  const [available,setAvailable]=useState(()=>{try{const probe=`${storageKey}:probe`;localStorage.setItem(probe,'1'); localStorage.removeItem(probe);return true;}catch{return false;}});
  function update(next){setValue(next);try{localStorage.setItem(storageKey,JSON.stringify(next));}catch{setAvailable(false);}}
  return [value,update,available];
}
