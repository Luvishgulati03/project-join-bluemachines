import {useEffect,useState} from 'react';
import {motion} from 'framer-motion';
import {Loader2,MessageSquare,ServerCrash,HelpCircle} from 'lucide-react';
import LessonShell from '../../components/lesson/LessonShell';
import CheckBar,{type Verdict} from '../../components/ui/CheckBar';
import {apiDown as c,lessonShell} from '../../content/lessons';
import {links} from '../../content/links';
import {stopById} from '../../content/path';
import ChoiceList from './ChoiceList';

type Phase='asking'|'calling'|'timeout';

export default function ApiDown(){
  const [phase,setPhase]=useState<Phase>('asking');
  useEffect(()=>{
    const a=setTimeout(()=>setPhase('calling'),700),b=setTimeout(()=>setPhase('timeout'),2300);
    return()=>{clearTimeout(a);clearTimeout(b)};
  },[]);
  const extra=<div className="blue-note"><p>{c.blueLine}</p><div className="source-links">{c.blueLinks.map(l=><a key={l.key} href={links[l.key]} target="_blank" rel="noreferrer">{l.label}</a>)}</div></div>;
  return <LessonShell stop={stopById('api')} title={c.title} guide={phase==='timeout'?c.ask:c.guide} guideState={phase==='timeout'?'worried':'thinking'} learned={c.learned} extra={extra}>
    {(finish)=><Stage phase={phase} finish={finish}/>}
  </LessonShell>;
}

function Stage({phase,finish}:{phase:Phase;finish:()=>void}){
  const [choice,setChoice]=useState<string|null>(null),[verdict,setVerdict]=useState<Verdict|null>(null),[won,setWon]=useState(false);
  const picked=c.options.find(o=>o.id===choice);
  return <div className="api-card">
    <span className="sample-tag">{lessonShell.sample}</span>
    <motion.p className="bubble customer api-ask" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><small>customer</small>{c.customer}</motion.p>
    <div className="api-flow" aria-label="what happens behind the call">
      <div className="api-node ok"><MessageSquare size={16}/><span>{c.nodes.understand}</span></div>
      <span className="api-link" aria-hidden="true"/>
      <motion.div className={`api-node ${phase==='timeout'?'fail':phase==='calling'?'busy':''}`} animate={phase==='timeout'?{x:[0,-6,6,-4,4,0]}:{}} transition={{duration:.4}}>
        {phase==='timeout'?<ServerCrash size={16}/>:<Loader2 size={16} className={phase==='calling'?'spin':''}/>}
        <span>{c.nodes.lookup}</span>
        {phase==='calling'&&<small>{c.waiting}</small>}
        {phase==='timeout'&&<motion.small className="fail-label" initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}}>✕ {c.timeout}</motion.small>}
      </motion.div>
      <span className="api-link" aria-hidden="true"/>
      <div className={`api-node ${phase==='timeout'?'ask':'dim'}`}><HelpCircle size={16}/><span>{c.nodes.reply}</span></div>
    </div>
    {phase==='timeout'&&<motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
      <ChoiceList label={c.ask} options={c.options} value={choice} onChange={setChoice} disabled={!!verdict}/>
      {!verdict&&<button className="btn primary check-btn" disabled={!choice} onClick={()=>{const ok=choice===c.right;setVerdict(ok?'right':'wrong');if(ok)setWon(true)}}>{lessonShell.check}</button>}
    </motion.div>}
    <CheckBar verdict={verdict} title={verdict==='right'?lessonShell.right:lessonShell.wrong} body={picked?.why??''} actionLabel={won?lessonShell.continue:lessonShell.tryAgain}
      onAction={()=>{setVerdict(null);if(won)finish();else setChoice(null)}}/>
  </div>;
}
