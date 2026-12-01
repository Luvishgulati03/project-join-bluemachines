import {useCallback,useEffect,useRef,useState,type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {LayoutGroup,motion,useReducedMotion} from 'framer-motion';
import {ArrowLeft,Mic,Send,Volume2,VolumeX} from 'lucide-react';
import {matchFlow,orbCopy as c,orbFlows,type OrbFlow} from '../../content/orb';
import OrbFlowView from './OrbFlowView';

const hasVoice=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof window.SpeechSynthesisUtterance==='function';

export default function Orb(){
  const reduce=useReducedMotion();
  const [started,setStarted]=useState(false);
  const [muted,setMuted]=useState(false);
  const [speaking,setSpeaking]=useState(false);
  const [caption,setCaption]=useState('');
  const [flow,setFlow]=useState<OrbFlow|null>(null);
  const [typed,setTyped]=useState('');
  const [voiceOk]=useState(hasVoice);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const mutedRef=useRef(muted);
  mutedRef.current=muted;

  const stop=useCallback(()=>{
    if(timer.current)clearTimeout(timer.current);
    try{if(hasVoice())window.speechSynthesis.cancel()}catch{/* ignore */}
    setSpeaking(false);
  },[]);
  useEffect(()=>stop,[stop]);

  const say=useCallback((text:string)=>{
    stop();
    setCaption(text);
    setSpeaking(true);
    // the orb pulses for roughly as long as the line takes, even when muted or when the browser has no voice.
    timer.current=setTimeout(()=>setSpeaking(false),Math.min(9000,Math.max(1600,text.length*62)));
    if(mutedRef.current||!hasVoice())return;
    try{
      const u=new SpeechSynthesisUtterance(text);
      u.lang='en-IN';u.rate=1;
      u.onend=()=>{if(timer.current)clearTimeout(timer.current);setSpeaking(false)};
      window.speechSynthesis.speak(u);
    }catch{/* speech failed, the caption is already on screen */}
  },[stop]);

  function talk(){setStarted(true);say(c.greeting)}
  function choose(f:OrbFlow){setFlow(f);say(f.reply)}
  function submit(e:FormEvent){
    e.preventDefault();
    const text=typed.trim();if(!text)return;
    const f=matchFlow(text);
    if(f)choose(f);else say(c.fallback);
    setTyped('');
  }
  function toggleMute(){if(!muted)stop();setMuted(!muted)}

  return <main className="orb-page">
    <Link className="back-link" to="/journey"><ArrowLeft size={16}/> {c.back}</Link>
    <LayoutGroup>
      <div className={`orb-stage ${flow?'split':'center'}`}>
        <motion.div layout="position" transition={{type:'spring',stiffness:140,damping:22}} className="orb-col">
          {!flow&&<motion.div layout="position" className="orb-head"><p className="eyebrow">{c.eyebrow}</p><h1>{c.title}</h1><p className="orb-sub">{c.sub}</p></motion.div>}
          <motion.div layout="position" className="orb-holder">
            <motion.div className={`orb-core ${speaking?'speaking':''} ${started?'awake':''}`} aria-hidden="true"
              animate={reduce?{}:speaking?{scale:[1,1.08,.97,1.05,1]}:{scale:[1,1.03,1]}} transition={{duration:speaking?.9:3,repeat:Infinity,ease:'easeInOut'}}>
              <span/><span/><span/>
            </motion.div>
          </motion.div>
          <motion.p layout="position" className="orb-state" aria-hidden="true">{started?(speaking?c.speaking:c.idle):''}</motion.p>
          {caption&&<motion.p key={caption} className="orb-caption" role="status" aria-live="polite" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>{caption}</motion.p>}
          {started&&!voiceOk&&<p className="orb-novoice">{c.noVoice}</p>}
          {!started?<motion.button className="btn primary talk-blue" onClick={talk} whileHover={{scale:1.04}} whileTap={{scale:.97}}><Mic size={18}/> {c.talk}</motion.button>
          :<motion.div className="orb-controls" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
            <button className="btn secondary small" onClick={toggleMute} aria-pressed={muted}>{muted?<VolumeX size={15}/>:<Volume2 size={15}/>} {muted?c.unmute:c.mute}</button>
            <p className="orb-label">{c.promptsLabel}</p>
            <div className="orb-prompts">{orbFlows.map(f=><motion.button key={f.id} className={`orb-option ${flow?.id===f.id?'chosen':''}`} aria-pressed={flow?.id===f.id} onClick={()=>choose(f)} whileHover={{y:-2}} whileTap={{scale:.96}}>{f.prompt}</motion.button>)}</div>
            <form className="orb-form" onSubmit={submit}>
              <label htmlFor="orb-input">{c.inputLabel}</label>
              <div><input id="orb-input" value={typed} onChange={e=>setTyped(e.target.value)} placeholder={c.inputPlaceholder} autoComplete="off"/><button className="btn secondary small" type="submit"><Send size={14}/> {c.send}</button></div>
            </form>
          </motion.div>}
        </motion.div>
        {flow&&<motion.section key={flow.id} className="orb-flow-panel" aria-label={c.flowLabel} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{duration:.3}}>
            <p className="eyebrow">{c.flowLabel} · {flow.prompt}</p>
            <OrbFlowView flow={flow}/>
          </motion.section>}
      </div>
    </LayoutGroup>
    <p className="orb-note">{c.note}</p>
    <div className="orb-next"><Link className="btn secondary" to="/redesign">{c.next}</Link><Link className="text-link" to="/application">{c.job}</Link></div>
  </main>;
}
