import {useEffect,useRef,useState,type MouseEvent,type ReactNode,type RefObject} from 'react';
import {animate,motion,useInView,useReducedMotion} from 'framer-motion';
import {ArrowRight,ArrowUpRight,ShieldCheck} from 'lucide-react';
import {customers,emi,fde,industries,industryRow,mockEnd,mockHero,mockNav,mockStrip,realSite,resultCopy,results,trust,type IndustryId} from '../../../content/mock';
import SamplePlayer from './SamplePlayer';

type Props={onMarker?:(n:number)=>void;activeMarker?:number|null;scrollRoot?:RefObject<HTMLElement|null>;full?:boolean};
const ease=[.2,.7,.2,1] as const;
const rowFor:Record<IndustryId,string|null>={lending:'Lending & banks',funds:'Mutual funds',travel:null,health:'Diagnostics & health'};

// a cta that does nothing except say so. no forms, nothing collected.
function ConceptButton({children,variant,icon}:{children:ReactNode;variant:'white'|'glass'|'ink'|'line';icon?:boolean}){
  const [tip,setTip]=useState(false);
  return <span className="bm-cta-wrap">
    <button type="button" className={`bm-btn ${variant}`} onClick={()=>{setTip(true);setTimeout(()=>setTip(false),1600)}}>{children}{icon&&<ArrowRight size={15} className="bm-btn-arrow"/>}</button>
    {tip&&<span className="bm-tip" role="status">{mockNav.conceptOnly}</span>}
  </span>;
}

