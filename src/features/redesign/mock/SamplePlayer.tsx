import {useCallback,useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Check,Play,RotateCcw,Volume2,VolumeX} from 'lucide-react';
import {playerCopy as c,type Industry} from '../../../content/mock';

const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
const canSpeak=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof window.SpeechSynthesisUtterance==='function';
const fmt=(s:number)=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

// a scripted call that plays itself: lines type in as chat bubbles, the orb and the waveform
// move while someone is "speaking", then the next-step chips tick in. voice is opt-in.
export default function SamplePlayer({industry}:{industry:Industry}){
  const reduce=useReducedMotion();
  const [state,setState]=useState<'idle'|'playing'|'done'>('idle');
  const [line,setLine]=useState(-1);
  const [chars,setChars]=useState(0);
  const [chips,setChips]=useState(0);
  const [secs,setSecs]=useState(0);
  const [voice,setVoice]=useState(false);
  const run=useRef(0);
  const voiceRef=useRef(voice);
  useEffect(()=>{voiceRef.current=voice},[voice]);

  const stop=useCallback(()=>{run.current++;try{if(canSpeak())window.speechSynthesis.cancel()}catch{/* ignore */}},[]);

  const play=useCallback(async()=>{
    stop();const id=run.current;
    setState('playing');setLine(-1);setChars(0);setChips(0);setSecs(0);
    await sleep(reduce?0:500);
    for(let i=0;i<industry.lines.length;i++){
      const l=industry.lines[i];
      if(run.current!==id)return;
      setLine(i);setChars(0);
      if(voiceRef.current&&l.who==='agent'&&canSpeak()){try{const u=new SpeechSynthesisUtterance(l.text);u.lang='en-IN';window.speechSynthesis.speak(u)}catch{/* ignore */}}
      if(reduce){setChars(l.text.length);await sleep(300)}
      else for(let ch=1;ch<=l.text.length;ch+=2){if(run.current!==id)return;setChars(ch+1);await sleep(30)}
      await sleep(reduce?50:650);
    }
    for(let k=1;k<=industry.next.length;k++){if(run.current!==id)return;setChips(k);await sleep(reduce?30:420)}
    if(run.current===id)setState('done');
  },[industry,reduce,stop]);

  // play on arrival and whenever the industry changes
  useEffect(()=>{const t=setTimeout(()=>{void play()},reduce?0:700);return()=>{clearTimeout(t);stop()}},[play,reduce,stop]);
  useEffect(()=>{if(state!=='playing')return;const t=setInterval(()=>setSecs(s=>s+1),1000);return()=>clearInterval(t)},[state]);

  const speaking=state==='playing'&&line>=0&&chars<(industry.lines[line]?.text.length??0);
  const who=line>=0?industry.lines[line].who:'agent';

  return <div className="bm-call">
    <div className="bm-call-head">
      <span className={`bm-orb ${speaking?'on':''} ${who}`} aria-hidden="true"><i/><i/><i/></span>
      <div className="bm-call-meta">
        <strong>{industry.demo}</strong>
        <span><span className={`bm-live-dot ${state==='playing'?'on':''}`}/>{state==='done'?c.ended:c.live} · {fmt(secs)}</span>
      </div>
      <button type="button" className="bm-icon-btn" onClick={()=>{if(voice&&canSpeak())window.speechSynthesis.cancel();setVoice(!voice)}} aria-pressed={voice} aria-label={voice?c.voiceOn:c.voiceOff}>{voice?<Volume2 size={14}/>:<VolumeX size={14}/>}</button>
    </div>
    <div className="bm-wave" aria-hidden="true">
      {Array.from({length:36},(_,i)=><motion.span key={i} animate={speaking&&!reduce?{scaleY:[.2,.35+((i*37)%60)/100,.25,.85-((i*13)%50)/100,.2]}:{scaleY:.12}} transition={{duration:.8+(i%6)*.07,repeat:speaking?Infinity:0,ease:'easeInOut'}}/>)}
    </div>
    <ol className="bm-transcript" aria-live="polite">
      <AnimatePresence initial={false}>
        {industry.lines.map((l,i)=>i<=line&&<motion.li key={`${industry.id}-${i}`} className={`bm-bubble ${l.who}`} initial={{opacity:0,y:10,filter:'blur(4px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.35,ease:[.2,.7,.2,1]}}>
          <small>{l.who==='agent'?c.agent:c.customer}</small>
          <span>{i===line?l.text.slice(0,chars):l.text}{i===line&&speaking&&<i className="bm-caret"/>}</span>
        </motion.li>)}
      </AnimatePresence>
    </ol>
    <div className="bm-next" aria-live="polite">
      <AnimatePresence>{industry.next.slice(0,chips).map(n=><motion.span key={n} className="bm-chip" initial={{opacity:0,y:6,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.3}}><Check size={12} strokeWidth={3}/>{n}</motion.span>)}</AnimatePresence>
    </div>
    <div className="bm-call-foot">
      <span className="bm-mono">{c.label}</span>
      <button type="button" className="bm-ghost" onClick={()=>{void play()}} disabled={state==='playing'}>{state==='playing'?c.playing:state==='done'?<><RotateCcw size={13}/> {c.replay}</>:<><Play size={13}/> {c.play}</>}</button>
    </div>
    <p className="bm-fine">{c.scriptedNote}</p>
  </div>;
}
