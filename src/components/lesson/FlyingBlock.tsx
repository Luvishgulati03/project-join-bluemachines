import {useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import {motion} from 'framer-motion';
import type {BlockId} from '../../content/blocks';
import BlockChip from '../ui/BlockChip';

type Rect={x:number;y:number};

// flies a copy of the earned chip from `from` into its slot in the tray, then calls onDone.
export default function FlyingBlock({id,from,onDone}:{id:BlockId;from:HTMLElement|null;onDone:()=>void}){
  const [path,setPath]=useState<{a:Rect;b:Rect}|null>(null);
  useEffect(()=>{
    // wait for the card to slide in and the page to finish scrolling before measuring.
    const t=setTimeout(()=>{
      const target=document.querySelector<HTMLElement>(`[data-tray-slot="${id}"]`);
      if(!from||!target||target.offsetParent===null){onDone();return}
      const fa=from.getBoundingClientRect(),tb=target.getBoundingClientRect();
      setPath({a:{x:fa.left+fa.width/2,y:fa.top+fa.height/2},b:{x:tb.left+tb.width/2,y:tb.top+tb.height/2}});
    },650);
    return()=>clearTimeout(t);
  },[id,from,onDone]);
  if(!path)return null;
  const mid={x:(path.a.x+path.b.x)/2,y:Math.min(path.a.y,path.b.y)-90};
  return createPortal(<motion.div className="flying-block" aria-hidden="true"
    initial={{left:path.a.x,top:path.a.y,scale:1.1,opacity:1}}
    animate={{left:[path.a.x,mid.x,path.b.x],top:[path.a.y,mid.y,path.b.y],scale:[1.1,1.25,.7],opacity:[1,1,.9]}}
    transition={{duration:.8,ease:'easeInOut'}}
    onAnimationComplete={onDone}><BlockChip id={id}/></motion.div>,document.body);
}
