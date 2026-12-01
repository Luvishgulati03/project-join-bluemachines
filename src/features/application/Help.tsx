import {motion} from 'framer-motion';
import {ArrowRight} from 'lucide-react';
import {help as c} from '../../content/application';

export default function Help(){
  return <section className="app-section" aria-labelledby="help-title">
    <h2 id="help-title">{c.title}</h2>
    <p className="app-intro">{c.intro}</p>
    <ul className="help-grid">
      {c.cards.map((card,i)=><motion.li key={card.need} className="help-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-30px'}} transition={{delay:(i%3)*.07}} whileHover={{y:-4}}>
        <small>{c.needLabel}</small>
        <strong>{card.need}</strong>
        <ArrowRight size={16} className="help-arrow" aria-hidden="true"/>
        <small>{c.doneLabel}</small>
        <p>{card.done}</p>
      </motion.li>)}
    </ul>
    <h3 className="week-title">{c.weekTitle}</h3>
    <ol className="week-list">{c.week.map((w,i)=><motion.li key={w} initial={{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.08}}><span>{i+1}</span>{w}</motion.li>)}</ol>
    <p className="app-closing">{c.closing}</p>
  </section>;
}
