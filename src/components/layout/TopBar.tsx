import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {site} from '../../content/site';
import {stops} from '../../content/path';
import {useProgress} from '../../state/useProgress';
import {useSkipToEnd} from '../../hooks/useSkipToEnd';

export default function TopBar(){
  const {completed}=useProgress(),skip=useSkipToEnd();
  const total=stops.length,done=stops.filter(s=>completed.includes(s.id)).length;
  return <header className="topbar">
    <Link className="brand" to="/" aria-label="back to the start"><span className="brand-mark">lg<span>.</span></span><span className="brand-sep"/><span className="brand-line">{site.brandLine}</span></Link>
    <div className="top-progress" role="progressbar" aria-label="lessons finished" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
      <div className="top-progress-track"><motion.div className="top-progress-fill" initial={false} animate={{width:`${(done/total)*100}%`}} transition={{type:'spring',stiffness:120,damping:20}}/></div>
      <span className="top-progress-label">{site.progressLabel(done,total)}</span>
    </div>
    <button className="skip-link" onClick={skip}>{site.skip}</button>
  </header>;
}
