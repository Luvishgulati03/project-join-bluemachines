import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Bot,Boxes,FileText,Check,Gift,GitBranch,Lightbulb,Lock,Phone,ScrollText,ServerCrash,Star} from 'lucide-react';
import Guide from '../../components/avatar/Guide';
import {journeyCopy as c,stops,type StopId} from '../../content/path';
import {useProgress} from '../../state/useProgress';
import {SEEN_KEY,readJson,writeJson} from '../../state/storage';
import {computeLayout,curve,type PathLayout,type PlacedStop} from './layout';

const icons:Record<StopId,typeof Phone>={call:Phone,prompt:ScrollText,boxes:Boxes,decide:GitBranch,api:ServerCrash,henry:Bot,studio:Star,app:FileText};
type Seen={lit:number[];at:number};

export default function PathMap(){
  const reduce=useReducedMotion();
  const navigate=useNavigate();
  const {completed}=useProgress();
  const wrap=useRef<HTMLDivElement>(null);
  const [width,setWidth]=useState(0);
  const [confirm,setConfirm]=useState<StopId|null>(null);
  // what the visitor saw last time, so only new progress animates.
  const [seen]=useState<Seen>(()=>readJson<Seen>(SEEN_KEY,{lit:[],at:0}));

  useLayoutEffect(()=>{
    const el=wrap.current;if(!el)return;
    const measure=()=>setWidth(el.clientWidth);
    measure();
    const ro=new ResizeObserver(measure);ro.observe(el);
    return()=>ro.disconnect();
  },[]);

  const currentIndex=stops.findIndex(s=>!completed.includes(s.id));
  const lit=stops.map((s,i)=>i<stops.length-1&&completed.includes(s.id)?i:-1).filter(i=>i>=0);
  const guideAt=currentIndex===-1?stops.length-1:currentIndex;

  const litKey=lit.join(',');
  useEffect(()=>{writeJson(SEEN_KEY,{lit:litKey?litKey.split(',').map(Number):[],at:guideAt})},[litKey,guideAt]);

  const layout:PathLayout|null=width>0?computeLayout(width):null;

  // bring the current node into view on arrival
  const ready=width>0;
  useEffect(()=>{
    if(!ready||guideAt<2)return;
    const node=document.querySelector(`[data-stop="${stops[guideAt].id}"]`);
    node?.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});
  },[ready,guideAt,reduce]);

  const current=currentIndex===-1?null:stops[currentIndex];
  return <main className="journey-screen">
    <header className="journey-head">
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="journey-sub">{c.sub}</p>
      {current?<Link className="btn primary" to={current.route}>{currentIndex===0?c.start:current.id==='app'?c.toApplication:c.continueAt(current.title)}</Link>:<><p className="journey-done">{c.allDone}</p><Link className="btn primary" to="/application">{c.toApplication}</Link></>}
    </header>
    <div className="path-wrap" ref={wrap} style={{height:layout?.height??900}}>
      {layout&&<PathCanvas layout={layout} completed={completed} currentIndex={currentIndex} guideAt={guideAt} seen={seen} reduce={!!reduce} onLocked={setConfirm} confirm={confirm} onConfirm={(id)=>{setConfirm(null);navigate(stops.find(s=>s.id===id)!.route)}} onCancel={()=>setConfirm(null)}/>}
    </div>
  </main>;
}

type CanvasProps={layout:PathLayout;completed:StopId[];currentIndex:number;guideAt:number;seen:Seen;reduce:boolean;onLocked:(id:StopId)=>void;confirm:StopId|null;onConfirm:(id:StopId)=>void;onCancel:()=>void};

