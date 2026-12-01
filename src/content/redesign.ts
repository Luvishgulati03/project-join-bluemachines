// PLACEHOLDER CONTENT. the lead fills this in. dont ship claims about blue machines' site from here
// without checking them against the live page first.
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
  intro:'[placeholder] one or two plain lines on what this page is. to be written.',
  sections:[
    {title:'[placeholder] section one',now:'[placeholder] what the current homepage does here.',idea:'[placeholder] what id try instead.',why:'[placeholder] why it might help.'},
    {title:'[placeholder] section two',now:'[placeholder] what the current homepage does here.',idea:'[placeholder] what id try instead.',why:'[placeholder] why it might help.'},
    {title:'[placeholder] section three',now:'[placeholder] what the current homepage does here.',idea:'[placeholder] what id try instead.',why:'[placeholder] why it might help.'}
  ],
  disclaimer:'[placeholder] these are my own ideas from the outside, based only on the public site. not a critique of decisions i cant see.'
};

export const isPlaceholder=(s:string)=>s.startsWith('[placeholder]');
