import {AnimatePresence,motion} from 'framer-motion';
import {Check,X} from 'lucide-react';
import Burst from './Burst';

export type Verdict='right'|'wrong';

// the duolingo-style bar that slides up after "check". never punishing: wrong just means try again.
export default function CheckBar({verdict,title,body,actionLabel,onAction}:{verdict:Verdict|null;title:string;body:string;actionLabel:string;onAction:()=>void}){
  return <div className="checkbar-slot" aria-live="polite">
    <AnimatePresence>
      {verdict&&<motion.div key={verdict+body} className={`checkbar is-${verdict}`} role="status"
        initial={{y:'110%',opacity:0}} animate={verdict==='wrong'?{y:0,opacity:1,x:[0,-7,7,-4,4,0]}:{y:0,opacity:1}} exit={{y:'110%',opacity:0}}
        transition={{type:'spring',stiffness:380,damping:30,x:{duration:.4,delay:.15}}}>
        <span className="checkbar-icon">{verdict==='right'?<Check size={20}/>:<X size={20}/>}{verdict==='right'&&<Burst/>}</span>
        <div className="checkbar-text"><strong>{title}</strong><span>{body}</span></div>
        <button className="btn primary" onClick={onAction} autoFocus>{actionLabel}</button>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
