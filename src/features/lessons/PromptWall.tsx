import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {ArrowDown} from 'lucide-react';
import LessonShell from '../../components/lesson/LessonShell';
import {promptWall as c} from '../../content/lessons';
import {stopById} from '../../content/path';
import GetvocalStrip from './GetvocalStrip';

export default function PromptWall(){
  const [found,setFound]=useState<string[]>([]);
  const total=c.rules.length;
  const guide=found.length===0?c.guide:found.length<total?c.progress(found.length,total):c.allFound;
  return <LessonShell stop={stopById('prompt')} title={c.title} guide={guide} guideState={found.length===total?'celebrating':'pointing'} learned={c.learned} extra={<GetvocalStrip/>}>
    {(finish)=><PromptStage found={found} setFound={setFound} total={total} finish={finish}/>}
  </LessonShell>;
}

function PromptStage({found,setFound,total,finish}:{found:string[];setFound:(f:string[])=>void;total:number;finish:()=>void}){
  useEffect(()=>{if(found.length===total){const t=setTimeout(finish,900);return()=>clearTimeout(t)}},[found.length,total,finish]);
  return <div className="prompt-grid">
    <div className="prompt-box">
      <div className="prompt-head"><span>{c.promptLabel}</span><span className="prompt-count">{c.hint(found.length,total)}</span></div>
      <p className="prompt-text">
        {c.segments.map((seg,i)=>seg.rule
          ?found.includes(seg.rule)
            ?<span key={i} className="rule-gone" aria-label="rule moved out">{seg.text}</span>
            :<motion.button key={i} layoutId={`rule-${seg.rule}`} className="rule-hidden" onClick={()=>setFound([...found,seg.rule!])}>{seg.text}</motion.button>
          :<span key={i}>{seg.text}</span>)}
      </p>
    </div>
    <div className="mini-graph" aria-label="rules as boxes">
      <span className="mg-node mg-start">{c.graphStart}</span>
      <AnimatePresence>
        {found.map(id=>{const r=c.rules.find(x=>x.id===id)!;return <motion.div key={id} className="mg-row" initial={{opacity:0}} animate={{opacity:1}}>
          <ArrowDown size={14} className="mg-arrow" aria-hidden="true"/>
          <motion.div layoutId={`rule-${id}`} className="mg-node mg-rule" transition={{type:'spring',stiffness:260,damping:24}}>
            <small>rule</small><strong>{r.box}</strong><span>yes → {r.then}</span>
          </motion.div>
        </motion.div>;})}
      </AnimatePresence>
      <ArrowDown size={14} className="mg-arrow" aria-hidden="true"/>
      <span className="mg-node mg-end">{c.graphEnd}</span>
      {found.length===0&&<p className="mg-empty">{c.graphEmpty}</p>}
    </div>
  </div>;
}
