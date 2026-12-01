export type OrbNodeKind='start'|'step'|'llm'|'rule'|'tool'|'error'|'fallback'|'end'|'muted';
export type OrbNode={id:string;label:string;kind:OrbNodeKind;col:number;row:number};
export type OrbFlow={id:string;prompt:string;keywords:string[];reply:string;nodes:OrbNode[];edges:[string,string,string?][]};

export const orbCopy={
  eyebrow:'bonus · side chest',
  title:'one more small idea.',
  sub:'what if the website itself was the agent?',
  talk:'talk to blue',
  greeting:'welcome to blue machines. what are you trying to automate?',
  noVoice:"your browser cant speak here, so heres the text instead.",
  mute:'mute',
  unmute:'unmute',
  promptsLabel:'try one',
  inputLabel:'or type what you want to automate',
  inputPlaceholder:'e.g. we chase overdue emis',
  send:'ask',
  fallback:'i only know four scripted flows here. try collections, customer support, loan qualification, or ask what happens if your crm goes down.',
  speaking:'speaking',
  idle:'listening (pretend)',
  flowLabel:'the workflow it would build',
  note:'scripted and illustrative. no microphone, no ai, no server. the voice is your browsers built-in speech, if it has one. not a blue machines feature.',
  back:'back to the path',
  next:'a redesign idea →',
  job:'my application →'
};

// col: 0..2, row: 0..n. the svg lays these out top to bottom.
export const orbFlows:OrbFlow[]=[
  {id:'collections',prompt:'collections',keywords:['collect','debt','emi','overdue','due','payment','repay','recover'],
    reply:'for collections id check who im talking to, tell them whats due, then find out if they can pay. they pay now, promise a date, or ask for a callback.',
    nodes:[
      {id:'call',label:'outbound call',kind:'start',col:1,row:0},
      {id:'id',label:'identity check',kind:'rule',col:1,row:1},
      {id:'amt',label:'outstanding amount',kind:'tool',col:1,row:2},
      {id:'intent',label:'payment intent',kind:'llm',col:1,row:3},
      {id:'pay',label:'payment',kind:'end',col:0,row:4},
      {id:'ptp',label:'promise to pay',kind:'end',col:1,row:4},
      {id:'cb',label:'callback',kind:'end',col:2,row:4}
    ],
    edges:[['call','id'],['id','amt'],['amt','intent'],['intent','pay','pay now'],['intent','ptp','later'],['intent','cb','not now']]},
  {id:'support',prompt:'customer support',keywords:['support','order','refund','complain','delivery','help','ticket','service'],
    reply:'for support id find the customer, let an llm step figure out the problem, then look it up. if i can fix it, i fix it. if not, a person gets it with the details filled in.',
    nodes:[
      {id:'call',label:'incoming call',kind:'start',col:1,row:0},
      {id:'who',label:'find customer',kind:'tool',col:1,row:1},
      {id:'issue',label:'understand issue',kind:'llm',col:1,row:2},
      {id:'look',label:'look up order',kind:'tool',col:1,row:3},
      {id:'fix',label:'resolve on call',kind:'end',col:0,row:4},
      {id:'human',label:'human handoff',kind:'fallback',col:2,row:4}
    ],
    edges:[['call','who'],['who','issue'],['issue','look'],['look','fix','can fix'],['look','human','cant']]},
  {id:'loan',prompt:'loan qualification',keywords:['loan','credit','eligib','qualif','lend','mortgage','kyc','apply'],
    reply:'for loans id get consent first, then collect income and job details, then run the eligibility rules. the rules decide. the llm just asks the questions.',
    nodes:[
      {id:'call',label:'incoming lead',kind:'start',col:1,row:0},
      {id:'consent',label:'consent',kind:'rule',col:1,row:1},
      {id:'collect',label:'income + job details',kind:'llm',col:1,row:2},
      {id:'rules',label:'eligibility rules',kind:'rule',col:1,row:3},
      {id:'yes',label:'book a visit',kind:'end',col:0,row:4},
      {id:'no',label:'explain + options',kind:'end',col:2,row:4}
    ],
    edges:[['call','consent'],['consent','collect'],['collect','rules'],['rules','yes','qualifies'],['rules','no','doesnt']]},
  {id:'crm',prompt:'what if my crm goes down?',keywords:['crm','down','outage','fail','error','api','break','timeout','offline'],
    reply:'then the bot shouldnt guess. it retries once, keeps what the customer already said, and books a human callback with that context.',
    nodes:[
      {id:'call',label:'incoming call',kind:'start',col:1,row:0},
      {id:'crm',label:'crm lookup',kind:'tool',col:1,row:1},
      {id:'ok',label:'normal flow',kind:'muted',col:0,row:2},
      {id:'err',label:'error',kind:'error',col:2,row:2},
      {id:'retry',label:'retry once',kind:'step',col:2,row:3},
      {id:'ctx',label:'fallback context',kind:'fallback',col:2,row:4},
      {id:'human',label:'human callback',kind:'end',col:2,row:5}
    ],
    edges:[['call','crm'],['crm','ok','works'],['crm','err','times out'],['err','retry'],['retry','ctx','still down'],['ctx','human']]}
];

export function matchFlow(text:string){
  const t=text.toLowerCase();
  return orbFlows.find(f=>f.keywords.some(k=>t.includes(k)));
}
