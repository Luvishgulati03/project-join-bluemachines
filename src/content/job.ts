export const jobCopy={
  guide:'almost forgot why i made this 😭',
  eyebrow:'lesson 8 of 8 · oh right, the job',
  title:'this was supposed to be a job application.',
  lines:[
    "most of what you just clicked through is stuff i deal with when i build voice agents. i'd like to do it as part of the blue machines team.",
    'im not going to pretend ive spent 5 years doing this. i havent. but ive built and shipped voice agents for client workflows, and i build my own agents too.'
  ],
  cta:'give me a problem →',
  resume:'resume ↗',
  github:'github ↗',
  portfolio:'portfolio ↗',
  talk:'talk to henry ↗',
  redesign:'one more thing: how id redo your homepage',
  orb:'bonus: the orb'
};

export type JobCard={title:string;role:string;when:string;lines:string[];link?:{label:string;href:string}};
export const jobCards:JobCard[]=[
  {title:'pink unicorn algorithms',role:'associate project manager (contract)',when:'sep 2025 – present',lines:["deployed as a forward deployed engineer to getvocal.ai (past work, not what im on now). built and deployed voice ai agents that answer customer calls for their clients. i studied how each client handles calls today, then designed the call flow, prompts and intents around it, and kept refining them after launch",'i also work across carbonnex (esg compliance, i own the scope of every release), rapidero (automation for a logistics company\'s whole operation) and risk ai council (led its gtm and content).']},
  {title:'henry',role:'personal work automation agent',when:'built by me',lines:['reviews code changes, drafts slack replies and emails in my voice, and handles stand-up updates, task tracking and follow-ups. it talks to me over telegram, and you can talk to it by voice.'],link:{label:'henry.luvishgulati.com ↗',href:'https://henry.luvishgulati.com'}},
  {title:'kelly',role:'local voice ai + agent assistant',when:'side project',lines:["runs locally for an electrical shop's catalogue and quotation work. rag, memory and approval gates."]},
  {title:'cvent india',role:'associate product consultant intern',when:'jun – sep 2025',lines:["managed 10+ enterprise client accounts on cvent's event platform, helping them set up events and fixing what blocked them.",'turned repeated client problems into short product briefs, and proposed a voice ai agent for routine support calls to leadership.']},
  {title:'amity university',role:'b.tech computer science',when:'2021 – 2025',lines:[]}
];
