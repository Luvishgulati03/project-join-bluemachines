export type BlockId='voice'|'rule'|'llm'|'decision'|'fallback'|'approval';
export type Block={id:BlockId;label:string;kind:'block'|'badge';tone:'blue'|'amber'|'purple'|'cyan'|'red'|'green';hint:string};

export const blocks:Block[]=[
  {id:'voice',label:'voice',kind:'block',tone:'blue',hint:'hears the caller, talks back'},
  {id:'rule',label:'rule',kind:'block',tone:'amber',hint:'a hard rule you can point at'},
  {id:'llm',label:'llm step',kind:'block',tone:'purple',hint:'one goal, a few fields to fill'},
  {id:'decision',label:'decision',kind:'badge',tone:'cyan',hint:'graph or llm, you picked'},
  {id:'fallback',label:'fallback',kind:'block',tone:'red',hint:'what the bot does when things break'},
  {id:'approval',label:'approval gate',kind:'block',tone:'green',hint:'a human says yes first'}
];

export const blockById=(id:BlockId)=>blocks.find(b=>b.id===id)!;

export const trayCopy={
  label:'your blocks',
  empty:'finish a lesson to earn one',
  plusOne:'+1 block',
  plusBadge:'+1 badge'
};
