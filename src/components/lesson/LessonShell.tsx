import {useCallback,useRef,useState,type ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {ArrowLeft} from 'lucide-react';
import type {Stop} from '../../content/path';
import {lessonShell} from '../../content/lessons';
import {useProgress} from '../../state/useProgress';
import Guide,{type GuideState} from '../avatar/Guide';
import LessonComplete from './LessonComplete';

type Props={
  stop:Stop;
  title:string;
  guide:string;
  guideState?:GuideState;
  learned:string;
  extra?:ReactNode;
  secondary?:ReactNode;
  children:(finish:()=>void,finished:boolean)=>ReactNode;
};

export default function LessonShell({stop,title,guide,guideState='pointing',learned,extra,secondary,children}:Props){
  const {completed,complete}=useProgress();
  const [finished,setFinished]=useState(false);
  const [wasDone]=useState(()=>completed.includes(stop.id));
  const doneRef=useRef(false);
  const finish=useCallback(()=>{
    if(doneRef.current)return;
    doneRef.current=true;
    setFinished(true);
    complete(stop.id);
  },[complete,stop]);
  return <main className="lesson-page">
    <div className="lesson-top">
      <Link className="back-link" to="/journey"><ArrowLeft size={16}/> {lessonShell.back}</Link>
      <span className="lesson-meta">{lessonShell.unit(stop.unit)} · {lessonShell.lesson(stop.n)}</span>
    </div>
    <h1 className="lesson-title">{title}</h1>
    {wasDone&&<p className="lesson-replay">{lessonShell.replayTag}</p>}
    <div className="lesson-guide">
      <Guide state={finished?'celebrating':guideState} size={70}/>
      <motion.p key={guide} className="speech" role="status" initial={{opacity:0,y:6,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.25}}>{guide}</motion.p>
    </div>
    <div className="lesson-stage">{children(finish,finished)}</div>
    {finished&&<LessonComplete learned={learned} extra={extra} secondary={secondary}/>}
  </main>;
}
