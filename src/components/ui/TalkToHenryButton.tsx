import {ArrowUpRight} from 'lucide-react';
import {links} from '../../content/links';
import {site} from '../../content/site';
import HenryFace from '../avatar/HenryFace';

export default function TalkToHenryButton({big=false,label=site.henryButton}:{big?:boolean;label?:string}){
  const text=label.replace(/ ↗$/,'');
  return <a className={`btn henry-btn ${big?'big':''}`} href={links.henryTalk} target="_blank" rel="noreferrer"><HenryFace size={big?30:22}/> {text} <ArrowUpRight size={16}/><span className="sr-only"> (opens in a new tab)</span></a>;
}
