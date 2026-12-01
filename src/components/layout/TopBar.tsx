import {Link,useLocation} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Check} from 'lucide-react';
import {site} from '../../content/site';
import {gameStops as stops,stopByRoute} from '../../content/path';
import {useProgress} from '../../state/useProgress';

// the top tracker: one dot per step. done dots are green, the page you're on glows,
// and every dot is a link, so it doubles as navigation.
export default function TopBar(){
  const {completed}=useProgress();
  const {pathname}=useLocation();
  const current=stopByRoute(pathname)?.id==='app'?undefined:stopByRoute(pathname);
  const total=stops.length,done=stops.filter(s=>completed.includes(s.id)).length;
  const onApp=pathname==='/application';
  const label=current?`${current.n}. ${current.title}`:site.progressLabel(done,total);
  return <header className="topbar">
    <Link className="brand" to="/" aria-label="back to the start"><span className="brand-mark">lg<span>.</span></span><span className="brand-sep"/><span className="brand-line">{site.brandLine}</span></Link>
    <nav className="top-steps" aria-label="steps">
      <ol>
        {stops.map(s=>{
          const isDone=completed.includes(s.id),isNow=current?.id===s.id;
          return <li key={s.id}>
            <Link to={s.route} className={`top-step${isDone?' done':''}${isNow?' now':''}${s.big?' big':''}`} aria-current={isNow?'step':undefined} aria-label={`${s.n}. ${s.title}${isDone?' (done)':''}`} title={`${s.n}. ${s.title}`}>
              {isNow&&<motion.span layoutId="top-step-glow" className="top-step-glow" transition={{type:'spring',stiffness:260,damping:26}}/>}
              {isDone&&!isNow?<Check size={10} strokeWidth={3.5} aria-hidden="true"/>:<span aria-hidden="true">{s.n}</span>}
            </Link>
          </li>;
        })}
      </ol>
      <span className="top-steps-label" aria-live="polite">{label}</span>
    </nav>
    {onApp?<span aria-hidden="true"/>:<Link className="skip-link" to="/application">{site.skip}</Link>}
  </header>;
}
