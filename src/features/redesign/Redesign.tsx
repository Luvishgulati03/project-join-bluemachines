import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import {isPlaceholder,redesign,redesignCopy as c} from '../../content/redesign';

const Ph=({text}:{text:string})=>isPlaceholder(text)?<span className="ph">{text.replace('[placeholder] ','')}<em>{c.placeholderTag}</em></span>:<>{text}</>;

export default function Redesign(){
  return <main className="redesign-page">
    <Link className="back-link" to="/journey"><ArrowLeft size={16}/> {c.back}</Link>
    <p className="eyebrow">{c.eyebrow}</p>
    <h1>{c.title}</h1>
    <p className="redesign-intro"><Ph text={redesign.intro}/></p>
    <ol className="redesign-list">
      {redesign.sections.map((s,i)=><motion.li key={i} className="redesign-item" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.4,delay:i*.05}}>
        <h2><span>{String(i+1).padStart(2,'0')}</span> <Ph text={s.title}/></h2>
        <div className="ba">
          <div className="ba-card now"><small>{c.nowLabel}</small><p><Ph text={s.now}/></p></div>
          <motion.span className="ba-arrow" aria-hidden="true" initial={{x:-6,opacity:0}} whileInView={{x:0,opacity:1}} viewport={{once:true}} transition={{delay:.25}}><ArrowRight size={20}/></motion.span>
          <div className="ba-card idea"><small>{c.ideaLabel}</small><p><Ph text={s.idea}/></p></div>
        </div>
        <p className="ba-why"><strong>{c.whyLabel}:</strong> <Ph text={s.why}/></p>
      </motion.li>)}
    </ol>
    <p className="redesign-disclaimer"><Ph text={redesign.disclaimer}/></p>
    <Link className="btn primary" to="/job">{c.job}</Link>
  </main>;
}
