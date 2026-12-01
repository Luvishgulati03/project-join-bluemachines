import {useState} from 'react';
import {motion} from 'framer-motion';
import {Link} from 'react-router-dom';
import {Mail} from 'lucide-react';
import HenryFace from '../../components/avatar/HenryFace';
import LessonShell from '../../components/lesson/LessonShell';
import CheckBar,{type Verdict} from '../../components/ui/CheckBar';
import TalkToHenryButton from '../../components/ui/TalkToHenryButton';
import {henryFacts} from '../../content/henry';
import {lessonShell,meetHenry as c} from '../../content/lessons';
import {stopById} from '../../content/path';
import ChoiceList from './ChoiceList';

export default function MeetHenry(){
  return <LessonShell stop={stopById('henry')} title={c.title} guide={c.guide} guideState="pointing" learned={c.learned} extra={<div className="henry-extra"><TalkToHenryButton big/><small>{c.talkNote}</small></div>} secondary={<Link className="text-link" to="/application">{c.toApplication}</Link>}>
    {(finish)=><Stage finish={finish}/>}
  </LessonShell>;
}

function Stage({finish}:{finish:()=>void}){
  const [choice,setChoice]=useState<string|null>(null),[verdict,setVerdict]=useState<Verdict|null>(null),[won,setWon]=useState(false);
  const picked=c.options.find(o=>o.id===choice);
  return <div className="henry-stage">
    <section className="henry-card" aria-label="what henry does">
      <div className="henry-card-head"><motion.span animate={{rotate:[0,-6,6,0]}} transition={{duration:.8,delay:.4}}><HenryFace size={48} label="henry"/></motion.span><div><strong>henry</strong><small>{henryFacts[0]}</small></div></div>
      <ul className="henry-facts">{henryFacts.slice(1).map((f,i)=><motion.li key={f} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:.2+i*.06}}>{f}</motion.li>)}</ul>
      <div className="henry-card-cta"><TalkToHenryButton/><small>{c.talkNote}</small></div>
    </section>
    <section className="draft-card" aria-label="a draft henry wrote">
      <div className="draft-head"><Mail size={15}/><span>{c.draftLabel}</span></div>
      <p className="draft-meta">{c.draftTo}<br/>{c.draftSubject}</p>
      <p className="draft-body">{c.draftBody}</p>
      <p className="draft-by"><HenryFace size={16}/> {c.draftBy}</p>
      <p className="draft-ask">{c.ask}</p>
      <ChoiceList label={c.ask} options={c.options} value={choice} onChange={setChoice} disabled={!!verdict} columns={2}/>
      {!verdict&&<button className="btn primary check-btn" disabled={!choice} onClick={()=>{const ok=choice===c.right;setVerdict(ok?'right':'wrong');if(ok)setWon(true)}}>{lessonShell.check}</button>}
      <CheckBar verdict={verdict} title={verdict==='right'?lessonShell.right:lessonShell.wrong} body={picked?.why??''} actionLabel={won?lessonShell.continue:lessonShell.tryAgain}
        onAction={()=>{setVerdict(null);if(won)finish();else setChoice(null)}}/>
    </section>
  </div>;
}
