import {links} from '../../content/links';
import {site} from '../../content/site';
import HenryFace from '../avatar/HenryFace';

// drifts up and down the right edge on desktop (css), pauses on hover/focus.
// parks in the bottom-right corner on small screens and when motion is reduced.
export default function HenryFloat(){
  return <a className="henry-float" href={links.henryTalk} target="_blank" rel="noreferrer" aria-label={`${site.henryButton} (opens in a new tab)`}>
    <span className="henry-float-face"><HenryFace size={26}/></span>
    <span className="henry-float-text">{site.henryButton}</span>
    <span className="henry-bubbles" aria-hidden="true"><i/><i/><i/><i/></span>
  </a>;
}
