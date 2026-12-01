import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {ArrowRight,SkipForward} from 'lucide-react';
import Guide from '../../components/avatar/Guide';
import {intro as c} from '../../content/site';
import {useSkipToEnd} from '../../hooks/useSkipToEnd';

export default function Intro(){
  const skip=useSkipToEnd();
  return <main className="intro-screen">
    <div className="intro-side">
      <motion.div className="intro-guide" initial={{x:-80,opacity:0}} animate={{x:0,opacity:1}} transition={{type:'spring',stiffness:120,damping:16}}>
        <Guide state="walking" size={112}/>
        <motion.span className="speech" initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} transition={{delay:.6,type:'spring',stiffness:300}}>{c.guideLine}</motion.span>
      </motion.div>
    </div>
    <div className="intro-content">
      <motion.p className="eyebrow" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.1}}>{c.eyebrow}</motion.p>
      <motion.h1 initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.2}}>{c.title}</motion.h1>
      {c.lines.map((l,i)=><motion.p key={l} className="intro-line" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.45+i*.35}}>{l}</motion.p>)}
      <motion.div className="actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.2}}>
        <Link className="btn primary big" to="/journey">{c.start} <ArrowRight size={18}/></Link>
        <button className="text-link as-button" onClick={skip}>{c.skip} <SkipForward size={15}/></button>
      </motion.div>
    </div>
  </main>;
}
