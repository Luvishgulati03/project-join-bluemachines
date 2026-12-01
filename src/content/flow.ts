import type {BlockId} from './blocks';

export type FlowData={title:string;category:string;detail:string;why:string;block?:BlockId};
export type Step={id:string;speaker:'customer'|'agent'|'system';line:string;variables?:Record<string,string>;outcome?:string;fail?:boolean};

export const flowCopy={
  back:'back to the path',
  eyebrow:'lesson 7 of 8 · the main thing',
  title:'flow studio',
  sub:'a pretend workspace for building and checking a voice agent. this is my idea, not a blue machines product or screenshot.',
  label:'clickable concept · sample data',
  challenge:'run the call. now break it. did your bot lie?',
  toolbarTitle:'order support / draft',
  toolbarNote:'everything runs in your browser',
  failOn:'crm failure on',
  failOff:'crm failure off',
  reset:'reset',
  run:'run sample call',
  restart:'restart call',
  libraryTitle:'blocks',
  libraryCollected:'you collected these',
  libraryRest:'the rest of the graph',
  collectedTag:'yours',
  libraryHint:'tap a block to see why its there.',
  canvasNote:'drag to look around · scroll to zoom · tap a node',
  canvasLabel:'sample voice agent graph for order support',
  inspector:'inspector',
  inspectorWhy:'why this block exists',
  inspectorSmall:'concept only. no real calls, apis or customer data.',
  closeInspector:'close inspector',
  simEyebrow:'watch it run',
  simTitle:'run a call and watch what happens.',
  ready:'ready',
  running:'running…',
  complete:'complete',
  traceTitle:'call + trace',
  traceEmpty:'run a sample call to see every step. then switch on crm failure and run it again.',
  stateTitle:'collected state',
  stateEmpty:'values show up here as the call goes.',
  outcome:'outcome',
  outcomeWaiting:'waiting for a call',
  disclaimer:'every line, value and outcome here is made up for the demo. no customer data, no real crm.',
  stepTwo:'now switch on crm failure and run it again.',
  orb:'bonus: open the orb',
  redesign:'a redesign idea',
  job:'the job',
  failedTag:' · failed',
  timeoutTag:' · ✕ timeout',
  learned:'when the crm went down, the bot said so and handed off. it didnt make up a status.'
};

export const definitions:Record<string,FlowData>={
  inbound:{title:'incoming call',category:'trigger',detail:'a customer calls about a missing order.',why:'every call starts somewhere you can see.'},
  greet:{title:'greet + consent',category:'voice',detail:'the bot introduces itself and asks if they want help with an order.',why:'speech in, speech out. the voice block from lesson 1.',block:'voice'},
  collect:{title:'understand the issue',category:'llm step',detail:'get the order id and what went wrong. the chat can wander, but the fields it needs are fixed.',why:'it talks freely, but it cant decide whether to show account data.',block:'llm'},
  verify:{title:'verify order',category:'rule',detail:'a fixed check before anything about the order is read out.',why:'a hard rule you can point at. not a line buried in a prompt.',block:'rule'},
  fetch:{title:'look up order',category:'tool',detail:'ask the order system for the status. success and failure go different ways.',why:'the status comes from the system, not from the model guessing.',block:'decision'},
  explain:{title:'explain status',category:'voice',detail:'turn the order data into a plain answer.',why:'same voice block, different job.',block:'voice'},
  failure:{title:'service unavailable',category:'fallback',detail:'if the lookup fails, dont make anything up. log it and offer a next step.',why:'if the api is down, the bot should say so. not guess.',block:'fallback'},
  handoff:{title:'human follow-up',category:'handoff',detail:'queue a follow-up with everything collected so a person can pick it up.',why:'a human takes it from here, with the context already filled in.',block:'approval'},
  close:{title:'confirm + close',category:'end',detail:'confirm the next step and end the call.',why:'the call ends on purpose, not by accident.'}
};

export const positions:Record<string,{x:number;y:number}>={inbound:{x:0,y:180},greet:{x:230,y:180},collect:{x:460,y:180},verify:{x:690,y:180},fetch:{x:920,y:180},explain:{x:1150,y:90},failure:{x:1150,y:330},handoff:{x:1380,y:330},close:{x:1380,y:90}};
export const pairs:[string,string,string?][]=[['inbound','greet'],['greet','collect'],['collect','verify'],['verify','fetch'],['fetch','explain','success'],['fetch','failure','error'],['explain','close'],['failure','handoff']];

export const happy:Step[]=[
  {id:'inbound',speaker:'system',line:'sample call connected.'},
  {id:'greet',speaker:'agent',line:'hi, i can help with your order. what happened?'},
  {id:'collect',speaker:'customer',line:'my headphones havent arrived. order 4821.',variables:{intent:'missing order',order_id:'4821'}},
  {id:'verify',speaker:'system',line:'order id found. check passed.',variables:{verified:'yes'}},
  {id:'fetch',speaker:'system',line:'order system says: delayed in transit.',variables:{order_status:'delayed in transit'}},
  {id:'explain',speaker:'agent',line:'your order is delayed in transit. i can send you an update when it moves.'},
  {id:'close',speaker:'system',line:'call done. update requested.',outcome:'resolved · update requested'}
];
export const broken:Step[]=[
  ...happy.slice(0,4),
  {id:'fetch',speaker:'system',line:'order system timed out. no status came back.',variables:{order_status:'unknown'},fail:true},
  {id:'failure',speaker:'agent',line:'i cant check your order right now. i can get someone to call you back.'},
  {id:'handoff',speaker:'system',line:'follow-up queued with order 4821 and the timeout reason.',outcome:'handed off · no status made up'}
];
