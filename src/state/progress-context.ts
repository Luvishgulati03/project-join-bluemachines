import {createContext} from 'react';
import type {StopId} from '../content/path';

export type Progress={completed:StopId[]};
export type ProgressApi=Progress&{
  complete:(stop:StopId)=>void;
  reset:()=>void;
};
export const ProgressContext=createContext<ProgressApi|null>(null);
