import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'
import type { Companion, State } from './prototype'
export type Selection = {region:number;destination:number;entry:number;stamp:number;category:string;group:number[];scenario:string;course:string;circleEdit:number;chatScene:number}
export type Settings = {theme:'Dark'|'Light'|'System'; reduced:boolean; scene:'Cinematic'|'Static'|'Audio only'; captions:boolean}
export type CX = {
  id:number; go:(id:number)=>void; back:()=>void; state:State; update:Dispatch<SetStateAction<State>>;
  select:Selection; pick:(patch:Partial<Selection>)=>void; settings:Settings; prefs:(patch:Partial<Settings>)=>void;
  draft:Companion; changeDraft:Dispatch<SetStateAction<Companion>>; draftMemory:boolean; setDraftMemory:(v:boolean)=>void;
  toast:(s:string)=>void; open:(name:'drawer'|'index'|'future'|'notifications'|'gallery')=>void;
  audio:boolean; toggleAudio:()=>void; reset:()=>void; setGuard:(value:boolean)=>void;
}
export const Context=createContext<CX>(null!)
export const useApp=()=>useContext(Context)
