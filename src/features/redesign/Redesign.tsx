import {useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import {redesign,redesignCopy as c} from '../../content/redesign';
import HomepageMock from './mock/HomepageMock';

export default function Redesign(){
  const reduce=useReducedMotion();
  const frame=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState<number|null>(null);
  const behavior=reduce?'auto' as const:'smooth' as const;

  function toNote(n:number){
    setActive(n);
    const el=document.getElementById(`note-${n}`);
    el?.scrollIntoView({behavior,block:'center'});
    el?.focus({preventScroll:true});
  }
  function toMock(n:number){
    setActive(n);
    const box=frame.current,mark=document.getElementById(`mock-mark-${n}`);
    if(!box||!mark)return;
    box.scrollIntoView({behavior,block:'start'});
    const top=mark.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop-70;
    box.scrollTo({top:Math.max(0,top),behavior});
    mark.focus({preventScroll:true});
  }

  return <main className="redesign-page">
    <Link className="back-link" to="/application"><ArrowLeft size={16}/> {c.back}</Link>
    <p className="eyebrow">{c.eyebrow}</p>
    <h1>{c.title}</h1>
    <p className="redesign-intro">{redesign.intro}</p>
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true"><i/><i/><i/></span>
        <span className="browser-address">{c.frameAddress}</span>
        <Link className="browser-full" to="/redesign/full">{c.fullSize}</Link>
      </div>
      <div className="browser-view" ref={frame} tabIndex={0} aria-label="concept homepage mock, scrollable">
        <HomepageMock onMarker={toNote} activeMarker={active} scrollRoot={frame}/>
      </div>
    </div>
    <h2 className="notes-title">{c.notesTitle}</h2>
    <ol className="redesign-list">
      {redesign.sections.map((s,i)=><motion.li key={s.title} id={`note-${i+1}`} tabIndex={-1} className={`redesign-item ${active===i+1?'active':''}`} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.4}}>
        <h3><span className="note-n">{i+1}</span> {s.title}</h3>
        <div className="ba">
          <div className="ba-card now"><small>{c.nowLabel}</small><p>{s.now}</p></div>
          <span className="ba-arrow" aria-hidden="true"><ArrowRight size={20}/></span>
          <div className="ba-card idea"><small>{c.ideaLabel}</small><p>{s.idea}</p></div>
        </div>
        <p className="ba-why"><strong>{c.whyLabel}:</strong> {s.why}</p>
        <button className="text-link as-button" onClick={()=>toMock(i+1)}>{c.showOnMock}</button>
      </motion.li>)}
    </ol>
    <p className="redesign-disclaimer">{redesign.disclaimer}</p>
    <div className="actions"><Link className="btn primary" to="/application">{c.job}</Link><Link className="text-link" to="/redesign/full">{c.fullSize}</Link></div>
  </main>;
}
