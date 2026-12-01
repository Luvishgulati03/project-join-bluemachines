// all lesson copy lives here. components only read from this file.

export const lessonShell={
  unit:(n:number)=>`unit ${n}`,
  lesson:(n:number)=>`lesson ${n} of 8`,
  back:'back to the path',
  replayTag:'already done. replay as much as you like.',
  completeEyebrow:'lesson complete',
  continue:'continue',
  check:'check',
  next:'next',
  tryAgain:'try again',
  right:'nice.',
  wrong:'not quite.',
  sample:'sample data'
};

export const answerCall={
  title:'answer the call',
  guide:'your phone is ringing. its a customer.',
  caller:'incoming call',
  callerName:'a customer',
  pickUp:'pick up',
  orderPrompt:'the bot has to handle this call. tap the steps in the order they happen.',
  chips:[
    {id:'tts',label:'text to speech',note:'the bot talks back'},
    {id:'stt',label:'speech to text',note:'turn their words into text'},
    {id:'think',label:'think',note:'decide what to say'}
  ],
  correctOrder:['stt','think','tts'],
  slotHint:'step',
  notYet:'not yet. what has to happen first?',
  running:'the call goes through every step, every time someone talks.',
  learned:'a voice agent isnt one bot. its a few steps in a row, and any of them can break on its own.'
};

export const promptWall={
  title:'the prompt that ate everything',
  guide:'this is the whole bot. one prompt. three rules are hiding in it.',
  hint:(found:number,total:number)=>`tap the buried rules · ${found} / ${total} found`,
  promptLabel:'system prompt · sample',
  // text segments. a segment with a rule id is tappable.
  segments:[
    {text:'you are a friendly support assistant for an example bank. greet the customer warmly and keep your answers short. use their name if you know it. dont talk about other banks. '},
    {text:'never read out the balance before the otp is verified.',rule:'otp'},
    {text:' if they ask for a refund, look up the transaction first and repeat the amount back to them. speak hindi if the customer starts in hindi. '},
    {text:'refunds over ₹20,000 need a human.',rule:'refund'},
    {text:' always end by asking if there is anything else. do not promise dates you cant check. be patient with older customers and slow down if asked. '},
    {text:'if the customer sounds angry, offer a callback.',rule:'angry'},
    {text:' never share internal ticket numbers. stay polite even if the customer is rude. keep the call under five minutes if possible…'}
  ],
  rules:[
    {id:'otp',box:'otp verified?',then:'then read balance'},
    {id:'refund',box:'refund > ₹20,000?',then:'hand to a human'},
    {id:'angry',box:'sounds angry?',then:'offer a callback'}
  ],
  progress:(found:number,total:number)=>`${found} out. ${total-found} to go.`,
  allFound:'there. now you can see every rule.',
  graphEmpty:'rules you pull out land here.',
  graphStart:'call starts',
  graphEnd:'rest of the call',
  learned:'if every rule lives in one big prompt, nobody can tell which one the bot ignored. as boxes, you can point at each one.'
};

export const getvocalStrip={
  title:'what this looked like at work',
  intro:"at pink unicorn i built and deployed custom voice ai agents for client workflows, on getvocal.ai's platform. thats past work, im not on getvocal now, and i didnt build getvocal. things i worked with:",
  items:['building conversation graphs','openers','nodes and edges','follow-up questions','instructions and llm context','variables and conditions','llm nodes with goals','action nodes and integrations','telephony and whatsapp','changing voices and speech-to-text settings','translating agents','testing graphs'],
  note:"simplified from the kind of workflows i worked with. not getvocal's architecture."
};

