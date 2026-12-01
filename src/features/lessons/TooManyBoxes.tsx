import {useEffect,useState,type CSSProperties} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {Check,Circle,Plus,Sparkles} from 'lucide-react';
import LessonShell from '../../components/lesson/LessonShell';
import {lessonShell,tooManyBoxes as c} from '../../content/lessons';
import {stopById} from '../../content/path';

// tick counts the beats after folding: 1 order_id, 2 issue, 3 agent asks, 4 customer answers, 5 urgency, 6 done
export default function TooManyBoxes(){
  const [count,setCount]=useState(0);
  const [folded,setFolded]=useState(false);
  const [tick,setTick]=useState(0);
  const bad=count>=c.badAt;
  const guide=folded?(tick<5?c.guideFilling:c.guideFilled):bad?c.bad:count===0?c.guide:c.guideAdding;
  return <LessonShell stop={stopById('boxes')} title={c.title} guide={guide} guideState={bad&&!folded?'worried':folded?'pointing':'thinking'} learned={c.learned}>
    {(finish)=><Stage count={count} setCount={setCount} folded={folded} setFolded={setFolded} tick={tick} setTick={setTick} finish={finish} bad={bad}/>}
  </LessonShell>;
}

type StageProps={count:number;setCount:(n:number)=>void;folded:boolean;setFolded:(b:boolean)=>void;tick:number;setTick:(fn:(n:number)=>number)=>void;finish:()=>void;bad:boolean};
function Stage({count,setCount,folded,setFolded,tick,setTick,finish,bad}:StageProps){
  useEffect(()=>{
    if(!folded)return;
    const beats=[600,1200,1900,2700,3300,3900].map((ms,i)=>setTimeout(()=>setTick(()=>i+1),ms));
    return()=>beats.forEach(clearTimeout);
  },[folded,setTick]);
  useEffect(()=>{if(tick>=6)finish()},[tick,finish]);
  const vars=c.vars.map((v,i)=>({...v,on:i<2?tick>=i+1:tick>=5}));
  return <div className="boxes-stage">
    <div className={`boxes-canvas ${bad&&!folded?'messy':''}`}>
      <span className="sample-tag">{lessonShell.sample}</span>
      <AnimatePresence mode="popLayout">
        {!folded&&c.steps.slice(0,count).map((s,i)=><motion.span key={s} className="micro-box" style={{'--tilt':`${((i*37)%9)-4}deg`} as CSSProperties}
          initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0,opacity:0,x:0,y:0,transition:{duration:.25,delay:i*.03}}} transition={{type:'spring',stiffness:500,damping:22}}>
          {i>0&&<span className="micro-arrow" aria-hidden="true">→</span>}{s}
        </motion.span>)}
        {folded&&<motion.div key="llm" className="llm-node" initial={{scale:.4,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',stiffness:300,damping:20,delay:.2}}>
          <div className="llm-head"><Sparkles size={16}/><strong>{c.llmTitle}</strong></div>
          <p className="llm-goal">{c.llmGoal}</p>
          <ul className="llm-vars">
            {vars.map(v=><li key={v.key} className={v.on?'on':''}>
              {v.on?<motion.span initial={{scale:0}} animate={{scale:1}}><Check size={14} aria-label="filled"/></motion.span>:<Circle size={14} aria-label="missing"/>}
              <code>{v.key}</code><span>{v.on?v.value:'…'}</span>
            </li>)}
          </ul>
          <div className="llm-chat">
            <AnimatePresence>
              {tick>=3&&<motion.p key="ask" className="bubble agent" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><small>agent</small>{c.agentAsk}</motion.p>}
              {tick>=4&&<motion.p key="reply" className="bubble customer" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><small>customer</small>{c.customerReply}</motion.p>}
            </AnimatePresence>
          </div>
        </motion.div>}
      </AnimatePresence>
      {count===0&&!folded&&<p className="boxes-empty">{c.empty}</p>}
    </div>
    {!folded&&<div className="boxes-actions">
      <motion.button className="btn secondary" onClick={()=>setCount(Math.min(count+1,c.steps.length))} disabled={count>=c.steps.length} whileTap={{scale:.96}}><Plus size={16}/> {c.add}</motion.button>
      <AnimatePresence>{bad&&<motion.button className="btn purple" onClick={()=>setFolded(true)} initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0}}><Sparkles size={16}/> {c.fold}</motion.button>}</AnimatePresence>
    </div>}
  </div>;
}
