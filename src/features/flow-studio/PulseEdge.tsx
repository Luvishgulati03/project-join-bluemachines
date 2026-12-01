import {BaseEdge,EdgeLabelRenderer,getBezierPath,type Edge,type EdgeProps} from '@xyflow/react';
import {useReducedMotion} from 'framer-motion';

export type PulseData={active:boolean;fail:boolean;label?:string};

// a bezier edge with a dot that travels along it while the edge is the active one.
export default function PulseEdge({id,sourceX,sourceY,targetX,targetY,sourcePosition,targetPosition,markerEnd,data}:EdgeProps<Edge<PulseData>>){
  const reduce=useReducedMotion();
  const [path,lx,ly]=getBezierPath({sourceX,sourceY,targetX,targetY,sourcePosition,targetPosition});
  const active=!!data?.active,fail=!!data?.fail;
  const stroke=fail?'var(--edge-fail)':active?'var(--edge-active)':'var(--edge)';
  return <>
    <BaseEdge id={id} path={path} markerEnd={markerEnd} style={{stroke,strokeWidth:active?2.6:1.7,transition:'stroke .25s'}}/>
    {active&&!reduce&&<circle r="5" className={fail?'edge-pulse fail':'edge-pulse'}><animateMotion dur="0.9s" repeatCount="indefinite" path={path}/></circle>}
    {data?.label&&<EdgeLabelRenderer><span className="edge-label" style={{transform:`translate(-50%,-50%) translate(${lx}px,${ly}px)`}}>{data.label}</span></EdgeLabelRenderer>}
  </>;
}
