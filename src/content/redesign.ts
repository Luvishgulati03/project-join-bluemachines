// suggestions checked against the live bluemachines.ai homepage on 2026-12-01.
export type RedesignSection={title:string;now:string;idea:string;why:string};
export type Redesign={intro:string;sections:RedesignSection[];disclaimer:string};

export const redesignCopy={
  eyebrow:'bonus · a redesign idea',
  title:'how id redo your homepage',
  nowLabel:'now',
  ideaLabel:'idea',
  whyLabel:'why',
  placeholderTag:'placeholder',
  back:'back to the path',
  job:'the job →'
};

export const redesign:Redesign={
  intro:'while going through bluemachines.ai i kept noting small things id try on the homepage. this is one outsiders opinion from the public site on 1 dec 2026. you know your numbers, i dont.',
  sections:[
    {title:'let people hear it first',now:'the hero is a photo of a building and "experience blue machines". voice is the product, but on the homepage you mostly read about it. "try a voice agent" only shows up at the very bottom, and "talk to agent" is a small button in the header.',idea:'put a 20 second sample call right in the hero. pick an industry, press play, hear the agent, and watch the transcript and the next step appear under it.',why:'a voice company is easiest to believe when you hear it. most people decide on the first screen.'},
    {title:'lead with one result',now:'the muthoot finance result (150% more gold-loan branch visits) is in the thin banner at the top and again halfway down.',idea:'put one result card next to the hero call, and change it based on the industry the visitor picked.',why:'a real number from a real customer does more than a headline.'},
    {title:'one example instead of six equal cards',now:'agents, intuition, cortex, inference cloud, ai systems and custom models get six cards that look the same.',idea:'follow one example call through the products, the way your "how the products work together" page does, as a short scroll on the homepage.',why:'six product names at once is a lot for someone who came with one problem.'},
    {title:'show the fde model earlier',now:'"we build with you, your team runs it, we stay beside you" sits near the end of the page.',idea:'move it up as a simple 3 step timeline right after the products, with "first process live in weeks" as the headline.',why:'it answers "how hard is this to roll out?" early, and its what makes you different from a self-serve tool.'},
    {title:'ask for the industry once',now:'industries come last, after everything else.',idea:'ask "what industry are you in?" near the top, then reorder the page around it: sample call, result, use cases.',why:'a bank and a hospital care about very different calls.'},
    {title:'make "try a voice agent" a real button',now:'at the end, "try a voice agent" is an outline button next to a solid white "talk to sales" button.',idea:'give them the same weight, everywhere they appear.',why:'some people want to try it before they talk to anyone.'}
  ],
  disclaimer:'unofficial suggestions from a job applicant, based only on the public homepage as of 1 dec 2026. not a critique of decisions i cant see.'
};

export const isPlaceholder=(s:string)=>s.startsWith('[placeholder]');
