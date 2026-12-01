import {useCallback,useEffect,useRef,useState,type ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowRight,Check} from 'lucide-react';
import {blockById,trayCopy,type BlockId} from '../../content/blocks';
import {lessonShell} from '../../content/lessons';
import {useProgress} from '../../state/useProgress';
import BlockChip from '../ui/BlockChip';
import Burst from '../ui/Burst';
import FlyingBlock from './FlyingBlock';

export default function LessonComplete({learned,block,extra,continueTo='/journey',continueLabel=lessonShell.continue,secondary}:{learned:string;block?:BlockId;extra?:ReactNode;continueTo?:string;continueLabel?:string;secondary?:ReactNode}){
  const reduce=useReducedMotion();
  const {landed,incoming}=useProgress();
  const ref=useRef<HTMLDivElement>(null),chipRef=useRef<HTMLSpanElement>(null);
  const [chipEl,setChipEl]=useState<HTMLSpanElement|null>(null);
  const [flown,setFlown]=useState(false);
  useEffect(()=>{ref.current?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});setChipEl(chipRef.current)},[reduce]);
  const done=useCallback(()=>{setFlown(true);landed()},[landed]);
  const flying=!!block&&incoming===block&&!flown;
  return <motion.section ref={ref} className="lesson-complete" aria-live="polite" initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{type:'spring',stiffness:260,damping:26}}>
    <div className="lc-head">
      <span className="lc-check"><Check size={20}/><Burst/></span>
      <div><p className="eyebrow">{lessonShell.completeEyebrow}</p><p className="lc-learned">{learned}</p></div>
    </div>
    {block&&<div className="lc-reward">
      <motion.span className="lc-plus" initial={{scale:0,y:10}} animate={{scale:[0,1.3,1],y:0}} transition={{delay:.2,duration:.45}}>{blockById(block).kind==='badge'?trayCopy.plusBadge:trayCopy.plusOne}</motion.span>
      <motion.span ref={chipRef} initial={{scale:0,rotate:-12}} animate={{scale:1,rotate:0,opacity:flown?.45:1}} transition={{type:'spring',stiffness:420,damping:16,delay:.3}}><BlockChip id={block} size="lg"/></motion.span>
      <span className="lc-hint">{blockById(block).hint}</span>
    </div>}
    {extra}
    <div className="lc-actions">
      <Link className="btn primary lc-continue" to={continueTo}>{continueLabel} <ArrowRight size={17}/></Link>
      {secondary}
    </div>
    {flying&&<FlyingBlock id={block!} from={chipEl} onDone={done}/>}
  </motion.section>;
}
