import { useEffect, useRef, useState, type ReactNode } from 'react'

const paths: Record<string,string> = {
  home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z', journal:'M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z M14 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3', chat:'M21 11.5a8 8 0 0 1-8 8H4l1.8-4A8 8 0 1 1 21 11.5Z M8 11h7m-7 4h4', leaf:'M20 4c-9 0-15 4-15 10a5 5 0 0 0 5 5c6 0 10-6 10-15Z M4 21l10-10', menu:'M4 7h16M4 12h16M4 17h11', arrow:'M4 12h15m-6-6 6 6-6 6', left:'M20 12H5m6-6-6 6 6 6', chevron:'m9 5 7 7-7 7', down:'m6 9 6 6 6-6', close:'m6 6 12 12M18 6 6 18', bell:'M18 9a6 6 0 0 0-12 0v5l-2 3h16l-2-3zm-8 11h4', mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v2a7 7 0 0 0 14 0v-2 M12 20v2', volume:'M3 9h4l5-4v14l-5-4H3z M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12', mute:'M3 9h4l5-4v14l-5-4H3z m13 1 5 5m0-5-5 5', expand:'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5', map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15', moon:'M20 15.4A8.5 8.5 0 0 1 8.6 4a8.5 8.5 0 1 0 11.4 11.4Z', sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', calendar:'M4 6h16v15H4zm0 5h16M8 3v6m8-6v6', heart:'M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z', spark:'M12 2c.8 6.2 3.8 9.2 10 10-6.2.8-9.2 3.8-10 10C11.2 15.8 8.2 12.8 2 12c6.2-.8 9.2-3.8 10-10Z', grid:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z', lock:'M6 10h12v11H6zm2 0V7a4 4 0 0 1 8 0v3', check:'m5 12 4 4L19 6', plus:'M12 4v16M4 12h16', play:'m8 4 12 8-12 8z', pause:'M9 4v16m6-16v16', camera:'M4 7h4l2-3h4l2 3h4v13H4z M12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', send:'m3 3 18 9-18 9 4-9zm4 9h14', fire:'M12 2c2 6-3 7 1 10 2-1 2-3 2-5 4 4 5 6 5 9a8 6 0 0 1-16 0c0-5 5-7 8-14Z', user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2a8 6 0 0 1 16 0v2', gift:'M4 10h16v11H4zm-1-4h18v4H3zm9 0v15m0-15C2 6 6-2 12 6c6-8 10 0 0 0', help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm-3-13a3 3 0 1 1 4 3c-1 1-1 2-1 3m0 3h.01',
}
export function Icon({name,size=21}:{name:string;size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]??paths.spark}/></svg>
}
export function Spark({size=20}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"><path fill="#eac477" d="m12 0 3.8 8.3L24 12l-8.2 3.7L12 24l-3.5-8.3L0 12l8.5-3.7z"/><path fill="#fff0bd" d="M12 0v12H0l8.5-3.7z"/><path fill="#ad7333" d="M12 24V12h12l-8.2 3.7z"/></svg>
}
export function Art({name,alt='',className=''}:{name:string;alt?:string;className?:string}){
  const [failed,set]=useState('')
  return failed===name?<div role={alt?'img':undefined} aria-label={alt||undefined} className={`grid place-items-center bg-[#282544] text-[#ddd6fe] ${className}`}><Icon name="moon" size={32}/></div>:<img draggable="false" src={`/art/${name}.webp`} onError={()=>set(name)} alt={alt} className={`object-cover ${className}`}/>
}
export function Button({children,onClick,kind='secondary',icon,disabled=false,className=''}:{children:ReactNode;onClick?:()=>void;kind?:'primary'|'secondary'|'ghost';icon?:string;disabled?:boolean;className?:string}){
  const styles={primary:'border-transparent bg-[#bcabff] text-[#211637] hover:bg-[#d3c6ff]',secondary:'border-line bg-layer text-ink hover:border-lilac',ghost:'border-transparent text-lilac hover:bg-layer'}
  return <button type="button" onClick={onClick} disabled={disabled} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-extrabold transition disabled:cursor-not-allowed disabled:opacity-55 ${styles[kind]} ${className}`}>{icon&&<Icon name={icon} size={18}/>} {children}</button>
}
export function IconButton({name,label,onClick,pressed,className=''}:{name:string;label:string;onClick:()=>void;pressed?:boolean;className?:string}){
  return <button type="button" title={label} aria-label={label} aria-pressed={pressed} onClick={onClick} className={`grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-layer text-ink transition hover:border-lilac ${className}`}><Icon name={name} size={19}/></button>
}
export function Card({children,className=''}:{children:ReactNode;className?:string}){
  return <div className={`rounded-2xl border border-line bg-panel p-5 ${className}`}>{children}</div>
}
export function Row({title,desc,icon='spark',onClick,selected}:{title:string;desc?:string;icon?:string;onClick:()=>void;selected?:boolean}){
  return <button type="button" onClick={onClick} aria-pressed={selected} className={`flex min-h-14 w-full items-center gap-3 rounded-xl border p-3 text-left transition hover:border-lilac ${selected?'border-lilac bg-layer':'border-line bg-panel'}`}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-layer text-lilac"><Icon name={icon} size={19}/></span><span className="min-w-0 flex-1"><span className="block font-bold">{title}</span>{desc&&<span className="block text-sm text-muted">{desc}</span>}</span><span className="text-lilac"><Icon name={selected?'check':'chevron'} size={17}/></span></button>
}
export function Field({label,value,set,area=false,placeholder=''}:{label:string;value:string;set:(v:string)=>void;area?:boolean;placeholder?:string}){
  const cls='min-h-11 w-full rounded-xl border border-line bg-base px-3 py-3 text-ink placeholder:text-muted'
  return <label className="grid gap-2 text-sm font-bold">{label}{area?<textarea rows={4} value={value} onChange={e=>set(e.target.value)} placeholder={placeholder} className={cls}/>:<input value={value} onChange={e=>set(e.target.value)} placeholder={placeholder} className={cls}/>}</label>
}
export function Dialog({title,children,onClose,side=false,wide=false}:{title:string;children:ReactNode;onClose:()=>void;side?:boolean;wide?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current;el?.showModal();return()=>el?.close()},[])
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}} className={`fixed max-h-[90dvh] border border-line bg-panel text-ink shadow-2xl backdrop:bg-[#090a16b8] ${side?'inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-[min(90vw,360px)] rounded-r-2xl':'inset-0 m-auto w-[calc(100%-24px)] rounded-2xl'} ${wide?'max-w-3xl':'max-w-lg'}`}><div className="p-5"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-2xl">{title}</h2><IconButton name="close" label="Close" onClick={onClose}/></div>{children}</div></dialog>
}
export function Wave({active=false}:{active?:boolean}){
  return <div aria-hidden="true" className="flex h-10 items-center justify-center gap-1.5 text-lilac">{[9,14,21,14,31,37,24,15,29,20,14,8].map((h,i)=><span key={i} className={`w-1 rounded-full bg-current ${active?'motion-safe:animate-[breathe_0.85s_ease-in-out_infinite]':''}`} style={{height:h,animationDelay:`${i*70}ms`}}/>)}</div>
}
