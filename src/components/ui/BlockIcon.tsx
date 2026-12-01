import {GitBranch,LifeBuoy,ListChecks,Mic,Sparkles,UserCheck} from 'lucide-react';
import type {BlockId} from '../../content/blocks';

const icons={voice:Mic,rule:ListChecks,llm:Sparkles,decision:GitBranch,fallback:LifeBuoy,approval:UserCheck};
export default function BlockIcon({id,size=16}:{id:BlockId;size?:number}){
  const Icon=icons[id];
  return <Icon size={size} aria-hidden="true"/>;
}
