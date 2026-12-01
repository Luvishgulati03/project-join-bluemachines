import {useState} from 'react';
import {motion} from 'framer-motion';
import LessonShell from '../../components/lesson/LessonShell';
import CheckBar,{type Verdict} from '../../components/ui/CheckBar';
import {graphOrLlm as c,lessonShell} from '../../content/lessons';
import {stopById} from '../../content/path';
import ChoiceList from './ChoiceList';

export default function GraphOrLlm(){
  const [index,setIndex]=useState(0),[choice,setChoice]=useState<string|null>(null),[verdict,setVerdict]=useState<Verdict|null>(null),[score,setScore]=useState(0);
  const n=c.questions.length,q=c.questions[Math.min(index,n-1)],done=index>=n;
  return <LessonShell stop={stopById('decide')} title={c.title} guide={done?c.score(score,n):c.guide} guideState={done?'celebrating':'thinking'} learned={c.learned} extra={<p className="lc-score">{c.score(score,n)}</p>}>
    {(finish)=>done?null:<div className="quiz-card">
      <div className="quiz-progress" aria-hidden="true">{c.questions.map((_,i)=><span key={i} className={i<index?'done':i===index?'now':''}/>)}</div>
      <p className="eyebrow">{c.counter(index+1,n)}</p>
      <motion.h2 key={index} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.25}}>{q.text}</motion.h2>
      <ChoiceList label={q.text} options={c.options} value={choice} onChange={setChoice} disabled={!!verdict} columns={2}/>
      {!verdict&&<button className="btn primary check-btn" disabled={!choice} onClick={()=>{const ok=choice===q.right;setVerdict(ok?'right':'wrong');if(ok)setScore(s=>s+1)}}>{lessonShell.check}</button>}
      <CheckBar verdict={verdict} title={verdict==='right'?lessonShell.right:lessonShell.wrong} body={q.why} actionLabel={index===n-1?lessonShell.continue:lessonShell.next}
        onAction={()=>{setVerdict(null);setChoice(null);if(index===n-1)finish();setIndex(i=>i+1)}}/>
    </div>}
  </LessonShell>;
}
