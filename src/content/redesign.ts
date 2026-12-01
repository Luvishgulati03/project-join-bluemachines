// notes checked against the live bluemachines.ai homepage on 2026-12-01 (lead).
export type RedesignSection={title:string;now:string;idea:string;why:string};
export type Redesign={intro:string;sections:RedesignSection[];disclaimer:string};

export const redesignCopy={
  eyebrow:'bonus · a redesign idea',
  title:'how id redo your homepage',
  nowLabel:'now',
  ideaLabel:'idea',
  whyLabel:'why',
  back:'back to my application',
  job:'my application →',
  fullSize:'view full size ↗',
  frameAddress:'bluemachines.ai · concept',
  showOnMock:'show it on the mock ↑',
  notesTitle:'the six changes',
  backToNotes:'← back to the notes'
};

export const redesign:Redesign={
  intro:'i went through bluemachines.ai and rebuilt the homepage the way id try it. the mock below is my version. the notes under it explain each change. one outsider\'s opinion from the public site on 1 dec 2026. you know your numbers, i dont.',
  sections:[
    {title:'let people hear it first',now:'the hero is a photo of a building and "experience blue machines". you already have recorded voice demos on the agents page, but on the homepage "try a voice agent" only shows up at the very bottom.',idea:'put one of those demos in the hero. pick an industry, press play, hear the agent, and watch the transcript and the next step appear under it.',why:'a voice company is easiest to believe when you hear it. most people decide on the first screen.'},
    {title:'lead with one result',now:'the muthoot finance result (150% more gold-loan branch visits) is in the thin banner at the top and again halfway down.',idea:'put one result card next to the hero call, and change it with the industry the visitor picked.',why:'a real number from a real customer does more than a headline.'},
    {title:'one example instead of six equal cards',now:'agents, intuition, cortex, inference cloud, ai systems and custom models get six cards that look the same.',idea:'follow one example (a missed emi) through the products, the way your platform page does, as a short scroll on the homepage.',why:'six product names at once is a lot for someone who came with one problem.'},
    {title:'show the fde model earlier',now:'"we build with you, your team runs it, we stay beside you" sits near the end.',idea:'move it up as a 3 step timeline right after the hero, with "first process live in weeks".',why:"it answers \"how hard is this to roll out?\" early, and it's what makes you different from a self-serve tool."},
    {title:'ask for the industry once',now:'industries come last.',idea:'ask "what industry are you in?" in the hero, then reorder the page around it: sample call, result, use cases.',why:'a bank and a hospital care about very different calls.'},
    {title:'make "try a voice agent" a real button',now:'at the end, "try a voice agent" is an outline button next to a solid white "talk to sales" button.',idea:'give them the same weight, everywhere they appear.',why:'some people want to try it before they talk to anyone.'}
  ],
  disclaimer:'unofficial redesign concept by a job applicant, based only on the public site as of 1 dec 2026. not the real bluemachines.ai and not affiliated with blue machines.'
};
