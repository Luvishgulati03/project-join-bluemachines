// a small friendly robot face for henry. decorative unless a label is passed.
export default function HenryFace({size=28,label}:{size?:number;label?:string}){
  return <svg className="henry-face" width={size} height={size} viewBox="0 0 40 40" role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true}>
    <line x1="20" y1="3" x2="20" y2="9" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="20" cy="3" r="2.4" fill="var(--green)"/>
    <rect x="6" y="9" width="28" height="24" rx="10" fill="var(--panel-2)" stroke="var(--cyan)" strokeWidth="2"/>
    <circle cx="15" cy="20" r="2.6" fill="var(--cyan)"/>
    <circle cx="25" cy="20" r="2.6" fill="var(--cyan)"/>
    <path d="M15 26 Q20 29.5 25 26" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}
