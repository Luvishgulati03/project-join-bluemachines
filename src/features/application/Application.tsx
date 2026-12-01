import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Lightbulb,Star} from 'lucide-react';
import BonusCard from '../../components/ui/BonusCard';
import TalkToHenryButton from '../../components/ui/TalkToHenryButton';
import {appHeader as h,appLinks as l} from '../../content/application';
import {jobCards,jobCopy} from '../../content/job';
import {links} from '../../content/links';
import {useProgress} from '../../state/useProgress';
import Compare from './Compare';
import Help from './Help';
import Products from './Products';

function Cta(){
  return <div className="job-cta">
    <motion.a className="btn primary big" href={links.email} whileHover={{y:-3}} whileTap={{scale:.97}}>{jobCopy.cta}</motion.a>
    <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">{jobCopy.resume}</a>
    <a className="text-link" href={links.github} target="_blank" rel="noreferrer">{jobCopy.github}</a>
    <a className="text-link" href={links.portfolio} target="_blank" rel="noreferrer">{jobCopy.portfolio}</a>
  </div>;
}

export default function Application(){
  const {complete}=useProgress();
  useEffect(()=>{complete('app')},[complete]);
  return <main className="app-page">
    <header className="app-header">
      <p className="eyebrow">{h.eyebrow}</p>
      <motion.h1 initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}>{h.title}</motion.h1>
      {h.lines.map((x,i)=><motion.p key={x} className="app-line" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.15+i*.12}}>{x}</motion.p>)}
      <p className="app-source">{h.source}</p>
      <Cta/>
      <BonusCard className="app-bonus"/>
    </header>
    <Compare/>
    <Products/>
    <Help/>
    <section className="app-section app-links" aria-label="more">
      <Link className="app-link-card" to="/flow-studio"><Star size={18}/> {l.prototype}</Link>
      <Link className="app-link-card" to="/redesign"><Lightbulb size={18}/> {l.redesign}</Link>
      <TalkToHenryButton label={l.henry}/>
    </section>
    <section className="app-section" aria-labelledby="me-title">
      <h2 id="me-title">{l.meTitle}</h2>
      <ul className="job-cards">
        {jobCards.map((card,i)=><motion.li key={card.title} className="job-card" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} whileHover={{y:-4}}>
          <div className="job-card-head"><strong>{card.title}</strong><span>{card.when}</span></div>
          <p className="job-role">{card.role}</p>
          {card.lines.map(x=><p key={x}>{x}</p>)}
          {card.link&&<a className="text-link" href={card.link.href} target="_blank" rel="noreferrer">{card.link.label}</a>}
        </motion.li>)}
      </ul>
      <Cta/>
    </section>
  </main>;
}
