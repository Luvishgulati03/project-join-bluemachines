import {useEffect,useMemo,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence,motion} from 'framer-motion';
import {ReactFlow,Background,Controls,Handle,MarkerType,Position,type Node,type Edge,type NodeProps} from '@xyflow/react';
import {ArrowLeft,ArrowRight,Check,Play,RotateCcw,TriangleAlert,X} from 'lucide-react';
import LessonComplete from '../../components/lesson/LessonComplete';
import BlockIcon from '../../components/ui/BlockIcon';
import {broken,definitions,flowCopy as c,happy,pairs,positions,type FlowData,type Step} from '../../content/flow';
import {useProgress} from '../../state/useProgress';
import PulseEdge,{type PulseData} from './PulseEdge';

type CardData=FlowData&{failing:boolean;earned:boolean};
const catClass=(cat:string)=>`cat-${cat.replace(' ','-')}`;

function FlowCard({data,selected}:NodeProps<Node<CardData>>){
  return <div className={`flow-card ${selected?'selected':''} ${catClass(data.category)} ${data.failing?'failing':''}`}>
    <Handle type="target" position={Position.Left}/>
    <span>{data.category}{data.failing&&c.timeoutTag}</span><strong>{data.title}</strong>
    {data.earned&&data.block&&<em className="flow-card-earned" title={c.collectedTag}><BlockIcon id={data.block} size={11}/></em>}
    <Handle type="source" position={Position.Right}/>
  </div>;
}
const nodeTypes={card:FlowCard};
const edgeTypes={pulse:PulseEdge};

