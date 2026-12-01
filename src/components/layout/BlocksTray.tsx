import {useEffect} from 'react';
import {motion,AnimatePresence,useAnimationControls} from 'framer-motion';
import {blocks,trayCopy} from '../../content/blocks';
import {useProgress} from '../../state/useProgress';
import BlockIcon from '../ui/BlockIcon';
import HenryFloat from './HenryFloat';

export default function BlocksTray(){
  const {blocks:earned,incoming,trayPulse}=useProgress();
  const shown=earned.filter(id=>id!==incoming);
  const controls=useAnimationControls();
  useEffect(()=>{if(trayPulse)controls.start({y:[0,-9,0],scale:[1,1.04,1],transition:{duration:.42,ease:'easeOut'}})},[trayPulse,controls]);
  return <div className="tray-wrap">
    <motion.div className="tray" id="blocks-tray" animate={controls} aria-label={`${trayCopy.label}: ${shown.length} of ${blocks.length}`} role="region">
      <span className="tray-label">{trayCopy.label}<small>{shown.length} / {blocks.length}</small></span>
      <ul className="tray-slots">
        {blocks.map(b=>{const has=shown.includes(b.id);return <li key={b.id} data-tray-slot={b.id} className={`tray-slot tone-${b.tone} ${has?'filled':''} ${b.kind==='badge'?'is-badge':''}`} title={has?`${b.label}: ${b.hint}`:trayCopy.empty}>
          <AnimatePresence initial={false}>
            {has?<motion.span key="on" className="tray-slot-inner" initial={{scale:0,rotate:-20}} animate={{scale:1,rotate:0}} transition={{type:'spring',stiffness:500,damping:18}}><BlockIcon id={b.id} size={15}/><span className="tray-slot-name">{b.label}</span></motion.span>
              :<span key="off" className="tray-slot-inner empty" aria-hidden="true">?</span>}
          </AnimatePresence>
          <span className="sr-only">{has?b.label:'empty slot'}</span>
        </li>;})}
      </ul>
    </motion.div>
    <HenryFloat parked/>
  </div>;
}
