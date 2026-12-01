import {links} from '../../content/links';
import {site} from '../../content/site';
import HenryFace from '../avatar/HenryFace';

// one component, two placements. `parked` lives inside the tray bar on small screens and is hidden on desktop.
// the floating version drifts up and down the right edge (css), pauses on hover/focus, and parks when motion is reduced.
export default function HenryFloat({parked=false}:{parked?:boolean}){
  return <a className={parked?'henry-float is-parked':'henry-float is-drifting'} href={links.henryTalk} target="_blank" rel="noreferrer" aria-label={`${site.henryButton} (opens in a new tab)`}>
    <span className="henry-float-face"><HenryFace size={26}/></span>
    <span className="henry-float-text">{site.henryButton}</span>
    {!parked&&<span className="henry-bubbles" aria-hidden="true"><i/><i/><i/><i/></span>}
  </a>;
}
