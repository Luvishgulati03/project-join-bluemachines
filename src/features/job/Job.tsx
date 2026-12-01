import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Gift,Lightbulb} from 'lucide-react';
import Guide from '../../components/avatar/Guide';
import TalkToHenryButton from '../../components/ui/TalkToHenryButton';
import {jobCards,jobCopy as c} from '../../content/job';
import {links} from '../../content/links';
import {useProgress} from '../../state/useProgress';

export default function Job(){
  const {complete}=useProgress();
  useEffect(()=>{complete('job')},[complete]);
  return <main className="job-page">
    <motion.div className="job-guide" initial={{x:-60,opacity:0}} animate={{x:0,opacity:1}} transition={{type:'spring',stiffness:160,damping:18}}>
      <Guide state="celebrating" size={96}/>
      <motion.span className="speech" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} transition={{delay:.45}}>{c.guide}</motion.span>
    </motion.div>
    <p className="eyebrow">{c.eyebrow}</p>
    <h1>{c.title}</h1>
    {c.lines.map((l,i)=><motion.p key={l} className="job-line" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.25+i*.15}}>{l}</motion.p>)}
    <div className="job-cta">
      <motion.a className="btn primary big" href={links.email} whileHover={{y:-3}} whileTap={{scale:.97}}>{c.cta}</motion.a>
      <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">{c.resume}</a>
      <a className="text-link" href={links.github} target="_blank" rel="noreferrer">{c.github}</a>
      <a className="text-link" href={links.portfolio} target="_blank" rel="noreferrer">{c.portfolio}</a>
    </div>
    <ul className="job-cards">
      {jobCards.map((card,i)=><motion.li key={card.title} className="job-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.4+i*.08}} whileHover={{y:-4}}>
        <div className="job-card-head"><strong>{card.title}</strong><span>{card.when}</span></div>
        <p className="job-role">{card.role}</p>
        {card.lines.map(l=><p key={l}>{l}</p>)}
        {card.link&&<a className="text-link" href={card.link.href} target="_blank" rel="noreferrer">{card.link.label}</a>}
      </motion.li>)}
    </ul>
    <div className="job-more">
      <TalkToHenryButton/>
      <Link className="job-more-link" to="/redesign"><Lightbulb size={16}/> {c.redesign} →</Link>
      <Link className="job-more-link" to="/orb"><Gift size={16}/> {c.orb}</Link>
    </div>
  </main>;
}
