export type StopId='call'|'prompt'|'boxes'|'decide'|'api'|'henry'|'studio'|'app';
export type Stop={finish?:boolean;id:StopId;n:number;title:string;route:string;unit:number;big?:boolean};
export type SideStop={id:'orb'|'redesign';title:string;route:string;after:StopId;kind:'chest'|'idea';note:string};

export const units=[
  {n:1,title:'a call comes in'},
  {n:2,title:'when things break'},
  {n:3,title:'what i build now'},
  {n:4,title:'the main thing'},
  {n:5,title:'my application'}
];

export const stops:Stop[]=[
  {id:'call',n:1,title:'answer the call',route:'/lesson/1',unit:1},
  {id:'prompt',n:2,title:'the prompt that ate everything',route:'/lesson/2',unit:1},
  {id:'boxes',n:3,title:'too many boxes',route:'/lesson/3',unit:1},
  {id:'decide',n:4,title:'graph or llm?',route:'/lesson/4',unit:1},
  {id:'api',n:5,title:'the api is down',route:'/lesson/5',unit:2},
  {id:'henry',n:6,title:'meet henry',route:'/lesson/6',unit:3},
  {id:'studio',n:7,title:'flow studio',route:'/flow-studio',unit:4,big:true},
  {id:'app',n:8,title:'my application',route:'/application',unit:5,finish:true}
];

export const sideStops:SideStop[]=[
  {id:'orb',title:'bonus: the orb',route:'/orb',after:'studio',kind:'chest',note:'optional'},
  {id:'redesign',title:'a redesign idea',route:'/redesign',after:'studio',kind:'idea',note:'optional'}
];

// the game steps only. the application is where the path ends, not a step of it.
export const gameStops=stops.filter(s=>s.id!=='app');

export const stopByRoute=(path:string)=>stops.find(s=>s.route===path);
export const stopById=(id:StopId)=>stops.find(s=>s.id===id)!;
export const nextStop=(id:StopId)=>stops[stops.findIndex(s=>s.id===id)+1];

export const journeyCopy={
  eyebrow:'voice ai agent breakdown',
  title:'how a voice ai agent works',
  sub:'7 quick steps, played as a game. about 2 minutes. you can skip to my application anytime.',
  start:'start here →',
  continueAt:(t:string)=>`next up: ${t} →`,
  allDone:'all done. thanks for clicking through.',
  toApplication:'now my application →',
  bubbleStart:'start',
  bubbleAgain:'replay',
  jumpTitle:'jump ahead?',
  jumpBody:'you can. the earlier lessons are quick though.',
  jumpYes:'yes, jump',
  jumpNo:'stay here',
  big:'main thing',
  finishLabel:'the end',
  unitLabel:(n:number)=>`unit ${n}`,
  doneLabel:'done',
  lockedLabel:'open',
  currentLabel:'up next'
};