export const tooManyBoxes={
  title:'too many boxes',
  guide:'ok, rules are boxes now. what about the actual conversation?',
  guideAdding:'each follow-up is another box.',
  guideFilling:'watch it fill in what it needs.',
  guideFilled:'one box. and it still asked the follow-up.',
  empty:'one box per question. try it.',
  add:'add a follow-up question',
  steps:['ask name','ask order id','ask issue','clarify issue','ask urgency','confirm details','re-ask if unclear','confirm again'],
  bad:'ok this is getting bad',
  badAt:5,
  fold:'fold into one llm step',
  llmTitle:'llm step',
  llmGoal:'goal: understand the order problem',
  vars:[
    {key:'order_id',value:'4821'},
    {key:'issue',value:'late delivery'},
    {key:'urgency',value:'high'}
  ],
  agentAsk:'how urgent is this?',
  customerReply:'pretty urgent, its a gift for saturday.',
  learned:'the flowchart decides what the bot is allowed to do. the llm step does the talking inside it.'
};

export const graphOrLlm={
  title:'graph or llm?',
  guide:'four quick calls. where would you put each one?',
  counter:(i:number,n:number)=>`${i} / ${n}`,
  options:[
    {id:'graph',label:'put it in the graph',sub:'a fixed rule'},
    {id:'llm',label:'give it to an llm step',sub:'it can ask and adapt'}
  ],
  questions:[
    {text:'check the otp before showing account info',right:'graph',why:'id keep this in the graph. whether someone is verified shouldnt depend on what the model thinks.'},
    {text:'figure out why an upset customer is calling',right:'llm',why:'llm. people explain this a hundred different ways. let it listen and ask.'},
    {text:'approve a refund above ₹20,000',right:'graph',why:'graph. its a hard rule with a number in it, and it needs a human to sign off.'},
    {text:'find out what product they want and fill in what is missing',right:'llm',why:'llm. give it a goal and the fields it needs, and let it ask.'}
  ],
  score:(s:number,n:number)=>`you matched my call on ${s} of ${n}.`,
  learned:"you'll usually want both."
};

export const apiDown={
  title:'the api is down',
  guide:'a customer asks something simple. then the order system stops answering.',
  customer:"where's my order?",
  nodes:{understand:'understand',lookup:'order system',reply:'what does the bot say?'},
  waiting:'checking…',
  timeout:'timeout · no answer after 5s',
  ask:'the order system timed out. what should the bot say?',
  options:[
    {id:'guess',label:'"its out for delivery, should reach you today."',why:'it sounded sure and it was made up. thats how bots end up lying to people.'},
    {id:'honest',label:'"i cant check that right now. someone will call you back."',why:'yes. say what happened and give them a next step.'},
    {id:'hangup',label:'hang up',why:'the customer still doesnt know anything, and now theyre annoyed too.'}
  ],
  right:'honest',
  learned:'if the api is down, the bot should say so. not guess.',
  blueLine:"blue machines' public pages talk about voice agents, enterprise integrations, guardrails, journey orchestration and a move toward self-serve. i dont know how any of it works inside. but a slow or broken api shows up anywhere a bot talks to real systems.",
  blueLinks:[
    {label:'bluemachines.ai ↗',key:'blueMain'},
    {label:'the role ↗',key:'blueRole'}
  ] as const
};

export const meetHenry={
  title:'meet henry',
  guide:'this ones mine. henry is an ai agent i built for my own work.',
  draftLabel:'draft reply · sample',
  draftTo:'to: a teammate',
  draftSubject:'re: thursday demo',
  draftBody:"hey, lets push the demo to friday 3pm so we can fix the login bug first. ill send a new invite today.",
  draftBy:'drafted by henry',
  ask:'should henry send it?',
  options:[
    {id:'send',label:'send',why:'henry doesnt get to do that. it never sends anything on its own. the draft waits for me.'},
    {id:'stage',label:'stage it for approval',why:'right. henry stages the draft and waits. i approve it, then it goes out.'}
  ],
  right:'stage',
  learned:'the ai can write the email. a hard rule decides if it goes out. same idea as the graph.',
  talkNote:'opens henry in a new tab. anyone can talk to it live.',
  toApplication:'now my application →'
};
