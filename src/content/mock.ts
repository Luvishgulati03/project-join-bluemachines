// everything inside the homepage mock. facts come only from the live bluemachines.ai homepage
// (re-read 1 dec 2026). the mock speaks in their brand voice (sentence case), not mine.
// the sample calls are my own scripts and are labelled as scripted.
export const mockStrip='Unofficial redesign concept by Luvish Gulati · not the real bluemachines.ai · not affiliated with Blue Machines';
export const realSite='https://bluemachines.ai/';

export const mockNav={wordmark:'Blue Machines',concept:'concept',links:['Products','Industries','How we work','Trust'],sales:'Talk to sales',agent:'Try a voice agent',conceptOnly:'concept only'};

export const mockHero={
  eyebrow:'Applied AI partner',
  title:'Enterprise AI built around your business',
  sub:'Blue Machines brings AI into the systems, workflows, and conversations that run your business.',
  pickLabel:'What industry are you in?',
  tryAgent:'Try a voice agent',
  talkSales:'Talk to sales'
};

export type IndustryId='lending'|'funds'|'travel'|'health';
export type ScriptLine={who:'agent'|'customer';text:string};
export type Result={name:string;value:number;suffix:string;label:string;detail:string};
export type Industry={id:IndustryId;label:string;demo:string;lines:ScriptLine[];next:string[];result:Result|null};

export const playerCopy={label:'Concept demo · scripted',live:'On call',ended:'Call ended',play:'Play sample call',replay:'Play again',playing:'Playing…',voiceOn:'Voice on',voiceOff:'Voice off',nextLabel:'Next step',scriptedNote:'My own script, written to show the idea. Your real recorded demos would go here.',agent:'Agent',customer:'Customer'};
export const resultCopy={eyebrow:'Customer result',neutral:'No healthcare result is shown on the public site yet.',neutralLink:'See customer stories on bluemachines.ai ↗'};

export const industries:Industry[]=[
  {id:'lending',label:'Lending & banks',demo:'A missed EMI',
    lines:[{who:'agent',text:'Hi, this is about your loan EMI that was due on the 5th. Is now a good time?'},{who:'customer',text:'Haan, salary late aayi thi. I can pay on Friday.'},{who:'agent',text:"No problem. I'll note Friday and send you a payment link that day."}],
    next:['Promise to pay: Friday','Payment link scheduled','CRM updated'],
    result:{name:'Muthoot Finance',value:150,suffix:'%',label:'More gold-loan branch visits',detail:'1.39 million gold-loan leads engaged across regional languages. Live in three weeks.'}},
  {id:'funds',label:'Mutual funds',demo:'Restart a paused SIP',
    lines:[{who:'agent',text:"Hi, I'm calling about your SIP that was paused last month. Would you like to restart it?"},{who:'customer',text:'Maybe, but I want to change the amount first.'},{who:'agent',text:"Sure. I'll connect you to an advisor who can change it with you."}],
    next:['Restart a paused SIP','Advisor handoff','Notes passed on'],
    result:{name:'Aditya Birla Capital',value:6,suffix:' weeks',label:'Rollout across financial services',detail:'Mutual funds, health insurance and housing finance.'}},
  {id:'travel',label:'Travel',demo:'Move a booking',
    lines:[{who:'customer',text:'Hi, I need to move my flight to the next day.'},{who:'agent',text:'Sure. Can you tell me your booking reference?'},{who:'agent',text:"Got it. There's a seat on the morning flight. Shall I move you?"}],
    next:['Booking moved','Confirmation sent'],
    result:{name:'Star Air',value:2,suffix:'×',label:'Faster passenger-support responses',detail:'Reported early results from round-the-clock Voice AI support.'}},
  {id:'health',label:'Healthcare',demo:'Arrange a refill',
    lines:[{who:'customer',text:'Hi, I need a refill of my regular prescription.'},{who:'agent',text:'I can help. Can you confirm your date of birth?'},{who:'agent',text:"Thanks. I've requested the refill. You'll get a message when it's ready."}],
    next:['Refill requested','Pickup message queued'],
    result:null}
];