// soft light that follows the cursor across a card
function spot(e:MouseEvent<HTMLElement>){
  const r=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);
  e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`);
}

function CountUp({value,suffix,root}:{value:number;suffix:string;root?:RefObject<HTMLElement|null>}){
  const ref=useRef<HTMLSpanElement>(null);
  const reduce=useReducedMotion();
  const seen=useInView(ref,{once:true,root:root as RefObject<Element>|undefined});
  const [n,setN]=useState(reduce?value:0);
  useEffect(()=>{
    if(!seen||reduce){setN(value);return}
    const a=animate(0,value,{duration:1.4,ease:[.16,1,.3,1],onUpdate:v=>setN(Math.round(v))});
    return()=>a.stop();
  },[seen,value,reduce]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Words({text,className}:{text:string;className:string}){
  return <h2 className={className} aria-label={text}>
    {text.split(' ').map((w,i)=><motion.span key={i} aria-hidden="true" className="bm-word" initial={{opacity:0,y:'0.5em',filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.7,delay:.15+i*.07,ease}}>{w}&nbsp;</motion.span>)}
  </h2>;
}

export default function HomepageMock({onMarker,activeMarker=null,scrollRoot,full=false}:Props){
  const [ind,setInd]=useState<IndustryId>('lending');
  const [emiAt,setEmiAt]=useState(0);
  const industry=industries.find(i=>i.id===ind)!;
  const root=scrollRoot as RefObject<Element>|undefined;
  const vp={once:true,root,margin:'0px 0px -60px 0px'};
  const up={initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:vp,transition:{duration:.7,ease}};
  const Marker=({n}:{n:number})=>onMarker?<button type="button" id={`mock-mark-${n}`} className={`bm-marker ${activeMarker===n?'active':''}`} onClick={()=>onMarker(n)} aria-label={`change ${n}, read the note`}>{n}</button>:null;
  const ordered=[...results.all].sort((a,b)=>(b.name===industry.result?.name?1:0)-(a.name===industry.result?.name?1:0));

  return <div className={`bm-mock ${full?'full':''}`}>
    <div className="bm-strip" role="note">{mockStrip}</div>

    <section className="bm-hero">
      <div className="bm-aurora" aria-hidden="true"><i/><i/><i/></div>
      <div className="bm-grain" aria-hidden="true"/>
      <nav className="bm-nav" aria-label="concept navigation">
        <span className="bm-wordmark"><span className="bm-glyph" aria-hidden="true"/>{mockNav.wordmark}<em>{mockNav.concept}</em></span>
        <span className="bm-navlinks">{mockNav.links.map(l=><span key={l}>{l}</span>)}</span>
        <span className="bm-navcta bm-mark-wrap"><ConceptButton variant="glass">{mockNav.agent}</ConceptButton><ConceptButton variant="white">{mockNav.sales}</ConceptButton></span>
      </nav>

      <div className="bm-hero-grid">
        <div className="bm-hero-copy">
          <motion.p className="bm-mono bm-eyebrow on-dark" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6}}><span className="bm-pulse"/>{mockHero.eyebrow}</motion.p>
          <Words text={mockHero.title} className="bm-h1"/>
          <motion.p className="bm-sub" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.7,duration:.6,ease}}>{mockHero.sub}</motion.p>
          <motion.div className="bm-mark-wrap" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.85,duration:.6,ease}}><Marker n={5}/>
            <p className="bm-pick-label">{mockHero.pickLabel}</p>
            <div className="bm-picker" role="radiogroup" aria-label={mockHero.pickLabel}>
              {industries.map(i=><button key={i.id} type="button" role="radio" aria-checked={ind===i.id} className={`bm-pick ${ind===i.id?'on':''}`} onClick={()=>setInd(i.id)}>
                {ind===i.id&&<motion.span layoutId="bm-pick-pill" className="bm-pick-pill" transition={{type:'spring',stiffness:380,damping:32}}/>}
                <span className="bm-pick-text">{i.label}</span>
              </button>)}
            </div>
          </motion.div>
          <motion.div className="bm-mark-wrap bm-ctas" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1,duration:.6,ease}}><Marker n={6}/>
            <ConceptButton variant="white" icon>{mockHero.tryAgent}</ConceptButton>
            <ConceptButton variant="glass">{mockHero.talkSales}</ConceptButton>
          </motion.div>
        </div>

        <motion.div className="bm-hero-side" initial={{opacity:0,y:30,scale:.98}} animate={{opacity:1,y:0,scale:1}} transition={{delay:.35,duration:.9,ease}}>
          <div className="bm-mark-wrap"><Marker n={1}/><SamplePlayer industry={industry}/></div>
          <div className="bm-mark-wrap bm-result-wrap"><Marker n={2}/>
            <motion.div key={ind} className="bm-result" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.5,ease}} aria-live="polite">
              <p className="bm-mono">{resultCopy.eyebrow}</p>
              {industry.result?<>
                <span className="bm-result-stat"><CountUp value={industry.result.value} suffix={industry.result.suffix}/></span>
                <span className="bm-result-label">{industry.result.label}</span>
                <span className="bm-result-name">{industry.result.name}</span>
              </>:<><span className="bm-result-label">{resultCopy.neutral}</span><a className="bm-link" href={realSite} target="_blank" rel="noreferrer">{resultCopy.neutralLink}</a></>}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="bm-logos" aria-label={customers.title}>
      <p className="bm-mono">{customers.title}</p>
      <div className="bm-marquee"><div className="bm-marquee-track">{[0,1].map(k=><span key={k} aria-hidden={k===1}>{customers.names.map(n=><b key={n}>{n}</b>)}</span>)}</div></div>
    </section>

    <section className="bm-fde bm-mark-wrap"><Marker n={4}/>
      <motion.div className="bm-head" {...up}><p className="bm-mono">{fde.eyebrow}</p><h3 className="bm-h2">{fde.title}</h3><p className="bm-lede">{fde.sub}</p></motion.div>
      <div className="bm-timeline">
        <motion.span className="bm-timeline-line" initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={vp} transition={{duration:1.4,ease}}/>
        {fde.steps.map((s,i)=><motion.article key={s.n} className="bm-card bm-spot" onMouseMove={spot} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={vp} transition={{duration:.7,delay:.2+i*.18,ease}}>
          <span className="bm-node" aria-hidden="true"/>
          <p className="bm-mono">{s.n} · {s.tag}</p>
          <strong>{s.title}</strong>
          <p>{s.body}</p>
          <span className="bm-tag">{s.chip}</span>
        </motion.article>)}
      </div>
    </section>

    <section className="bm-emi bm-mark-wrap"><Marker n={3}/>
      <div className="bm-emi-grid">
        <div className="bm-emi-head">
          <motion.div {...up}><p className="bm-mono on-dark">{emi.eyebrow}</p><h3 className="bm-h2">{emi.title}</h3><p className="bm-fine">{emi.note}</p></motion.div>
          <div className="bm-emi-meter" aria-hidden="true">{emi.steps.map((s,i)=><span key={s.product} className={i<=emiAt?'on':''}/>)}</div>
        </div>
        <ol className="bm-emi-list">
          <span className="bm-emi-rail" aria-hidden="true"><motion.i animate={{scaleY:(emiAt+1)/emi.steps.length}} transition={{duration:.6,ease}}/></span>
          {emi.steps.map((s,i)=><motion.li key={s.product} className={i===emiAt?'on':i<emiAt?'past':''} initial={{opacity:0,x:-14}} whileInView={{opacity:1,x:0}} viewport={{root,margin:'-45% 0px -45% 0px'}} onViewportEnter={()=>setEmiAt(i)} transition={{duration:.5,ease}}>
            <span className="bm-emi-dot" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
            <div><p className="bm-mono on-dark">{s.tag}</p><strong>{s.product}</strong><span>{s.example}</span></div>
          </motion.li>)}
        </ol>
      </div>
    </section>

    <section className="bm-results">
      <motion.h3 className="bm-h2" {...up}>{results.title}</motion.h3>
      <div className="bm-results-grid">
        {ordered.map((r,i)=><motion.article layout key={r.name} className={`bm-rcard g${results.all.indexOf(r)} ${r.name===industry.result?.name?'picked':''}`} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={vp} transition={{duration:.6,delay:i*.08,ease,layout:{duration:.5,ease}}}>
          <ArrowUpRight size={16} className="bm-rcard-arrow"/>
          <span className="bm-rcard-stat"><CountUp value={r.value} suffix={r.suffix} root={scrollRoot}/></span>
          <span className="bm-rcard-label">{r.label}</span>
          <span className="bm-rcard-name">{r.name}</span>
        </motion.article>)}
      </div>
    </section>

    <section className="bm-trust">
      <motion.div className="bm-head" {...up}><p className="bm-mono on-dark">{trust.eyebrow}</p><h3 className="bm-h2">{trust.title}</h3></motion.div>
      <div className="bm-trust-grid">{trust.groups.map((g,i)=><motion.div key={g.tag} className="bm-trust-item bm-spot" onMouseMove={spot} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={vp} transition={{duration:.6,delay:i*.08,ease}}>
        <p className="bm-mono">{g.tag}</p><strong>{g.title}</strong><span>{g.body}</span>
      </motion.div>)}</div>
      <div className="bm-badges">{trust.badges.map(b=><span key={b}><ShieldCheck size={14}/>{b}</span>)}</div>
    </section>

    <section className="bm-industries">
      <motion.div className="bm-head center" {...up}><p className="bm-mono">{industryRow.eyebrow}</p><h3 className="bm-h2">{industryRow.title}</h3></motion.div>
      <ul className="bm-ind-row">{industryRow.items.map(x=><li key={x} className={x===rowFor[ind]?'on':''}>{x}</li>)}</ul>
      <motion.div className="bm-ind-card" {...up}>
        <div className="bm-aurora soft" aria-hidden="true"><i/><i/></div>
        <strong>{industryRow.lending.title}</strong><span>{industryRow.lending.sub}</span>
        <ul>{industryRow.lending.uses.map(u=><li key={u}>{u}</li>)}</ul>
      </motion.div>
    </section>

    <section className="bm-end">
      <div className="bm-aurora warm" aria-hidden="true"><i/><i/><i/></div>
      <div className="bm-grain" aria-hidden="true"/>
      <motion.div className="bm-end-inner" {...up}>
        <h3 className="bm-h2">{mockEnd.title}</h3>
        <p>{mockEnd.sub}</p>
        <div className="bm-ctas center"><ConceptButton variant="white" icon>{mockEnd.tryAgent}</ConceptButton><ConceptButton variant="glass">{mockEnd.talkSales}</ConceptButton></div>
      </motion.div>
    </section>
    <footer className="bm-foot"><span className="bm-wordmark"><span className="bm-glyph" aria-hidden="true"/>{mockNav.wordmark}<em>{mockNav.concept}</em></span><span>{mockStrip}</span><a className="bm-link" href={realSite} target="_blank" rel="noreferrer">bluemachines.ai <ArrowUpRight size={13}/></a></footer>
  </div>;
}
