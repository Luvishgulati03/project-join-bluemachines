// everything inside the homepage mock. facts come only from bluemachines.ai as of 1 dec 2026
// (see the lead's fact list). scripted calls are mine and are labelled as scripted.
export const mockStrip='unofficial redesign concept by luvish gulati · not the real bluemachines.ai · not affiliated with blue machines';
export const realSite='https://bluemachines.ai/';

export const mockNav={wordmark:'blue machines',concept:'concept',links:['products','industries','trust'],sales:'talk to sales',agent:'talk to agent',conceptOnly:'concept only'};

export const mockHero={
  eyebrow:'applied ai partner',
  title:'enterprise ai built around your business',
  sub:'we bring ai into the systems, workflows and conversations that run your business.',
  pickLabel:'what industry are you in?',
  tryAgent:'try a voice agent',
  talkSales:'talk to sales'
};

export type IndustryId='lending'|'funds'|'travel'|'health';
export type ScriptLine={who:'agent'|'customer';text:string};
export type Industry={id:IndustryId;label:string;demo:string;lines:ScriptLine[];next:string[];result:{name:string;stat:string;detail:string}|null};

export const playerCopy={label:'concept demo · scripted',play:'play sample call',replay:'play again',playing:'playing…',voiceOn:'voice on',voiceOff:'voice off',nextLabel:'next step',scriptedNote:'my own script, written to show the idea. your real recorded demos would go here.'};
export const resultCopy={eyebrow:'customer result',neutral:'no healthcare result shown here.',neutralLink:'see customer stories on bluemachines.ai ↗'};

export const industries:Industry[]=[
  {id:'lending',label:'lending & banks',demo:'a missed emi',
    lines:[{who:'agent',text:'hi, this is about your loan emi that was due on the 5th. is now a good time?'},{who:'customer',text:'haan, salary late aayi thi. i can pay on friday.'},{who:'agent',text:'no problem. i\'ll note friday and send you a payment link that day.'}],
    next:['promise to pay: friday','payment link scheduled'],
    result:{name:'muthoot finance',stat:'150% more gold-loan branch visits',detail:'1.39 million gold-loan leads engaged across regional languages, live in three weeks'}},
  {id:'funds',label:'mutual funds',demo:'restart a paused sip',
    lines:[{who:'agent',text:'hi, i\'m calling about your sip that was paused last month. would you like to restart it?'},{who:'customer',text:'maybe, but i want to change the amount first.'},{who:'agent',text:'sure. i\'ll connect you to an advisor who can change it with you.'}],
    next:['restart a paused sip','advisor handoff'],
    result:{name:'aditya birla capital',stat:'rollout in 6 weeks',detail:'rollout across financial services in 6 weeks'}},
  {id:'travel',label:'travel',demo:'manage a booking',
    lines:[{who:'customer',text:'hi, i need to move my flight to the next day.'},{who:'agent',text:'sure. can you tell me your booking reference?'},{who:'agent',text:'got it. there\'s a seat on the morning flight. shall i move you?'}],
    next:['manage a booking','confirmation sent'],
    result:{name:'star air',stat:'2× faster passenger-support responses',detail:'reported early results'}},
  {id:'health',label:'healthcare',demo:'arrange a refill',
    lines:[{who:'customer',text:'hi, i need a refill of my regular prescription.'},{who:'agent',text:'i can help. can you confirm your date of birth?'},{who:'agent',text:'thanks. i\'ve requested the refill and you\'ll get a message when it\'s ready.'}],
    next:['arrange a refill','pickup message'],
    result:null}
];

export const fde={title:'first process live in weeks',steps:[
  {n:'01',title:'we build with you',body:'fdes on your stack, first process live in weeks'},
  {n:'02',title:'your team runs it',body:''},
  {n:'03',title:'we stay beside you',body:''}
]};

export const emi={
  title:'follow one missed emi through the products',
  note:'illustrative example',
  steps:[
    {product:'intuition',line:'test offers on customer twins, choose the next step for every relationship',example:'pick who to call first, and what to offer them'},
    {product:'agents',line:'talk to customers and complete work across your systems',example:'call the customer in their language and take a promise to pay'},
    {product:'ai systems',line:'rebuild business software for the ai era (crm & cvm, knowledge & erp)',example:'the promise and the new date land in the crm'},
    {product:'cortex',line:'ask a question, get the evidence, turn the answer into action',example:'ask why emis were missed this month and see the calls behind it'},
    {product:'custom models',line:'models tuned on your business data, your weights, your deployment',example:'tuned on the lender\'s own data, on their servers'},
    {product:'inference cloud',line:'serve open and custom models, route requests, protect data and control spend',example:'runs the models behind every step and keeps the cost in check'}
  ]
};

export const trust={title:'trust',groups:[
  {title:'deployment',items:['saas','dedicated vpc','byo cloud','on-prem (aws, azure, gcp, sovereign dcs)']},
  {title:'security',items:['prompt-injection defense','deterministic agent guardrails','enterprise mcp gateways','pen tests twice a year']},
  {title:'privacy',items:['zero data retention with external ai providers','real-time pii redaction','aes-256']},
  {title:'compliance',items:['iso 27001','soc 2 type ii','sebi guidelines']}
]};

export const industryRow={title:'industries',items:['lending & banks','insurance','mutual funds','diagnostics & health','commerce','recruitment','government']};
export const mockEnd={title:'two ways to start',tryAgent:'try a voice agent',talkSales:'talk to sales'};
