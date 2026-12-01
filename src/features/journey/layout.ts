import {sideStops,stops,units,type SideStop,type Stop} from '../../content/path';

export type Pt={x:number;y:number};
export type LabelPos={side:'left'|'right';w:number};
export type PlacedStop={stop:Stop;i:number;p:Pt;size:number;label:LabelPos};
export type PlacedSide={side:SideStop;p:Pt;anchor:Pt;size:number;label:LabelPos};
export type PlacedUnit={n:number;title:string;y:number};
export type PathLayout={main:PlacedStop[];sides:PlacedSide[];units:PlacedUnit[];height:number;width:number};

// duolingo-ish sway: each node nudges left/right of centre.
const sway=[0,-.75,-1,-.45,.35,.9,0,0];

export function computeLayout(width:number):PathLayout{
  const narrow=width<560;
  const cx=width/2,amp=narrow?Math.min(52,width*.15):118;
  const row=narrow?112:120,unitH=narrow?78:86,label=170;
  const clamp=(x:number,size:number)=>Math.max(size/2+6,Math.min(width-size/2-6,x));
  // labels sit beside the node, on the side with more room, so the path line never runs through them.
  const labelFor=(x:number,size:number,prefer?:'left'|'right'):LabelPos=>{
    const right=width-x-size/2-14,left=x-size/2-14;
    const side=prefer??(right>=left?'right':'left');
    return{side,w:Math.max(90,Math.min(label,side==='right'?right:left))};
  };
  const main:PlacedStop[]=[],sides:PlacedSide[]=[],unitRows:PlacedUnit[]=[];
  let y=10,lastUnit=0;
  stops.forEach((stop,i)=>{
    if(stop.unit!==lastUnit){
      const u=units.find(u=>u.n===stop.unit)!;
      unitRows.push({n:u.n,title:u.title,y});y+=unitH;lastUnit=stop.unit;
    }
    const size=stop.big?88:66;
    const p={x:clamp(cx+amp*sway[i],size),y:y+size/2+4};
    main.push({stop,i,p,size,label:labelFor(p.x,size,sway[i]===0?'right':undefined)});
    y+=stop.big?row+44:row;
    // side nodes hang off the path after their anchor stop
    sideStops.filter(s=>s.after===stop.id).forEach((side,k)=>{
      const dir=k%2===0?-1:1,size=56;
      const sp={x:clamp(cx+dir*amp*(narrow?1.3:1.7),size),y:y+size/2};
      sides.push({side,p:sp,anchor:{x:cx,y:sp.y},size,label:labelFor(sp.x,size,dir<0?'left':'right')});
      y+=row-6;
    });
  });
  return{main,sides,units:unitRows,height:y+20,width};
}

// a smooth s-curve through points.
export function curve(points:Pt[]){
  if(points.length<2)return '';
  let d=`M${points[0].x},${points[0].y}`;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dy=(b.y-a.y)/2;
    d+=` C${a.x},${a.y+dy} ${b.x},${b.y-dy} ${b.x},${b.y}`;
  }
  return d;
}