export default function FlowStudio(){
  const {blocks,complete,completed}=useProgress();
  const [selected,setSelected]=useState('collect');
  const [active,setActive]=useState('');
  const [mode,setMode]=useState<'idle'|'running'|'done'>('idle');
  const [failureMode,setFailureMode]=useState(false);
  const [ranHappy,setRanHappy]=useState(false);
  const [lessonDone,setLessonDone]=useState(false);
  const [trace,setTrace]=useState<Step[]>([]);
  const [mobileInspector,setMobileInspector]=useState(false);
  const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
  const scenario=failureMode?broken:happy;
  const failing=trace.some(s=>s.fail);
  const latest=trace.at(-1);

  const nodes=useMemo<Node<CardData>[]>(()=>Object.entries(definitions).map(([id,data])=>({id,type:'card',position:positions[id],data:{...data,failing:failing&&(id==='fetch'),earned:!!data.block&&blocks.includes(data.block)},className:`${active===id?'is-active':''} ${failing&&active===id&&(id==='fetch'||id==='failure')?'is-failing':''}`})),[active,failing,blocks]);
  const edges=useMemo<Edge<PulseData>[]>(()=>pairs.map(([source,target,label])=>{
    const on=active===target;
    const failEdge=on&&target==='failure';
    const color=failEdge?'var(--edge-fail)':on?'var(--edge-active)':'var(--edge)';
    return{id:`${source}-${target}`,source,target,type:'pulse',data:{active:on,fail:failEdge,label},markerEnd:{type:MarkerType.ArrowClosed,color}};
  }),[active]);

  useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
  function reset(){timers.current.forEach(clearTimeout);timers.current=[];setMode('idle');setActive('');setTrace([])}
  function run(){
    reset();setMode('running');
    const runFail=failureMode;
    scenario.forEach((step,i)=>{timers.current.push(setTimeout(()=>{
      setActive(step.id);setSelected(step.id);setTrace(old=>[...old,step]);
      if(i===scenario.length-1){
        setMode('done');
        if(runFail){setLessonDone(true);complete('studio')}else setRanHappy(true);
      }
    },350+i*780))});
  }
  const variables=Object.assign({},...trace.map(step=>step.variables||{})) as Record<string,string>;
  const entries=Object.entries(definitions);
  const collected=entries.filter(([,d])=>d.block&&blocks.includes(d.block));
  const rest=entries.filter(([,d])=>!(d.block&&blocks.includes(d.block)));
  const libItem=([id,data]:[string,FlowData],earned:boolean)=><motion.button key={id} layout className={`library-block ${selected===id?'chosen':''} ${earned?'earned':''}`} onClick={()=>{setSelected(id);setMobileInspector(true)}}>
    <span className={`block-dot ${catClass(data.category)}`}/>
    <span>{data.title}<small>{data.category}</small></span>
    {earned&&<span className="earned-tag">{c.collectedTag}</span>}
  </motion.button>;
  const def=definitions[selected];

  return <main className="studio-page">
    <div className="studio-intro">
      <Link className="back-link" to="/journey"><ArrowLeft size={16}/> {c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <div className="studio-heading"><div><h1>{c.title}<span>.</span></h1><p>{c.sub}</p></div><span className="prototype-label">{c.label}</span></div>
      <motion.p className="studio-challenge" initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:.2}}>{c.challenge}</motion.p>
    </div>
    <div className="studio-toolbar">
      <div className="toolbar-title"><span className="status-dot"/> {c.toolbarTitle} <small>{c.toolbarNote}</small></div>
      <div className="toolbar-actions">
        <button className={`btn secondary ${ranHappy&&!failureMode?'nudge':''} ${failureMode?'fail-on':''}`} onClick={()=>{reset();setFailureMode(v=>!v)}} aria-pressed={failureMode}><TriangleAlert size={15}/> {failureMode?c.failOn:c.failOff}</button>
        <button className="btn secondary" onClick={reset}><RotateCcw size={15}/> {c.reset}</button>
        <button className="btn primary" onClick={run}><Play size={15}/> {mode==='running'?c.restart:c.run}</button>
      </div>
    </div>
    <AnimatePresence>{ranHappy&&!failureMode&&mode!=='running'&&<motion.p className="studio-steptwo" role="status" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}>{c.stepTwo}</motion.p>}</AnimatePresence>
    <div className="studio-grid">
      <aside className="studio-library">
        <h2>{c.libraryTitle}</h2><p>{c.libraryHint}</p>
        {collected.length>0&&<><h3 className="lib-sub">{c.libraryCollected}</h3>{collected.map(e=>libItem(e,true))}<h3 className="lib-sub">{c.libraryRest}</h3></>}
        {rest.map(e=>libItem(e,false))}
      </aside>
      <div className="flow-canvas" aria-label={c.canvasLabel}>
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} onNodeClick={(_,node)=>{setSelected(node.id);setMobileInspector(true)}} fitView fitViewOptions={{padding:.08,minZoom:.44,maxZoom:1.2}} minZoom={.35} maxZoom={1.5} proOptions={{hideAttribution:true}} nodesDraggable={false} nodesConnectable={false} elementsSelectable>
          <Background gap={22} color="var(--grid-dot)" size={1}/><Controls showInteractive={false}/>
        </ReactFlow>
        <div className="canvas-note">{c.canvasNote}</div>
      </div>
      {mobileInspector&&<button className="sheet-backdrop" aria-label={c.closeInspector} onClick={()=>setMobileInspector(false)}/>}
      <aside className={`studio-inspector ${mobileInspector?'open':''}`} aria-label={c.inspector}>
        <button className="inspector-close" onClick={()=>setMobileInspector(false)} aria-label={c.closeInspector}><X size={18}/></button>
        <p className="eyebrow">{c.inspector} / {selected}</p>
        <motion.div key={selected} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.18}}>
          <h2>{def.title}</h2><span className="inspector-kind">{def.category}</span>
          {def.block&&blocks.includes(def.block)&&<span className="inspector-earned"><BlockIcon id={def.block} size={12}/> {c.collectedTag}</span>}
          <p>{def.detail}</p>
          <div className="inspector-boundary"><strong>{c.inspectorWhy}</strong><span>{def.why}</span></div>
        </motion.div>
        <p className="inspector-small">{c.inspectorSmall}</p>
      </aside>
    </div>
    <section className="simulation">
      <div className="sim-heading"><div><p className="eyebrow">{c.simEyebrow}</p><h2>{c.simTitle}</h2></div><span>{mode==='idle'?c.ready:mode==='running'?c.running:latest?.outcome||c.complete}</span></div>
      <div className="sim-columns">
        <div className="sim-panel"><h3>{c.traceTitle}</h3>{trace.length===0?<div className="empty-state">{c.traceEmpty}</div>:<ol className="trace-list">{trace.map((step,i)=><motion.li key={`${step.id}-${i}`} className={`trace-${step.speaker} ${step.fail?'trace-fail':''}`} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}}><span className="trace-number">{String(i+1).padStart(2,'0')}</span><div><small>{step.id} / {step.speaker}{step.fail&&c.failedTag}</small><p>{step.line}</p></div>{i===trace.length-1&&<Check size={15}/>}</motion.li>)}</ol>}</div>
        <div className="sim-panel"><h3>{c.stateTitle}</h3>{Object.keys(variables).length===0?<div className="empty-state">{c.stateEmpty}</div>:<dl className="state-list">{Object.entries(variables).map(([key,value])=><motion.div key={key} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}}><dt>{key.replace('_',' ')}</dt><dd>{value}</dd></motion.div>)}</dl>}<div className={`outcome-box ${failureMode?'warning':''}`}><strong>{c.outcome}</strong><span>{latest?.outcome||c.outcomeWaiting}</span></div><p className="sim-disclaimer">{c.disclaimer}</p></div>
      </div>
      {lessonDone&&<LessonComplete learned={c.learned} continueTo="/job" continueLabel={c.job} secondary={<><Link className="text-link" to="/orb">{c.orb}</Link><Link className="text-link" to="/redesign">{c.redesign}</Link></>}/>}
      {!lessonDone&&<div className="studio-next">
        <Link className={completed.includes('studio')?'btn primary':'btn secondary'} to="/job">{c.job} <ArrowRight size={16}/></Link>
        <Link className="text-link" to="/orb">{c.orb}</Link>
        <Link className="text-link" to="/redesign">{c.redesign}</Link>
      </div>}
    </section>
  </main>;
}