function PathCanvas({layout,completed,currentIndex,guideAt,seen,reduce,onLocked,confirm,onConfirm,onCancel}:CanvasProps){
  const pts=layout.main.map(m=>m.p);
  const guideFrom=layout.main[Math.min(seen.at,layout.main.length-1)];
  const guideTo=layout.main[guideAt];
  const guidePos=(m:PlacedStop)=>({x:Math.max(0,Math.min(layout.width-60,m.label.side==='right'?m.p.x-m.size/2-58:m.p.x+m.size/2+2)),y:m.p.y-50});
  const moving=!reduce&&guideFrom.i!==guideTo.i;
  const [walking,setWalking]=useState(moving);
  let newIdx=0;
  return <>
    <svg className="path-svg" width={layout.width} height={layout.height} aria-hidden="true">
      {layout.sides.map(s=><path key={s.side.id} d={`M${s.anchor.x},${s.anchor.y} L${s.p.x},${s.p.y}`} className="path-branch"/>)}
      <path d={curve(pts)} className="path-base"/>
      {pts.slice(0,-1).map((a,i)=>{
        if(!layout.main[i]||!completed.includes(layout.main[i].stop.id))return null;
        const isNew=!seen.lit.includes(i)&&!reduce;
        const delay=isNew?.35+(newIdx++)*.35:0;
        return <motion.path key={i} d={curve([a,pts[i+1]])} className="path-lit" initial={isNew?{pathLength:0}:false} animate={{pathLength:1}} transition={{duration:.6,delay,ease:'easeOut'}}/>;
      })}
    </svg>
    {layout.units.map(u=><motion.div key={u.n} className="unit-header" style={{top:u.y}} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:.05*u.n}}>
      <span>{c.unitLabel(u.n)}</span><strong>{u.title}</strong>
    </motion.div>)}
    {layout.main.map(m=>{
      const done=completed.includes(m.stop.id),isCurrent=m.i===currentIndex,locked=false;// every stop is open; the path only suggests an order
      const Icon=icons[m.stop.id];
      const status=done?c.doneLabel:isCurrent?c.currentLabel:c.lockedLabel;
      const cls=`path-node ${done?'done':''} ${isCurrent?'current':''} ${locked?'locked':''} ${m.stop.big?'big':''}`;
      const inner=<>
        <motion.span className="node-disc" style={{width:m.size,height:m.size}} animate={isCurrent&&!reduce?{y:[0,-7,0]}:{y:0}} transition={{duration:1.1,repeat:isCurrent&&!reduce?Infinity:0,ease:'easeInOut'}}>
          {done?<Check size={m.stop.big?34:26} strokeWidth={3}/>:<Icon size={m.stop.big?32:24}/>}
          {locked&&<span className="node-lock"><Lock size={11}/></span>}
        </motion.span>
        <span className={`node-label at-${m.label.side}`} style={{width:m.label.w}}><small>{m.stop.finish?c.finishLabel:<>{m.stop.big?c.big:`${m.stop.n}`} · {status}</>}</small>{m.stop.title}</span>
      </>;
      return <motion.div key={m.stop.id} className={`path-node-wrap ${confirm===m.stop.id?'has-confirm':''}`} data-stop={m.stop.id} style={{left:m.p.x,top:m.p.y,'--size':`${m.size}px`} as CSSProperties} initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',stiffness:420,damping:22,delay:reduce?0:.04*m.i}}>
        {isCurrent&&<span className="start-bubble-pos" aria-hidden="true"><motion.span className="start-bubble" initial={{opacity:0,y:6}} animate={reduce?{opacity:1,y:0}:{opacity:1,y:[0,-4,0]}} transition={{y:{duration:1.1,repeat:Infinity},opacity:{delay:.4}}}>{c.bubbleStart}</motion.span></span>}
        {locked
          ?<button className={cls} onClick={()=>onLocked(m.stop.id)} aria-label={`${m.stop.n}. ${m.stop.title}, ${status}`} aria-haspopup="dialog">{inner}</button>
          :<Link className={cls} to={m.stop.route} aria-label={`${m.stop.n}. ${m.stop.title}, ${status}`}>{inner}</Link>}
        <AnimatePresence>{confirm===m.stop.id&&<JumpConfirm onYes={()=>onConfirm(m.stop.id)} onNo={onCancel}/>}</AnimatePresence>
      </motion.div>;
    })}
    {layout.sides.map((s,k)=><motion.div key={s.side.id} className="path-node-wrap side" style={{left:s.p.x,top:s.p.y,'--size':`${s.size}px`} as CSSProperties} initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',stiffness:420,damping:22,delay:reduce?0:.4+k*.1}}>
      <Link className={`path-node side-node ${s.side.kind}`} to={s.side.route} aria-label={`${s.side.title} (${s.side.note})`}>
        <motion.span className="node-disc" style={{width:s.size,height:s.size}} whileHover={reduce?undefined:{rotate:[0,-8,8,0]}}>{s.side.kind==='chest'?<Gift size={22}/>:<Lightbulb size={22}/>}</motion.span>
        <span className={`node-label at-${s.label.side}`} style={{width:s.label.w}}><small>{s.side.note}</small>{s.side.title}</span>
      </Link>
    </motion.div>)}
    <motion.div className="path-guide" aria-hidden="true" initial={guidePos(moving?guideFrom:guideTo)} animate={guidePos(guideTo)} transition={{duration:moving?1.2:0,ease:'easeInOut',delay:moving?.3:0}} onAnimationComplete={()=>setWalking(false)}>
      <Guide state={walking?'walking':'pointing'} size={60}/>
    </motion.div>
  </>;
}

function JumpConfirm({onYes,onNo}:{onYes:()=>void;onNo:()=>void}){
  const yes=useRef<HTMLButtonElement>(null);
  useEffect(()=>{yes.current?.focus();const k=(e:KeyboardEvent)=>{if(e.key==='Escape')onNo()};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[onNo]);
  return <motion.div className="jump-confirm" role="dialog" aria-label={c.jumpTitle} initial={{opacity:0,scale:.9,y:-6}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.9}} transition={{duration:.18}}>
    <strong>{c.jumpTitle}</strong>
    <p>{c.jumpBody}</p>
    <div><button ref={yes} className="btn primary small" onClick={onYes}>{c.jumpYes}</button><button className="btn secondary small" onClick={onNo}>{c.jumpNo}</button></div>
  </motion.div>;
}
