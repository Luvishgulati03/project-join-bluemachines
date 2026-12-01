import {useCallback,useMemo,useState,type ReactNode} from 'react';
import {stops,type StopId} from '../content/path';
import {ProgressContext,type Progress} from './progress-context';
import {PROGRESS_KEY,SEEN_KEY,readJson,removeKey,writeJson} from './storage';

function sanitize(p:Progress):Progress{
  const ids=stops.map(s=>s.id);
  return{completed:Array.isArray(p?.completed)?p.completed.filter(id=>ids.includes(id)):[]};
}

export default function ProgressProvider({children}:{children:ReactNode}){
  const [state,setState]=useState<Progress>(()=>sanitize(readJson<Progress>(PROGRESS_KEY,{completed:[]})));
  const complete=useCallback((stop:StopId)=>setState(old=>{
    if(old.completed.includes(stop))return old;
    const next={completed:[...old.completed,stop]};writeJson(PROGRESS_KEY,next);return next;
  }),[]);
  const reset=useCallback(()=>{removeKey(PROGRESS_KEY);removeKey(SEEN_KEY);setState({completed:[]})},[]);
  const value=useMemo(()=>({...state,complete,reset}),[state,complete,reset]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
