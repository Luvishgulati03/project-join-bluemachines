import {useEffect,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Phone,PhoneIncoming,User} from 'lucide-react';
import LessonShell from '../../components/lesson/LessonShell';
import {answerCall as c} from '../../content/lessons';
import {stopById} from '../../content/path';

type Phase='ringing'|'order'|'running';

export default function AnswerCall(){
  const reduce=useReducedMotion();
  const [phase,setPhase]=useState<Phase>('ringing');
  const [placed,setPlaced]=useState<string[]>([]);
  const [miss,setMiss]=useState<{id:string;n:number}|null>(null);
  const guide=phase==='ringing'?c.guide:phase==='order'?(miss?c.notYet:c.orderPrompt):c.running;

  function tap(id:string){
    if(c.correctOrder[placed.length]===id){
      const next=[...placed,id];setPlaced(next);setMiss(null);
      if(next.length===c.correctOrder.length)setPhase('running');
    }else setMiss(m=>({id,n:(m?.n??0)+1}));
  }

  return <LessonShell stop={stopById('call')} title={c.title} guide={guide} guideState={phase==='ringing'?'pointing':'thinking'} learned={c.learned}>
    {(finish,finished)=><>
      <AnimatePresence mode="wait">
        {phase==='ringing'?<motion.div key="ring" className="phone-card" exit={{opacity:0,scale:.9}} transition={{duration:.2}}>
          <div className="phone-ring">
            {!reduce&&[0,1,2].map(i=><motion.span key={i} className="ripple" initial={{scale:.6,opacity:.6}} animate={{scale:1.9,opacity:0}} transition={{duration:1.8,repeat:Infinity,delay:i*.6,ease:'easeOut'}}/>)}
            <motion.span className="phone-icon" animate={reduce?{}:{rotate:[0,-14,14,-10,10,0,0,0]}} transition={{duration:1.1,repeat:Infinity,repeatDelay:.4}}><PhoneIncoming size={34}/></motion.span>
          </div>
          <p className="phone-caller"><strong>{c.caller}</strong><span>{c.callerName}</span></p>
          <button className="btn pickup" onClick={()=>setPhase('order')} autoFocus><Phone size={18}/> {c.pickUp}</button>
        </motion.div>
        :<motion.div key="order" className="pipeline-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <div className="pipeline" aria-label="call pipeline">
            <span className="pipe-end"><User size={18}/><small>caller</small></span>
            {c.correctOrder.map((_,i)=>{const id=placed[i];const chip=c.chips.find(x=>x.id===id);return <div className="pipe-step" key={i}>
              <span className="pipe-arrow" aria-hidden="true">→</span>
              <div className={`pipe-slot ${chip?'filled':''}`}>
                {chip?<motion.span layoutId={`chip-${chip.id}`} className="pipe-chip"><strong>{chip.label}</strong><small>{chip.note}</small></motion.span>:<span className="pipe-empty">{c.slotHint} {i+1}</span>}
              </div>
            </div>;})}
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-end"><User size={18}/><small>caller</small></span>
            {phase==='running'&&!finished&&<motion.span className="pipe-pulse" aria-hidden="true" initial={{left:'2%',opacity:0}} animate={{left:['2%','96%'],opacity:[0,1,1,0]}} transition={{duration:reduce?.01:1.6,ease:'easeInOut'}}/>}
          </div>
          {phase==='order'&&<div className="chip-pool" role="group" aria-label="steps to place">
            {c.chips.filter(x=>!placed.includes(x.id)).map(x=><motion.button key={x.id} layoutId={`chip-${x.id}`} className="pool-chip"
              animate={miss?.id===x.id?{x:[0,-8,8,-5,5,0]}:{x:0}} transition={{duration:.35}} data-miss={miss?.id===x.id?miss.n:undefined}
              onClick={()=>tap(x.id)} whileHover={{y:-3}} whileTap={{scale:.95}}>
              {x.label}
            </motion.button>)}
          </div>}
          {phase==='running'&&<RunningFallback finish={finish} reduce={!!reduce}/>}
        </motion.div>}
      </AnimatePresence>
    </>}
  </LessonShell>;
}

// with reduced motion the pulse animation is instant; this makes sure finish still fires once.
function RunningFallback({finish,reduce}:{finish:()=>void;reduce:boolean}){
  useEffect(()=>{const t=setTimeout(finish,reduce?300:2000);return()=>clearTimeout(t)},[finish,reduce]);
  return null;
}
