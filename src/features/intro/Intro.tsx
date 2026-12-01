import {Link} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {GraduationCap,Sparkles} from 'lucide-react';
import Guide from '../../components/avatar/Guide';
import HenryFace from '../../components/avatar/HenryFace';
import TalkToHenryButton from '../../components/ui/TalkToHenryButton';
import {introChoice as ch} from '../../content/application';
import {intro as c} from '../../content/site';

export default function Intro(){
  const reduce=useReducedMotion();
  return <main className="intro-screen">
    <div className="intro-side">
      <motion.div className="intro-guide" initial={{x:-80,opacity:0}} animate={{x:0,opacity:1}} transition={{type:'spring',stiffness:120,damping:16}}>
        <Guide state="walking" size={112}/>
        <motion.span className="speech" initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} transition={{delay:.6,type:'spring',stiffness:300}}>{c.guideLine}</motion.span>
      </motion.div>
    </div>
    <div className="intro-content">
      <motion.h1 initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.2}}>{c.title}</motion.h1>
      {c.lines.map((l,i)=><motion.p key={l} className="intro-line" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.45+i*.35}}>{l}</motion.p>)}
      <motion.div className="intro-choices" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.1}}>
        <Link className="choice-primary" to="/application">
          <motion.span className="cp-title" animate={reduce?{}:{x:[0,4,0]}} transition={{duration:1.6,repeat:Infinity,ease:'easeInOut'}}>{ch.primary}</motion.span>
          <span className="cp-sub">{ch.primarySub}</span>
        </Link>
        <Link className="choice-bonus" to="/redesign">
          <span className="cb-text">
            <span className="cb-badge"><Sparkles size={13}/> {ch.bonusBadge}</span>
            <span className="cb-title">{ch.bonusTitle}</span>
            <span className="cb-sub">{ch.bonusSub}</span>
          </span>
          <span className="bm-thumb" aria-hidden="true">
            <span className="bm-thumb-aurora"><i/><i/></span>
            <span className="bm-thumb-nav"><i/><b/><b/></span>
            <span className="bm-thumb-h">{ch.bonusThumbTitle}</span>
            <span className="bm-thumb-call"><span className="bm-thumb-orb"/><em/><em/><em className="me"/></span>
          </span>
        </Link>
        <Link className="choice-secondary" to="/journey"><GraduationCap size={18}/> {ch.secondary}</Link>
      </motion.div>
      <motion.aside className="intro-henry" aria-label={ch.henryTitle} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.35}}>
        <span className="ih-face"><HenryFace size={46}/><span className="henry-bubbles" aria-hidden="true"><i/><i/><i/><i/></span></span>
        <div className="ih-text"><strong>{ch.henryTitle}</strong><span>{ch.henryBody}</span></div>
        <TalkToHenryButton/>
      </motion.aside>
    </div>
  </main>;
}
