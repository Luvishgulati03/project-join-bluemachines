import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Pause,Play,Volume2,VolumeX} from 'lucide-react';
import {playerCopy as c,type Industry} from '../../../content/mock';

const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
const canSpeak=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof window.SpeechSynthesisUtterance==='function';

// scripted call: lines type out one by one with a waveform, then the next-step chips appear.
export default function SamplePlayer({industry}:{industry:Industry}){
  const reduce=useReducedMotion();
  const [state,setState]=useState<'idle'|'playing'|'done'>('idle');
  const [line,setLine]=useState(-1);
  const [chars,setChars]=useState(0);
  const [chips,setChips]=useState(0);
  const [voice,setVoice]=useState(false);
  const run=useRef(0);
  const voiceRef=useRef(voice);voiceRef.current=voice;

  const stop=()=>{run.current++;try{if(canSpeak())window.speechSynthesis.cancel()}catch{/* ignore */}};
  useEffect(()=>{stop();setState('idle');setLine(-1);setChars(0);setChips(0)},[industry.id]);
  useEffect(()=>()=>stop(),[]);

  async function play(){
    stop();const id=run.current;
    setState('playing');setLine(-1);setChars(0);setChips(0);
    for(let i=0;i<industry.lines.length;i++){
      const l=industry.lines[i];
      if(run.current!==id)return;
      setLine(i);setChars(0);
      if(voiceRef.current&&l.who==='agent'&&canSpeak()){try{const u=new SpeechSynthesisUtterance(l.text);u.lang='en-IN';window.speechSynthesis.speak(u)}catch{/* ignore */}}
      if(reduce){setChars(l.text.length);await sleep(500)}
      else for(let ch=1;ch<=l.text.length;ch++){if(run.current!==id)return;setChars(ch);await sleep(24)}
      await sleep(reduce?100:450);
    }
    for(let k=1;k<=industry.next.length;k++){if(run.current!==id)return;setChips(k);await sleep(reduce?50:380)}
    if(run.current===id)setState('done');
  }
  const typing=state==='playing'&&line>=0&&chars<(industry.lines[line]?.text.length??0);

  return <div className="bm-player">
    <div className="bm-player-top">
      <span className="bm-pill-label">{c.label}</span>
      <button className="bm-icon-btn" onClick={()=>{if(voice&&canSpeak())window.speechSynthesis.cancel();setVoice(!voice)}} aria-pressed={voice}>{voice?<Volume2 size={14}/>:<VolumeX size={14}/>} {voice?c.voiceOn:c.voiceOff}</button>
    </div>
    <p className="bm-demo">{industry.demo}</p>
    <div className="bm-wave" aria-hidden="true">
      {Array.from({length:22},(_,i)=><motion.span key={i} animate={typing&&!reduce?{scaleY:[.25,.4+((i*37)%60)/100,.3,.9-((i*13)%50)/100,.25]}:{scaleY:.18}} transition={{duration:.7+(i%5)*.08,repeat:typing?Infinity:0}}/>)}
    </div>
    <ol className="bm-transcript" aria-live="polite">
      {industry.lines.map((l,i)=>i<=line&&<motion.li key={i} className={`bm-line ${l.who}`} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}>
        <small>{l.who}</small><span>{i===line?l.text.slice(0,chars):l.text}</span>
      </motion.li>)}
    </ol>
    <div className="bm-next">
      <AnimatePresence>{industry.next.slice(0,chips).map((n,i)=><motion.span key={n} className="bm-chip" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}}>{i===0?`${c.nextLabel}: `:''}{n}</motion.span>)}</AnimatePresence>
    </div>
    <button className="bm-btn dark bm-play" onClick={play} disabled={state==='playing'}>{state==='playing'?<><Pause size={15}/> {c.playing}</>:<><Play size={15}/> {state==='done'?c.replay:c.play}</>}</button>
    <p className="bm-fine">{c.scriptedNote}</p>
  </div>;
}
