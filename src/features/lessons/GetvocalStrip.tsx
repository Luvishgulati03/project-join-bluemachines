import {motion} from 'framer-motion';
import {getvocalStrip as g} from '../../content/lessons';

export default function GetvocalStrip(){
  return <section className="getvocal-strip" aria-label={g.title}>
    <p className="eyebrow">{g.title}</p>
    <p className="gv-intro">{g.intro}</p>
    <ul className="gv-items">
      {g.items.map((item,i)=><motion.li key={item} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.5+i*.04}}>{item}</motion.li>)}
    </ul>
    <p className="gv-note">{g.note}</p>
  </section>;
}
