// copy for #/application. written by the lead; keep verbatim, trim only.
export const appHeader={
  eyebrow:'my application',
  title:'why im writing to blue machines',
  lines:[
    "at pink unicorn (a contract role) i was deployed as a forward deployed engineer to getvocal.ai, building voice agents for their clients. im not working on getvocal now, but thats where i learned this. then i went through everything blue machines shows publicly.",
    "here's what i think is different about you, how your products fit together, and what ive already built that's close to your work."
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
  takeaway:"getvocal sells a very well-governed agent. blue machines sells the whole path from first call to running the business on ai. that second one is a much bigger problem to solve."
};

export type Product={id:string;name:string;plain:string;fit:string;built?:boolean};
export const products={
  title:'your products, in plain words',
  hint:'tap a product to open it',
  fitLabel:'where i fit',
  builtTag:'this is what ive built',
  items:[
    {id:'agents',name:'agents',built:true,plain:'talk to customers and do the work behind the call. three kinds: conversational (voice, whatsapp, chat, email), back-office (read documents, check them, update the crm, wait for approval) and assist (score calls, help a human agent live).',fit:'this is exactly what ive built. dialogue flows, prompts, intents, fallbacks.'},
    {id:'intuition',name:'intuition',plain:'a digital twin of each customer, so you can test an offer or the next step before you try it on the real person.',fit:"new to me. i havent built anything like it yet."},
    {id:'cortex',name:'cortex',plain:'ask a question about your conversations and data in plain language, get the evidence, and turn it into an action.',fit:'ive built rag over my own documents for henry, so the "find the evidence" part is familiar.'},
    {id:'inference',name:'inference cloud',plain:'serve open and custom models, route requests between them, protect data and control the bill.',fit:'mostly new to me. ive only routed between providers and model tiers in henry.'},
    {id:'systems',name:'ai systems',plain:'rebuild business software like crm and erp around ai.',fit:"ive built product modules end to end (rapidero's logistics platform, carbonnex's esg workflows), so i know what these systems look like from the inside."},
    {id:'models',name:'custom models',plain:"models trained on the client's own data. their weights, their servers.",fit:"honest answer: i haven't trained models. ive learned when not to, and ive worked with local models."}
  ] as Product[],
  note:'"where i fit" is my own read on my experience. no claims about how these work inside.'
};

export const help={
  title:'the work, and where ive done it',
  intro:"getting a voice agent live inside a big company isnt one skill. its building the agent, wiring it into their systems, keeping it honest, testing it, handling how people really talk, and working with the client's team. here's where ive done each.",
  needLabel:'the work',
  doneLabel:'where ive done it',
  cards:[
    {need:'build the agent end to end',done:"deployed as a forward deployed engineer to getvocal.ai: studied each client's process, then built the voice agent around it (call flow, prompts, intents) and took it live."},
    {need:"wire it into the client's systems",done:"at pink unicorn, an automation for rapidero's whole operation: onboarding, contracts, consignment notes, pickup and drop, invoicing, and zone-based pricing that picks the right rate and assigns each shipment."},
    {need:'keep it from making things up',done:'kelly answers from the real catalogue with rag and does pricing in code, never in the model. henry never sends an email or message without my approval.'},
    {need:'test it and find what broke',done:'henry has automated tests that try to make it send without my approval or leak private data through its public chat, and the code stops each one.'},
    {need:'hindi, hinglish and messy speech',done:'kelly, a voice agent i built for a shop counter, handles english, hindi, hinglish and roman hindi.'},
    {need:"work with the client's team",done:'at cvent i managed 10+ enterprise client accounts, mapped where they got stuck, and turned repeated problems into product briefs. at pink unicorn, i study how each client handles calls before designing their agent.'}
  ],
  closing:"thats the short version. i'd rather go deeper on any of it over a call."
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
  bonusBadge:'bonus',
  bonusTitle:'i redesigned your homepage →',
  bonusSub:'a full concept of bluemachines.ai, with a live sample call right in the hero.',
  bonusThumbTitle:'Enterprise AI built around your business',
  gameTitle:'play the voice ai agent breakdown',
  gameSub:'an 8-step game on how a voice agent works · ~2 min',
  henryTitle:'want a conversation instead?',
  henryBody:'henry is my ai twin. ask it anything about me.'
};
