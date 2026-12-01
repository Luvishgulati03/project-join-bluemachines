import {useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {ChevronDown,Star} from 'lucide-react';
import {products as c} from '../../content/application';

export default function Products(){
  const [open,setOpen]=useState<string|null>('agents');
  return <section className="app-section" aria-labelledby="prod-title">
    <h2 id="prod-title">{c.title}</h2>
    <p className="app-hint">{c.hint}</p>
    <ul className="prod-grid">
      {c.items.map((p,i)=>{const on=open===p.id;return <motion.li key={p.id} className={`prod-tile ${on?'open':''} ${p.built?'built':''}`} layout initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}>
        <button className="prod-head" aria-expanded={on} aria-controls={`prod-${p.id}`} onClick={()=>setOpen(on?null:p.id)}>
          <span className="prod-name">{p.name}</span>
          {p.built&&<span className="prod-tag"><Star size={12}/> {c.builtTag}</span>}
          <ChevronDown size={18} className="prod-chev" aria-hidden="true"/>
        </button>
        <AnimatePresence initial={false}>
          {on&&<motion.div id={`prod-${p.id}`} className="prod-body" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}}>
            <p>{p.plain}</p>
            <p className="prod-fit"><strong>{c.fitLabel}:</strong> {p.fit}</p>
          </motion.div>}
        </AnimatePresence>
      </motion.li>;})}
    </ul>
    <p className="app-note">{c.note}</p>
  </section>;
}
