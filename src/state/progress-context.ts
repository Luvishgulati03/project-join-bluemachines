import {createContext} from 'react';
import type {BlockId} from '../content/blocks';
import type {StopId} from '../content/path';

export type Progress={completed:StopId[];blocks:BlockId[]};
export type ProgressApi=Progress&{
  incoming:BlockId|null;
  complete:(stop:StopId)=>void;
  earn:(block:BlockId,fly?:boolean)=>void;
  landed:()=>void;
  skipToEnd:()=>void;
  reset:()=>void;
  trayPulse:number;
};
export const ProgressContext=createContext<ProgressApi|null>(null);
