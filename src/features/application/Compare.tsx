import {motion} from 'framer-motion';
import {compare as c} from '../../content/application';

// a table on desktop, stacked cards on mobile (same markup, css switches layout).
export default function Compare(){
  return <section className="app-section" aria-labelledby="cmp-title">
    <h2 id="cmp-title">{c.title}</h2>
    <p className="app-intro">{c.intro}</p>
    <div className="cmp" role="table" aria-label={c.title}>
      <div className="cmp-row cmp-head" role="row"><span role="columnheader"/><span role="columnheader">{c.colA}</span><span role="columnheader" className="cmp-blue">{c.colB}</span></div>
      {c.rows.map((r,i)=><motion.div key={r.label} className="cmp-row" role="row" initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-30px'}} transition={{delay:i*.06,duration:.35}}>
        <span className="cmp-label" role="rowheader">{r.label}</span>
        <span role="cell" data-col={c.colA}>{r.getvocal}</span>
        <span role="cell" data-col={c.colB} className="cmp-blue">{r.blue}</span>
      </motion.div>)}
    </div>
    <motion.p className="app-takeaway" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}>{c.takeaway}</motion.p>
  </section>;
}
