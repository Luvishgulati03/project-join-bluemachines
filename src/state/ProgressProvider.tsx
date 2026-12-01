import {useCallback,useMemo,useState,type ReactNode} from 'react';
import {blocks as allBlocks,type BlockId} from '../content/blocks';
import {stops,type StopId} from '../content/path';
import {ProgressContext,type Progress} from './progress-context';
import {PROGRESS_KEY,SEEN_KEY,readJson,removeKey,writeJson} from './storage';

function sanitize(p:Progress):Progress{
  const stopIds=stops.map(s=>s.id),blockIds=allBlocks.map(b=>b.id);
  return{
    completed:Array.isArray(p?.completed)?p.completed.filter(id=>stopIds.includes(id)):[],
    blocks:Array.isArray(p?.blocks)?p.blocks.filter(id=>blockIds.includes(id)):[]
  };
}

export default function ProgressProvider({children}:{children:ReactNode}){
  const [state,setState]=useState<Progress>(()=>sanitize(readJson<Progress>(PROGRESS_KEY,{completed:[],blocks:[]})));
  const [incoming,setIncoming]=useState<BlockId|null>(null);
  const [trayPulse,setTrayPulse]=useState(0);

  const update=useCallback((fn:(p:Progress)=>Progress)=>{
    setState(old=>{const next=fn(old);if(next!==old)writeJson(PROGRESS_KEY,next);return next});
  },[]);

  const complete=useCallback((stop:StopId)=>update(p=>p.completed.includes(stop)?p:{...p,completed:[...p.completed,stop]}),[update]);
  const earn=useCallback((block:BlockId,fly=false)=>{
    update(p=>p.blocks.includes(block)?p:{...p,blocks:[...p.blocks,block]});
    if(fly){
      setIncoming(block);
      // safety net: if the flight never finishes (visitor left the page), land it anyway.
      setTimeout(()=>setIncoming(cur=>cur===block?null:cur),2600);
    }
    else setTrayPulse(n=>n+1);
  },[update]);
  const landed=useCallback(()=>{setIncoming(null);setTrayPulse(n=>n+1)},[]);
  const skipToEnd=useCallback(()=>{
    update(p=>{
      const completed=[...new Set([...p.completed,...stops.filter(s=>s.id!=='studio'&&s.id!=='job').map(s=>s.id)])];
      return{completed,blocks:allBlocks.map(b=>b.id)};
    });
    setTrayPulse(n=>n+1);
  },[update]);
  const reset=useCallback(()=>{removeKey(PROGRESS_KEY);removeKey(SEEN_KEY);setState({completed:[],blocks:[]});setIncoming(null)},[]);

  const value=useMemo(()=>({...state,incoming,complete,earn,landed,skipToEnd,reset,trayPulse}),[state,incoming,complete,earn,landed,skipToEnd,reset,trayPulse]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
