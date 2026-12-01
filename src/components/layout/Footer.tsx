import {site} from '../../content/site';
import {useProgress} from '../../state/useProgress';

export default function Footer(){
  const {reset,completed}=useProgress();
  return <footer className="site-foot">
    <span>{site.footer}</span>
    {completed.length>0&&<button className="foot-reset" onClick={reset}>{site.resetProgress}</button>}
  </footer>;
}
