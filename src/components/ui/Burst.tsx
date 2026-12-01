import {motion,useReducedMotion} from 'framer-motion';

// a tiny ring of dots that flies outward once. purely decorative.
export default function Burst({tone='green',count=8}:{tone?:'green'|'cyan'|'amber';count?:number}){
  const reduce=useReducedMotion();
  if(reduce)return null;
  return <span className={`burst tone-${tone}`} aria-hidden="true">
    {Array.from({length:count},(_,i)=>{
      const a=(i/count)*Math.PI*2;
      return <motion.span key={i} initial={{x:0,y:0,opacity:1,scale:1}} animate={{x:Math.cos(a)*26,y:Math.sin(a)*26,opacity:0,scale:.4}} transition={{duration:.5,ease:'easeOut'}}/>;
    })}
  </span>;
}
