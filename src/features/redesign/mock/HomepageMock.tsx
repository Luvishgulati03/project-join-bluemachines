import {useRef,useState,type ReactNode,type RefObject} from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
import {emi,fde,industries,industryRow,mockEnd,mockHero,mockNav,mockStrip,realSite,resultCopy,trust,type IndustryId} from '../../../content/mock';
import SamplePlayer from './SamplePlayer';

type Props={onMarker?:(n:number)=>void;activeMarker?:number|null;scrollRoot?:RefObject<HTMLElement|null>;full?:boolean};

// a cta that does nothing except say so. no forms, nothing collected.
function ConceptButton({children,variant}:{children:ReactNode;variant:'solid'|'outline'|'dark'|'light'}){
  const [tip,setTip]=useState(false);
  return <span className="bm-cta-wrap">
    <button type="button" className={`bm-btn ${variant}`} onClick={()=>{setTip(true);setTimeout(()=>setTip(false),1600)}}>{children}</button>
    {tip&&<span className="bm-tip" role="status">{mockNav.conceptOnly}</span>}
  </span>;
}

export default function HomepageMock({onMarker,activeMarker=null,scrollRoot,full=false}:Props){
  const [ind,setInd]=useState<IndustryId>('lending');
  const industry=industries.find(i=>i.id===ind)!;
  const localRoot=useRef<HTMLDivElement>(null);
  const viewport={once:true,root:scrollRoot as RefObject<Element>|undefined,margin:'-20px'};
  const Marker=({n}:{n:number})=>onMarker?<button type="button" id={`mock-mark-${n}`} className={`bm-marker ${activeMarker===n?'active':''}`} onClick={()=>onMarker(n)} aria-label={`change ${n}, read the note`}>{n}</button>:null;

  return <div className={`bm-mock ${full?'full':''}`} ref={localRoot}>
    <div className="bm-strip" role="note">{mockStrip}</div>
    <nav className="bm-nav" aria-label="concept navigation">
      <span className="bm-wordmark">{mockNav.wordmark}<em>{mockNav.concept}</em></span>
      <span className="bm-navlinks">{mockNav.links.map(l=><span key={l}>{l}</span>)}</span>
      <span className="bm-navcta"><ConceptButton variant="outline">{mockNav.agent}</ConceptButton><ConceptButton variant="solid">{mockNav.sales}</ConceptButton></span>
    </nav>

    <section className="bm-hero">
      <div className="bm-hero-copy">
        <p className="bm-eyebrow">{mockHero.eyebrow}</p>
        <h2 className="bm-h1">{mockHero.title}</h2>
        <p className="bm-sub">{mockHero.sub}</p>
        <div className="bm-mark-wrap"><Marker n={5}/>
          <p className="bm-pick-label">{mockHero.pickLabel}</p>
          <div className="bm-picker" role="radiogroup" aria-label={mockHero.pickLabel}>
            {industries.map(i=><button key={i.id} type="button" role="radio" aria-checked={ind===i.id} className={`bm-pick ${ind===i.id?'on':''}`} onClick={()=>setInd(i.id)}>{i.label}</button>)}
          </div>
        </div>
        <div className="bm-mark-wrap bm-ctas"><Marker n={6}/>
          <ConceptButton variant="dark">{mockHero.tryAgent}</ConceptButton>
          <ConceptButton variant="dark">{mockHero.talkSales}</ConceptButton>
        </div>
      </div>
      <div className="bm-hero-side">
        <div className="bm-mark-wrap"><Marker n={1}/><SamplePlayer industry={industry}/></div>
        <div className="bm-mark-wrap"><Marker n={2}/>
          <motion.div key={ind} className="bm-result" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.3}} aria-live="polite">
            <p className="bm-eyebrow">{resultCopy.eyebrow}</p>
            {industry.result?<><strong className="bm-result-name">{industry.result.name}</strong><span className="bm-result-stat">{industry.result.stat}</span><span className="bm-result-detail">{industry.result.detail}</span></>
              :<><span className="bm-result-detail">{resultCopy.neutral}</span><a className="bm-link" href={realSite} target="_blank" rel="noreferrer">{resultCopy.neutralLink}</a></>}
          </motion.div>
        </div>
      </div>
    </section>

    <section className="bm-fde bm-mark-wrap"><Marker n={4}/>
      <h3 className="bm-h2">{fde.title}</h3>
      <ol className="bm-steps">{fde.steps.map((s,i)=><motion.li key={s.n} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{delay:i*.12}}><span className="bm-step-n">{s.n}</span><strong>{s.title}</strong>{s.body&&<span>{s.body}</span>}</motion.li>)}</ol>
    </section>

    <section className="bm-emi bm-mark-wrap"><Marker n={3}/>
      <h3 className="bm-h2">{emi.title}</h3>
      <p className="bm-fine light">{emi.note}</p>
      <ol className="bm-emi-list">{emi.steps.map((s,i)=><motion.li key={s.product} initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={viewport} transition={{delay:.05}}>
        <span className="bm-emi-n">{String(i+1).padStart(2,'0')}</span>
        <div><strong>{s.product}</strong><span className="bm-emi-line">{s.line}</span><span className="bm-emi-ex">{s.example}</span></div>
      </motion.li>)}</ol>
    </section>

    <section className="bm-trust">
      <h3 className="bm-h2">{trust.title}</h3>
      <div className="bm-trust-grid">{trust.groups.map(g=><div key={g.title}><strong>{g.title}</strong><ul>{g.items.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>
    </section>

    <section className="bm-industries">
      <h3 className="bm-h2">{industryRow.title}</h3>
      <ul>{industryRow.items.map(x=><li key={x} className={x===industry.label||(ind==='health'&&x==='diagnostics & health')?'on':''}>{x}</li>)}</ul>
    </section>

    <section className="bm-end">
      <h3 className="bm-h2">{mockEnd.title}</h3>
      <div className="bm-ctas"><ConceptButton variant="light">{mockEnd.tryAgent}</ConceptButton><ConceptButton variant="light">{mockEnd.talkSales}</ConceptButton></div>
    </section>
    <footer className="bm-foot"><span className="bm-wordmark">{mockNav.wordmark}<em>{mockNav.concept}</em></span><span>{mockStrip}</span><a className="bm-link" href={realSite} target="_blank" rel="noreferrer">bluemachines.ai <ArrowUpRight size={13}/></a></footer>
  </div>;
}
