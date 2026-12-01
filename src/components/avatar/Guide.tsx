import {motion,useReducedMotion} from 'framer-motion';

export type GuideState='idle'|'walking'|'pointing'|'thinking'|'celebrating'|'worried';

export default function Guide({state='idle',size=92}:{state?:GuideState;size?:number}){
  const reduce=useReducedMotion();
  const arm=state==='pointing'?-45:state==='celebrating'?-55:state==='thinking'?18:state==='worried'?30:8;
  const body=reduce?{}:state==='walking'?{y:[0,-4,0],rotate:[0,-3,0,3,0]}:state==='celebrating'?{y:[0,-8,0]}:{y:[0,-2,0]};
  const dur=state==='walking'?.5:state==='celebrating'?.7:2.8;
  return <motion.svg className="guide" width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="a small explorer avatar representing luvish" animate={body} transition={{duration:dur,repeat:reduce?0:Infinity,ease:'easeInOut'}}>
    <path d="M25 74 Q14 60 24 43 L34 33 Q50 24 65 35 L74 48 L68 75 Z" fill="var(--surface-raised)" stroke="var(--cyan)" strokeWidth="2"/>
    <path d="M70 48 Q91 39 91 57 L77 70" fill="none" stroke="var(--amber)" strokeWidth="5" strokeLinecap="round"/>
    <motion.path d="M39 68 L35 88" stroke="var(--text)" strokeWidth="7" strokeLinecap="round" style={{transformOrigin:'39px 68px'}} animate={!reduce&&state==='walking'?{rotate:[0,14,0,-14,0]}:{rotate:0}} transition={{duration:.5,repeat:!reduce&&state==='walking'?Infinity:0}}/>
    <motion.path d="M62 68 L65 88" stroke="var(--text)" strokeWidth="7" strokeLinecap="round" style={{transformOrigin:'62px 68px'}} animate={!reduce&&state==='walking'?{rotate:[0,-14,0,14,0]}:{rotate:0}} transition={{duration:.5,repeat:!reduce&&state==='walking'?Infinity:0}}/>
    <path d="M31 44 L18 55" stroke="var(--text)" strokeWidth="6" strokeLinecap="round"/>
    <motion.path d="M65 44 L79 56" stroke="var(--text)" strokeWidth="6" strokeLinecap="round" style={{transformOrigin:'65px 44px'}} animate={{rotate:arm}}/>
    <rect x="31" y="15" width="38" height="31" rx="16" fill="var(--amber)"/>
    <path d="M27 30 Q28 7 50 8 Q72 7 73 29 L65 22 L36 22 Z" fill="var(--blue)"/>
    <circle cx="42" cy="31" r="2" fill="var(--bg)"/><circle cx="57" cy="31" r="2" fill="var(--bg)"/>
    {state==='worried'
      ?<path d="M44 41 Q50 37 56 41" fill="none" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round"/>
      :<path d="M44 39 Q50 42 56 39" fill="none" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round"/>}
    <path d="M74 41 Q88 38 87 60" fill="none" stroke="var(--green)" strokeWidth="3"/>
  </motion.svg>;
}