// customer names as shown (as logos) on the live homepage.
export const customers={title:"Trusted by teams across India's enterprises",names:['Aditya Birla Capital','Muthoot Finance','Bajaj Life Insurance','Spinny','IndiaMART','Chola','Udaan','Axio','EazyDiner','Redcliffe Labs','Startek','RentoMojo','Star Air','Traya','BigHaat','Capri Global Capital','Apna','GCAS']};

export const fde={
  eyebrow:'How we work',
  title:'A partner from first deployment to everyday operations.',
  sub:'You go live fast with our forward-deployed engineers on your stack, and your team owns what you build.',
  steps:[
    {n:'01',tag:'First',title:'We build with you.',body:'Our forward-deployed engineers sit with your team, on your stack, integrate your systems and take the first process live in weeks.',chip:'First process live'},
    {n:'02',tag:'Then',title:'Your team runs it.',body:'Your engineers own the studio, workflows and model infrastructure, and build the next processes themselves.',chip:'Process 2 · 3 · 4'},
    {n:'03',tag:'Always',title:'We stay beside you.',body:'We keep working alongside your team as new models and capabilities ship, and your agents keep learning on the job.',chip:'Agents learning on the job'}
  ]
};

export const emi={
  eyebrow:'One example, six products',
  title:'Follow one missed EMI through the platform.',
  note:'Illustrative example',
  steps:[
    {product:'Intuition',tag:'Customer digital twin',example:'Pick who to call first, and what to offer them.'},
    {product:'Agents',tag:'CX · back-office · assist',example:'Call the customer in their language and take a promise to pay.'},
    {product:'AI Systems',tag:'AI-native core software',example:'The promise and the new date land in the CRM.'},
    {product:'Cortex',tag:'Conversational intelligence',example:'Ask why EMIs were missed this month, and see the calls behind it.'},
    {product:'Custom Models',tag:'Sovereign domain models',example:"Tuned on the lender's own data, on their servers."},
    {product:'Inference Cloud',tag:'Model serving & control',example:'Runs the models behind every step and keeps spend in check.'}
  ]
};

export const results={title:'Results that move the business.',all:[
  {name:'Muthoot Finance',value:150,suffix:'%',label:'More gold-loan branch visits'},
  {name:'Aditya Birla Capital',value:6,suffix:' weeks',label:'Rollout across financial services'},
  {name:'Star Air',value:2,suffix:'×',label:'Faster passenger-support responses'},
  {name:'GCAS · Gujarat',value:400,suffix:'K+',label:'Unique students supported'}
]};

export const trust={eyebrow:'Trust',title:'Built for the enterprise.',groups:[
  {tag:'Deployment',title:'Flexible deployment',body:'Multi-tenant SaaS, dedicated VPC, or your own cloud and on-premise across AWS, Azure, GCP and sovereign data centers.'},
  {tag:'Security',title:'Built-in security',body:'Prompt-injection defense, deterministic agent guardrails, enterprise MCP gateways and third-party pen tests twice a year.'},
  {tag:'Privacy',title:'Data protection',body:'Zero data retention with external AI providers, real-time PII redaction, and AES-256 at rest and in transit.'},
  {tag:'Compliance',title:'Compliance & standards',body:'Every request logged, every consent recorded, every memory governed by role-based access.'}
],badges:['ISO 27001','SOC 2 Type II','SEBI guidelines']};

export const industryRow={eyebrow:'Industries',title:'Applied AI, built deep into your industry.',items:['Lending & banks','Insurance','Mutual funds','Diagnostics & health','Commerce','Recruitment','Government'],
  lending:{title:'Lending & Banking',sub:'From the first enquiry to the last instalment',uses:['EMI reminders','Early collections','Loan enquiries','Application completion']}};

export const mockEnd={title:"Bring us one process. We'll run it.",sub:"Choose the first process. We'll build it with your team, then help you run it.",tryAgent:'Try a voice agent',talkSales:'Talk to sales'};
