import {motion,useReducedMotion} from 'framer-motion';
import type {OrbFlow} from '../../content/orb';

const W=380,ROW=74,NW=116,NH=38,TOP=24;
const colX=[66,190,314];
const pos=(col:number,row:number)=>({x:colX[col],y:TOP+row*ROW});

// draws the scripted workflow top to bottom: edges trace in, nodes pop in, in order.
export default function OrbFlowView({flow}:{flow:OrbFlow}){
  const reduce=useReducedMotion();
  const rows=Math.max(...flow.nodes.map(n=>n.row))+1;
  const H=TOP*2+(rows-1)*ROW+NH;
  const order=new Map(flow.nodes.map((n,i)=>[n.id,i]));
  const step=reduce?0:.32;
  return <svg className="orb-flow" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`workflow for ${flow.prompt}: ${flow.nodes.map(n=>n.label).join(', ')}`}>
    {flow.edges.map(([a,b,label])=>{
      const na=flow.nodes.find(n=>n.id===a)!,nb=flow.nodes.find(n=>n.id===b)!;
      const p=pos(na.col,na.row),q=pos(nb.col,nb.row);
      const y1=p.y+NH,y2=q.y,dy=(y2-y1)/2;
      const d=`M${p.x},${y1} C${p.x},${y1+dy} ${q.x},${y2-dy} ${q.x},${y2}`;
      const delay=(order.get(b)!-.5)*step;
      const err=nb.kind==='error'||na.kind==='error';
      return <g key={a+b}>
        <motion.path d={d} className={`of-edge ${err?'err':''} ${nb.kind==='muted'?'muted':''}`} initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}} transition={{duration:reduce?0:.35,delay}}/>
        {label&&<motion.text x={(p.x+q.x)/2+(q.x===p.x?6:0)} y={(y1+y2)/2+3} className="of-edge-label" textAnchor={q.x===p.x?'start':'middle'} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:delay+.2}}>{label}</motion.text>}
      </g>;
    })}
    {flow.nodes.map((n,i)=>{const p=pos(n.col,n.row);return <motion.g key={n.id} className={`of-node k-${n.kind}`} initial={{opacity:0,scale:.6}} animate={{opacity:1,scale:1}} transition={{delay:i*step,type:'spring',stiffness:380,damping:22}} style={{transformOrigin:`${p.x}px ${p.y+NH/2}px`}}>
      <rect x={p.x-NW/2} y={p.y} width={NW} height={NH} rx={10}/>
      <text x={p.x} y={p.y+NH/2+4} textAnchor="middle">{n.kind==='error'?'✕ ':''}{n.label}</text>
    </motion.g>;})}
  </svg>;
}
