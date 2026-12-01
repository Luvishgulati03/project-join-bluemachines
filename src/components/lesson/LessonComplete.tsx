import {useEffect,useRef,type ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowRight,Check} from 'lucide-react';
import {lessonShell} from '../../content/lessons';
import Burst from '../ui/Burst';

export default function LessonComplete({learned,extra,continueTo='/journey',continueLabel=lessonShell.continue,secondary}:{learned:string;extra?:ReactNode;continueTo?:string;continueLabel?:string;secondary?:ReactNode}){
  const reduce=useReducedMotion();
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{ref.current?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})},[reduce]);
  return <motion.section ref={ref} className="lesson-complete" aria-live="polite" initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{type:'spring',stiffness:260,damping:26}}>
    <div className="lc-head">
      <span className="lc-check"><Check size={20}/><Burst/></span>
      <div><p className="eyebrow">{lessonShell.completeEyebrow}</p><p className="lc-learned">{learned}</p></div>
    </div>
    {extra}
    <div className="lc-actions">
      <Link className="btn primary lc-continue" to={continueTo}>{continueLabel} <ArrowRight size={17}/></Link>
      {secondary}
    </div>
  </motion.section>;
}
