import {motion} from 'framer-motion';

type Option={id:string;label:string;sub?:string};
// a group of pick-one buttons. selection is shown with a ring and a dot, not colour alone.
export default function ChoiceList({options,value,onChange,disabled,columns=1,label}:{options:Option[];value:string|null;onChange:(id:string)=>void;disabled?:boolean;columns?:1|2|3;label:string}){
  return <div className={`choice-list cols-${columns}`} role="radiogroup" aria-label={label}>
    {options.map(o=><motion.button key={o.id} role="radio" aria-checked={value===o.id} className={`choice ${value===o.id?'chosen':''}`} disabled={disabled} onClick={()=>onChange(o.id)} whileHover={disabled?undefined:{y:-3}} whileTap={disabled?undefined:{scale:.97}}>
      <span className="choice-dot" aria-hidden="true"/>
      <span className="choice-text"><strong>{o.label}</strong>{o.sub&&<small>{o.sub}</small>}</span>
    </motion.button>)}
  </div>;
}
