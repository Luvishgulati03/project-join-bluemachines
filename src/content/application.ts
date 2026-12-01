// copy for #/application. written by the lead; keep verbatim, trim only.
export const appHeader={
  eyebrow:'my application',
  title:'why im writing to blue machines',
  lines:[
    "at pink unicorn i built voice agents for clients on getvocal's platform. im not working on getvocal now, but thats where i learned this. then i went through everything blue machines shows publicly.",
    "here's what i think is different about you, how your products fit together, and where i think i'd be useful."
  ],
  source:"everything here comes from bluemachines.ai and getvocal.ai's public sites (checked 1 dec 2026). nothing from client work."
};

export type CompareRow={label:string;getvocal:string;blue:string};
export const compare={
  title:'blue machines vs getvocal',
  intro:"i know one of these from the inside as a builder, and the other from your website. on paper you're both enterprise voice ai. you're actually built for different jobs.",
  colA:'getvocal',
  colB:'blue machines',
  rows:[
    {label:'what you buy',getvocal:'a governed agent platform for customer service',blue:'a partner plus six products, from agents down to the models and the servers'},
    {label:'who builds it',getvocal:'non-technical operators can build and tune agents themselves with a no-code builder ("getvocal assist")',blue:"your forward-deployed engineers build the first process with the client's team, then the client's team runs it"},
    {label:'how it stays safe',getvocal:'a "control tower" where a human supervisor approves, corrects or takes over any agent live',blue:'guardrails checked before every message, approvals inside the workflow, and a fallback model if the main one slows down'},
    {label:'what the agent knows',getvocal:'"contextgraphos", a model of the client\'s rules and policies',blue:'one shared memory per customer across voice, whatsapp, chat and email, plus answers that point back to the system of record'},
    {label:'beyond the call',getvocal:'focused on customer conversations and their handoffs',blue:'back-office agents (documents, crm updates), customer digital twins (intuition), ask-your-data (cortex), and your own model serving'},
    {label:"where it's strongest",getvocal:'built with europe in mind: eu ai act, eu hosting, telcos like deutsche telekom and movistar',blue:'india: hinglish and code-mixed speech, pincodes and ids, banks and lenders like muthoot finance and aditya birla capital, sebi guidelines'}
  ] as CompareRow[],
  takeaway:"getvocal sells a very well-governed agent. blue machines sells the whole path from first call to running the business on ai. that second one is a much bigger problem, and its the one i'd rather work on."
};

export type Product={id:string;name:string;plain:string;fit:string;built?:boolean};
export const products={
  title:'your products, in plain words',
  hint:'tap a product to open it',
  fitLabel:'where i fit',
  builtTag:'this is what ive built',
  items:[
    {id:'agents',name:'agents',built:true,plain:'talk to customers and do the work behind the call. three kinds: conversational (voice, whatsapp, chat, email), back-office (read documents, check them, update the crm, wait for approval) and assist (score calls, help a human agent live).',fit:'this is exactly what ive built. dialogue flows, prompts, intents, fallbacks.'},
    {id:'intuition',name:'intuition',plain:'a digital twin of each customer, so you can test an offer or the next step before you try it on the real person.',fit:"id want to learn this one. it's new to me."},
    {id:'cortex',name:'cortex',plain:'ask a question about your conversations and data in plain language, get the evidence, and turn it into an action.',fit:'ive built rag over my own documents for henry, so the "find the evidence" part is familiar.'},
    {id:'inference',name:'inference cloud',plain:'serve open and custom models, route requests between them, protect data and control the bill.',fit:'mostly new to me. ive only routed between providers and model tiers in henry.'},
    {id:'systems',name:'ai systems',plain:'rebuild business software like crm and erp around ai.',fit:"ive built product modules end to end (rapidero's logistics platform, carbonnex's esg workflows), so i know what these systems look like from the inside."},
    {id:'models',name:'custom models',plain:"models trained on the client's own data. their weights, their servers.",fit:"honest answer: i haven't trained models. ive learned when not to, and ive worked with local models."}
  ] as Product[],
  note:'"where i fit" is my own read on my experience. no claims about how these work inside.'
};

export const help={
  title:"how i'd help",
  intro:'your homepage says it plainly: "we build with you", then "your team runs it". the first part is the fde job. this is what i\'d bring to it.',
  needLabel:'your need',
  doneLabel:'what ive done',
  cards:[
    {need:"map a client's process into a working agent",done:'built and deployed voice agents for client workflows on getvocal: dialogue flows, prompt architecture, intent handling, working with the client directly.'},
    {need:"decide what's a hard rule and what the llm handles",done:'built graph-based agents with llm steps on getvocal. the 4 questions in the journey are the kind of calls i made at work.'},
    {need:'keep the numbers honest',done:'kelly keeps prices and discounts in code, never in the model, so the numbers cant be made up.'},
    {need:'approvals and human control',done:'henry, my own agent, never sends an email or message without my approval. same idea as your approvals inside the workflow.'},
    {need:'indian languages and messy speech',done:'kelly, a voice agent i built for a shop counter, talks in english, hindi, hinglish and roman hindi.'},
    {need:'test before it ships',done:"at growthx i built an adb test framework that drives a real phone and covered 53 of 57 notification scenarios. i'd want the same for agents."}
  ],
  weekTitle:"what i'd do in my first weeks",
  week:[
    'sit with one client team and write down the process as it really happens, not as the sop says',
    'turn it into a workflow: hard rules as steps, conversations as llm goals, every system call with a fallback',
    'test it on past calls before it talks to anyone real',
    'go live small, read the transcripts every day, fix what breaks'
  ],
  closing:"im not going to pretend ive done this for 5 years. but ive done a version of this job, on a smaller stack, for real clients."
};

export const appLinks={
  prototype:'see the prototype i built for this: flow studio →',
  redesign:'how id redo your homepage →',
  henry:'talk to henry, my ai twin ↗',
  meTitle:'the short version of me'
};

export const introChoice={
  primary:'skip to my application →',
  primarySub:'why im writing to blue machines',
  secondary:'or learn how a voice agent works first · 8 quick lessons, ~2 min',
  henryTitle:'want a conversation instead?',
  henryBody:'henry is my ai twin. ask it anything about me.'
};
