import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Icon3D, type Icon3DName } from './icons3d'
import { cozyEase, tactileSpring } from './motion'

const paths: Record<string,string> = {
  home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z', journal:'M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z M14 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3', chat:'M21 11.5a8 8 0 0 1-8 8H4l1.8-4A8 8 0 1 1 21 11.5Z M8 11h7m-7 4h4', leaf:'M20 4c-9 0-15 4-15 10a5 5 0 0 0 5 5c6 0 10-6 10-15Z M4 21l10-10', menu:'M4 7h16M4 12h16M4 17h11', arrow:'M4 12h15m-6-6 6 6-6 6', left:'M20 12H5m6-6-6 6 6 6', chevron:'m9 5 7 7-7 7', down:'m6 9 6 6 6-6', close:'m6 6 12 12M18 6 6 18', bell:'M18 9a6 6 0 0 0-12 0v5l-2 3h16l-2-3zm-8 11h4', mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v2a7 7 0 0 0 14 0v-2 M12 20v2', volume:'M3 9h4l5-4v14l-5-4H3z M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12', mute:'M3 9h4l5-4v14l-5-4H3z m13 1 5 5m0-5-5 5', expand:'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5', map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15', moon:'M20 15.4A8.5 8.5 0 0 1 8.6 4a8.5 8.5 0 1 0 11.4 11.4Z', sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', calendar:'M4 6h16v15H4zm0 5h16M8 3v6m8-6v6', heart:'M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z', spark:'M12 2c.8 6.2 3.8 9.2 10 10-6.2.8-9.2 3.8-10 10C11.2 15.8 8.2 12.8 2 12c6.2-.8 9.2-3.8 10-10Z', grid:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z', lock:'M6 10h12v11H6zm2 0V7a4 4 0 0 1 8 0v3', check:'m5 12 4 4L19 6', plus:'M12 4v16M4 12h16', play:'m8 4 12 8-12 8z', pause:'M9 4v16m6-16v16', camera:'M4 7h4l2-3h4l2 3h4v13H4z M12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', send:'m3 3 18 9-18 9 4-9zm4 9h14', fire:'M12 2c2 6-3 7 1 10 2-1 2-3 2-5 4 4 5 6 5 9a8 6 0 0 1-16 0c0-5 5-7 8-14Z', user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2a8 6 0 0 1 16 0v2', gift:'M4 10h16v11H4zm-1-4h18v4H3zm9 0v15m0-15C2 6 6-2 12 6c6-8 10 0 0 0', help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm-3-13a3 3 0 1 1 4 3c-1 1-1 2-1 3m0 3h.01',
}
export function Icon({name,size=24}:{name:string;size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]??paths.spark}/></svg>
}
export function Spark({size=24}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"><path fill="#eac477" d="m12 0 3.8 8.3L24 12l-8.2 3.7L12 24l-3.5-8.3L0 12l8.5-3.7z"/><path fill="#fff0bd" d="M12 0v12H0l8.5-3.7z"/><path fill="#ad7333" d="M12 24V12h12l-8.2 3.7z"/></svg>
}
export function Art({name,alt='',className=''}:{name:string;alt?:string;className?:string}){
  const [failed,set]=useState('')
  return failed===name?<div role={alt?'img':undefined} aria-label={alt||undefined} className={`grid place-items-center bg-[#282544] text-[#ddd6fe] ${className}`}><Icon name="moon" size={32}/></div>:<img draggable="false" src={`/art/${name}.webp`} onError={()=>set(name)} alt={alt} className={`object-cover ${className}`}/>
}
export function Button({children,onClick,kind='secondary',icon,disabled=false,className=''}:{children:ReactNode;onClick?:()=>void;kind?:'primary'|'secondary'|'ghost';icon?:string;disabled?:boolean;className?:string}){
  const styles={primary:'border-transparent bg-[#bcabff] text-[#211637] hover:bg-[#d3c6ff] shadow-[0_6px_18px_-8px_rgba(167,139,250,0.65)]',secondary:'border-line bg-layer text-ink hover:border-lilac',ghost:'border-transparent text-lilac hover:bg-layer'}
  return <motion.button type="button" onClick={onClick} disabled={disabled} whileHover={disabled?undefined:{y:-1.5,scale:1.015}} whileTap={disabled?undefined:{scale:0.965}} transition={tactileSpring} className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-extrabold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${styles[kind]} ${className}`}>{icon&&<Icon name={icon} size={22}/>} {children}</motion.button>
}
export function IconButton({name,label,onClick,pressed,className=''}:{name:string;label:string;onClick:()=>void;pressed?:boolean;className?:string}){
  return <motion.button type="button" title={label} aria-label={label} aria-pressed={pressed} onClick={onClick} whileHover={{scale:1.07}} whileTap={{scale:0.91}} transition={tactileSpring} className={`grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-layer text-ink transition-colors hover:border-lilac ${className}`}><Icon name={name} size={24}/></motion.button>
}
export function Card({children,className=''}:{children:ReactNode;className?:string}){
  return <div className={`rounded-2xl border border-line bg-panel p-5 shadow-[0_12px_32px_-20px_rgba(8,9,22,0.75)] ${className}`}>{children}</div>
}
export function Row({title,desc,icon='spark',icon3d,onClick,selected}:{title:string;desc?:string;icon?:string;icon3d?:Icon3DName;onClick:()=>void;selected?:boolean}){
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{
        rest: { x: 0, scale: 1 },
        hover: { x: 2.5, scale: 1.005 },
        tap: { scale: 0.985 },
      }}
      transition={tactileSpring}
      className={`group flex min-h-14 w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:border-lilac ${selected?'border-lilac bg-layer shadow-[0_0_22px_-10px_rgba(167,139,250,0.6)]':'border-line bg-panel'}`}
    >
      {icon3d ? (
        <motion.span
          variants={{
            rest: { scale: 1, rotate: 0, y: 0 },
            hover: { scale: 1.13, rotate: -5, y: -2 },
            tap: { scale: 0.94, rotate: 2 },
          }}
          transition={tactileSpring}
          className={`relative grid size-13 shrink-0 place-items-center rounded-xl border ${selected?'border-lilac/60 bg-gradient-to-br from-[#a78bfa33] to-[#45b8be22] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_14px_-6px_rgba(167,139,250,0.55)]':'border-line/80 bg-gradient-to-br from-layer to-base/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_12px_-6px_rgba(8,9,22,0.5)]'}`}
        >
          <Icon3D name={icon3d} size={38} active={selected} />
        </motion.span>
      ) : (
        <motion.span
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.08 },
            tap: { scale: 0.94 },
          }}
          transition={tactileSpring}
          className="grid size-12 shrink-0 place-items-center rounded-xl bg-layer text-lilac"
        >
          <Icon name={icon} size={24}/>
        </motion.span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        {desc&&<span className="block text-sm text-muted">{desc}</span>}
      </span>
      <motion.span
        variants={{ rest: { x: 0 }, hover: { x: 3 } }}
        transition={tactileSpring}
        className="text-lilac"
      >
        <Icon name={selected?'check':'chevron'} size={21}/>
      </motion.span>
    </motion.button>
  )
}
export function Field({label,value,set,area=false,placeholder=''}:{label:string;value:string;set:(v:string)=>void;area?:boolean;placeholder?:string}){
  const cls='min-h-11 w-full rounded-xl border border-line bg-base px-3 py-3 text-ink placeholder:text-muted transition-colors focus:border-lilac'
  return <label className="grid gap-2 text-sm font-bold">{label}{area?<textarea rows={4} value={value} onChange={e=>set(e.target.value)} placeholder={placeholder} className={cls}/>:<input value={value} onChange={e=>set(e.target.value)} placeholder={placeholder} className={cls}/>}</label>
}
export function Dialog({title,children,onClose,side=false,wide=false}:{title:string;children:ReactNode;onClose:()=>void;side?:boolean;wide?:boolean}){
  const panelRef=useRef<HTMLDivElement>(null)
  const closeRef=useRef(onClose)
  closeRef.current=onClose
  useEffect(()=>{
    const prev=document.activeElement as HTMLElement|null
    panelRef.current?.focus({preventScroll:true})
    const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.stopPropagation();closeRef.current()}}
    window.addEventListener('keydown',onKey)
    return()=>{window.removeEventListener('keydown',onKey);prev?.focus?.({preventScroll:true})}
  },[])
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: cozyEase }}
      onClick={e=>{if(e.target===e.currentTarget)onClose()}}
      className={`fixed inset-0 z-50 flex bg-[#090a16b8] backdrop-blur-sm ${side?'items-stretch justify-start':'items-center justify-center p-3'}`}
    >
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        initial={side ? { x: '-100%' } : { opacity: 0, scale: 0.94, y: 16 }}
        animate={side ? { x: 0 } : { opacity: 1, scale: 1, y: 0 }}
        exit={side ? { x: '-100%' } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={side ? { type: 'spring', stiffness: 360, damping: 34 } : { type: 'spring', stiffness: 380, damping: 30 }}
        className={`overflow-y-auto border border-line bg-panel text-ink shadow-2xl outline-none ${side?'h-dvh w-[min(90vw,368px)] rounded-r-3xl border-l-0 shadow-[20px_0_50px_-12px_rgba(9,10,22,0.75)]':'max-h-[90dvh] w-full rounded-2xl'} ${side?'':wide?'max-w-3xl':'max-w-lg'}`}
      >
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl">{title}</h2>
            <IconButton name="close" label="Close" onClick={onClose}/>
          </div>
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}
const WAVE_BARS = [11, 18, 28, 16, 36, 40, 26, 17, 34, 24, 15, 10]
export function Wave({active=false}:{active?:boolean}){
  return (
    <div aria-hidden="true" className="flex h-11 items-center justify-center gap-1.5 text-lilac">
      {WAVE_BARS.map((peak,i)=>(
        <motion.span
          key={i}
          className="w-1.5 rounded-full bg-current"
          style={{ boxShadow: active ? '0 0 10px rgba(167,139,250,0.65)' : 'none' }}
          animate={
            active
              ? {
                  height: [Math.max(7, peak * 0.32), peak, Math.max(8, peak * 0.5), Math.max(6, peak * 0.28)],
                  opacity: [0.65, 1, 0.85, 0.7],
                }
              : { height: Math.max(6, Math.round(peak * 0.34)), opacity: 0.48 }
          }
          transition={
            active
              ? {
                  duration: 0.75 + (i % 4) * 0.14,
                  delay: i * 0.055,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }
              : { type: 'spring', stiffness: 300, damping: 24 }
          }
        />
      ))}
    </div>
  )
}
