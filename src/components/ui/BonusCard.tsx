import {Link} from 'react-router-dom';
import {Sparkles} from 'lucide-react';
import {introChoice as ch} from '../../content/application';

// the highlighted link to the homepage redesign, with a small live preview of the mock.
export default function BonusCard({className=''}:{className?:string}){
  return <Link className={`choice-bonus ${className}`} to="/redesign">
    <span className="cb-text">
      <span className="cb-badge"><Sparkles size={13}/> {ch.bonusBadge}</span>
      <span className="cb-title">{ch.bonusTitle}</span>
      <span className="cb-sub">{ch.bonusSub}</span>
    </span>
    <span className="bm-thumb" aria-hidden="true">
      <span className="bm-thumb-aurora"><i/><i/></span>
      <span className="bm-thumb-nav"><i/><b/><b/></span>
      <span className="bm-thumb-h">{ch.bonusThumbTitle}</span>
      <span className="bm-thumb-call"><span className="bm-thumb-orb"/><em/><em/><em className="me"/></span>
    </span>
  </Link>;
}
