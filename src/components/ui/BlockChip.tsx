import {blockById,type BlockId} from '../../content/blocks';
import BlockIcon from './BlockIcon';

export default function BlockChip({id,size='md',className=''}:{id:BlockId;size?:'sm'|'md'|'lg';className?:string}){
  const b=blockById(id);
  return <span className={`block-chip chip-${size} tone-${b.tone} ${b.kind==='badge'?'is-badge':''} ${className}`}>
    <BlockIcon id={id} size={size==='lg'?20:size==='sm'?13:15}/>
    <span>{b.label}</span>
  </span>;
}
