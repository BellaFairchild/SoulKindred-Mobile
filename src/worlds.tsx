import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from './context'
import { LottieEmoji } from './LottieEmoji'
import { AmbientSparks, cozyEase, LightPass, staggerItem, staggerList, tactileSpring } from './motion'
import { activity, day, journeys, regions, titles } from './prototype'
import { Art, Button, Card, Dialog, Field, Icon, Row } from './ui'

const regionArt=['lake','beach','lake','fire','cabin','moon']
const regionPlaces=[[],[],['Snowy Lodge','Hot Springs','Mountain Hike'],['Zen Garden','Butterfly Garden','Yoga Sanctuary'],['Rooftop Lounge','Art Gallery','City Park'],['Moonlight Retreat','Northern Lights','Stargazing']]
const decorOptions=['Amber lamp','Velvet chair','Fern planter','Lake print','Rain soundscape','Winter garland']
const positions=[[24,48],[32,78],[44,23],[56,59],[71,74],[78,34]]
function WorldMap({choose,cinematic}:{choose:(region:number)=>void;cinematic:boolean}){
  return <section aria-label="Interactive world map" className="relative isolate min-h-72 overflow-hidden rounded-[28px] border-[1.5px] border-[#67f3ff88] bg-[#0e1b38] shadow-[0_0_30px_-6px_rgba(56,215,255,0.48),0_20px_46px_-20px_rgba(4,9,24,0.88)] sm:min-h-96">
    <svg className="absolute inset-0 -z-10 size-full" viewBox="0 0 720 390" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="chart" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0v25" fill="none" stroke="#b8aaf0" opacity=".17"/></pattern><linearGradient id="land"><stop stopColor="#3e5964"/><stop offset="1" stopColor="#5d4c7c"/></linearGradient></defs>
      <path d="M0 0h720v390H0z" fill="url(#chart)"/><path d="M64 193 111 166l14-36 58-11 38 38 31-18 18-51 50-44 62-14 53 31 15 62 47 6 34-44 78 6 54 50-22 52-51 20-24 73-57 36-48-6-45-41-56 22-31-31-34 30-58 17-57-34-44 5-28-36z" fill="url(#land)" stroke="#ab9bc8" strokeWidth="2"/><path d="M122 316q79-16 109-13t169-75q59 68 113 58m-341-95q49 0 143-100 104 24 247 41M172 191q149 50 228 37" stroke="#eee0bd" strokeDasharray="5 8" opacity=".65" fill="none" strokeWidth="2"/><path d="m273 107 28-39 13 27 24-32 30 53m-243 124 18-32 16 29m193 11 18-32 15 28m145-87 23-32 20 32" fill="none" stroke="#d0c8ee" opacity=".6" strokeWidth="2"/><path d="M657 35v45m-22-22h44m-22-19 12 19-12 17-12-17z" fill="none" stroke="#eac477" opacity=".8"/>
    </svg>
    {regions.map((region,i)=>(
      <motion.button
        key={region}
        aria-label={region}
        title={region}
        onClick={()=>choose(i)}
        style={{left:`${positions[i][0]}%`,top:`${positions[i][1]}%`}}
        initial={{scale:0,opacity:0}}
        animate={{scale:1,opacity:1}}
        whileHover={{scale:1.18,y:-3}}
        whileTap={{scale:0.92}}
        transition={{delay:i*0.06,...tactileSpring}}
        className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white/90 bg-[radial-gradient(circle_at_28%_22%,#7cf6ff_0%,#33c8ff_30%,#5b58ff_68%,#8c3aff_100%)] text-white shadow-[0_0_20px_rgba(82,235,255,0.82),0_4px_18px_rgba(168,85,247,0.72)]"
      >
        {cinematic&&i<2&&(
          <motion.span
            aria-hidden="true"
            animate={{scale:[1,1.65,1],opacity:[0.55,0,0.55]}}
            transition={{duration:2.8,delay:i*0.7,repeat:Infinity,ease:'easeInOut'}}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#67f3ff]"
          />
        )}
        <Icon name={i===5?'moon':i===4?'home':'map'} size={23}/>
      </motion.button>
    ))}
  </section>
}
export function Worlds(){
  const {id,go,state,update,settings,prefs,select,pick,toast,audio,toggleAudio,setGuard}=useApp()
  const [filter,setFilter]=useState('All'),[phase,setPhase]=useState(0),[note,setNote]=useState(''),[modal,setModal]=useState(''),[event,setEvent]=useState('')
  const [decor,setDecor]=useState(state.decor),[weather,setWeather]=useState(state.weather),[time,setTime]=useState(state.time)
  const [ready,setReady]=useState(false),[seconds,setSeconds]=useState(60),[running,setRunning]=useState(false),[immersive,setImmersive]=useState(false),[still,setStill]=useState(false)
  const [rippleKey,setRippleKey]=useState(0),[releasedKey,setReleasedKey]=useState(0)
  const cinematic=settings.scene==='Cinematic'&&!settings.reduced
  const dest=journeys.find(j=>j.id===(id>=23&&id<=31?id:select.destination))??journeys[0]
  const premium=(n:number)=>n>=28&&n<=30
  const owned=(n:number)=>!premium(n)||state.owned.includes('Tropical Journey Pack')
  const jump=(n:number)=>{pick({destination:n});go(21)}
  const load=(n:number)=>{pick({destination:n});go(22)}
  const remember=(n:number)=>{
    const j=journeys.find(j=>j.id===n)??dest
    if(state.stamps.includes(n)){toast('This postcard is already in your passport.');return}
    update(s=>s.stamps.includes(n)?s:activity({...s,stamps:[...s.stamps,n],album:[...s.album,{title:titles[n-1],img:j.img,caption:''}]},`stamp-${n}`,'First destination stamp',20))
    pick({stamp:n});toast('Postcard collected · +20 Sparks')
  }
  useEffect(()=>{if(id!==22)return;const t=setTimeout(()=>setReady(true),850);return()=>clearTimeout(t)},[id])
  useEffect(()=>{if(!running||seconds<1)return;const t=setTimeout(()=>setSeconds(s=>s-1),1000);return()=>clearTimeout(t)},[seconds,running])
  useEffect(()=>{if(!note||id!==25||phase===5)return;setGuard(true);const cb=(e:BeforeUnloadEvent)=>{e.preventDefault()};window.addEventListener('beforeunload',cb);return()=>{setGuard(false);window.removeEventListener('beforeunload',cb)}},[note,id,phase,setGuard])
  const toneFor=(img:string)=>img==='fire'?'fire':img==='lake'||img==='beach'?'water':img==='moon'?'starlight':'sanctuary'
  const scene=(img:string,title:string,caption:string,children?:React.ReactNode,fx?:React.ReactNode)=>(
    <div className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] border-[1.5px] border-[#67f3ff99] bg-[#0e1b38] p-5 text-white shadow-[0_0_30px_-6px_rgba(56,215,255,0.5),0_20px_46px_-20px_rgba(4,9,24,0.92)] sm:min-h-[365px]">
      {settings.scene!=='Audio only'&&(
        <motion.div
          className="absolute inset-0 -z-20"
          animate={!still&&cinematic?(event.includes('Closer')?{scale:1.12}:{scale:[1,1.045,1]}):{scale:1}}
          transition={event.includes('Closer')?{duration:0.7,ease:cozyEase}:{duration:16,repeat:Infinity,ease:'easeInOut'}}
        >
          <Art name={img} alt={title} className="size-full"/>
        </motion.div>
      )}
      <AmbientSparks active={!still&&cinematic} tone={toneFor(img)}/>
      <LightPass active={!still&&cinematic} duration={6.2} />
      {fx}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#151024] via-[#100c2040] to-transparent"/>
      <h2 className="font-display text-4xl">{title}</h2>
      <p className="mt-2 text-[#f4ecff]">{caption}</p>
      {children&&<div className="mt-4 flex flex-wrap gap-2">{children}</div>}
    </div>
  )
  const cards=(list:typeof journeys)=>(
    <motion.div variants={staggerList} initial="hidden" animate="show" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map(j=>(
        <motion.div key={j.id} variants={staggerItem} whileHover={{y:-4}} transition={tactileSpring}>
          <Card className="h-full overflow-hidden !p-0"><Art name={j.img} className="h-32 w-full"/><div className="grid gap-2 p-4"><p className="text-xs font-extrabold tracking-wide text-cyan">{j.meta}</p><h2 className="font-display text-2xl">{titles[j.id-1]}</h2><p className="text-sm text-muted">{j.desc}</p><Button onClick={()=>jump(j.id)}>{owned(j.id)?'Explore':'Premium Journey'} <Icon name="arrow" size={21}/></Button></div></Card>
        </motion.div>
      ))}
      {!list.length&&<Card>No journeys match this filter.</Card>}
    </motion.div>
  )
  if(id===17)return <Card><Button onClick={()=>go(17)}>Open side navigation</Button></Card>
  if(id===18)return <div className="grid gap-4"><div className="flex flex-wrap gap-2">{['All','Woodland','Tropical','Owned'].map(f=><Button key={f} kind={filter===f?'primary':'secondary'} onClick={()=>setFilter(f)}>{f}</Button>)}<Button onClick={()=>go(19)}><LottieEmoji name="nav-map" size={28} trigger="hover"/>Maps</Button></div>{cards(journeys.filter(j=>filter==='All'||filter==='Owned'&&owned(j.id)||filter==='Woodland'&&j.group===0||filter==='Tropical'&&j.group===1))}</div>
  if(id===19)return <div className="grid gap-4"><WorldMap cinematic={cinematic} choose={region=>{pick({region});go(20)}}/><div className="grid gap-2 sm:grid-cols-2">{regions.map((r,i)=><Row key={r} lottie="nav-map" title={r} desc={i<2?'Explore now':'Future region preview'} onClick={()=>{pick({region:i});go(20)}}/>)}</div></div>
  if(id===20)return <div className="grid gap-4">{scene(regionArt[select.region],regions[select.region],select.region<2?'Go at your own pace.':'A glimpse of places still to come.')}{select.region<2?cards(journeys.filter(j=>j.group===select.region)):<Card><p className="font-bold">Future destinations</p><ul className="mt-2 list-inside list-disc text-muted">{regionPlaces[select.region].map(p=><li key={p}>{p}</li>)}</ul></Card>}</div>
  if(id===21)return <div className="grid gap-4">{scene(dest.img,titles[dest.id-1],dest.desc,<><Button kind="primary" onClick={()=>owned(dest.id)?load(dest.id):go(69)}>{owned(dest.id)?'Explore':'View Tropical Journey Pack'}</Button>{!owned(dest.id)&&<Button onClick={()=>load(dest.id)}>Try reviewer preview</Button>}</>)}<Card><p className="font-bold">{regions[dest.group]} · {owned(dest.id)?'Available to you':'Premium journey'}</p><p className="mt-2 text-muted">{dest.meta.replace(' · ',' / ')}. Use the same simple controls for sound, conversation and scene actions.</p></Card></div>
  if(id===22){const failed=select.scenario==='Scene unavailable'&&!still;return <div className="grid gap-3">{scene(dest.img,ready?failed?'Scene unavailable':'Ready to explore':'Setting the scene…',failed?'You can retry or open a static view.':'Your destination will be here when you’re ready.')}{!ready&&<progress aria-label="Preparing scene" className="w-full"/>}<div className="flex flex-wrap gap-2">{ready&&<Button kind="primary" onClick={()=>failed?setStill(true):go(dest.id)}>{failed?'Retry':'Enter scene'}</Button>}<Button onClick={()=>{prefs({scene:'Static'});go(dest.id)}}>Open still preview</Button><Button onClick={()=>go(21)}>Cancel</Button></div></div>}
  if(id===25)return <div className="grid gap-4">{scene('fire','A quieter kind of fire','You choose what to keep and what to let go.',<Button onClick={()=>note&&phase<5?setModal('exit'):go(37)}>Leave Worry Fire</Button>,
    <AnimatePresence>
      {releasedKey>0&&cinematic&&(
        <motion.div key={releasedKey} aria-hidden="true" initial={{opacity:1,y:50,scale:1,rotate:-8}} animate={{opacity:0,y:-120,scale:0.3,rotate:18}} exit={{opacity:0}} transition={{duration:1.3,ease:cozyEase}} className="pointer-events-none absolute bottom-24 left-1/2 -z-10 grid size-14 -translate-x-1/2 place-items-center rounded-xl border border-[#ffe39e] bg-[#eac47733] text-[#fff3c4] shadow-[0_0_32px_#eac477] backdrop-blur-sm">
          <Icon name="fire" size={32}/>
        </motion.div>
      )}
    </AnimatePresence>
  )}<Card className="grid gap-3"><div className="flex items-center gap-3"><LottieEmoji name={phase===3?'relax-breathing':'relax-fire'} size={52} trigger="loop"/><p className="text-sm font-extrabold uppercase tracking-wider text-cyan">{['1 · Write or speak','2 · Reflect, if you like','3 · Release','4 · Breathe or skip','5 · Save or discard'][phase]??'Moment complete'}</p></div>
    <AnimatePresence mode="wait">
      <motion.div key={phase} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:0.22,ease:cozyEase}} className="grid gap-3">
        {phase===0&&<><Field label="What’s on your mind?" value={note} set={setNote} area placeholder="This stays here unless you choose to save it."/><div className="flex flex-wrap gap-2"><Button icon="mic" onClick={()=>setModal('mic')}>Try demo voice input</Button><Button kind="primary" disabled={!note.trim()} onClick={()=>setPhase(1)}>Continue</Button></div></>}
        {phase===1&&<><p>Would it help to name one part of this that you can set down for now?</p><div className="flex flex-wrap gap-2"><Button onClick={()=>setEvent('You don’t have to solve everything tonight.')}>Reflect with {state.companion.name}</Button><Button kind="primary" onClick={()=>setPhase(2)}>Make a paper note</Button></div><p role="status">{event}</p></>}
        {phase===2&&<><p>Your note is folded. Releasing it is your choice.</p><Button kind="primary" icon="fire" onClick={()=>{setReleasedKey(k=>k+1);setEvent(`${state.companion.name} placed the note in the fire.`);setPhase(3)}}>Release note</Button></>}
        {phase===3&&<><p role="status">{event}</p><p>{running?seconds>0?<>Breathe gently · <strong className="text-2xl font-extrabold tabular-nums text-cyan">{seconds}s</strong></>:'Breathing moment complete.':'Take a slow breath if it feels comfortable.'}</p><div className="flex flex-wrap gap-2"><Button onClick={()=>{setSeconds(15);setRunning(!running)}}>{running?'Stop breathing timer':'Start breathing moment'}</Button><Button kind="primary" onClick={()=>setPhase(4)}>{running?'Continue':'Skip'}</Button></div></>}
        {phase===4&&<><p>Nothing has been saved. Would you like to keep this note?</p><div className="flex flex-wrap gap-2"><Button kind="primary" onClick={()=>{update(s=>({...s,entries:[{id:Date.now(),date:day(),title:'Worry Fire reflection',text:note,mood:''},...s.entries]}));setNote('');setPhase(5);toast('Saved to your private journal.')}}>Save to private journal</Button><Button onClick={()=>{setNote('');setPhase(5);toast('Worry discarded.')}}>Discard</Button></div></>}
        {phase===5&&<><p>Take the rest of your evening at your own pace.</p><Button onClick={()=>go(37)}>Back to Wellness</Button></>}
      </motion.div>
    </AnimatePresence>
    </Card>
    <AnimatePresence>{modal&&<Dialog title={modal==='mic'?'Demo microphone permission':'Discard your draft?'} onClose={()=>setModal('')}><p className="mb-3 text-muted">{modal==='mic'?'No microphone will be activated. Allow to insert a sample transcription.':'Your worry has not been saved.'}</p><div className="flex flex-wrap gap-2"><Button onClick={()=>setModal('')}>{modal==='mic'?'Not now':'Stay'}</Button><Button kind="primary" onClick={()=>{if(modal==='exit'){setNote('');setPhase(5)}else setNote('I’ve had a lot on my mind this week.');setModal('')}}>{modal==='mic'?'Allow demo input':'Discard draft'}</Button></div></Dialog>}</AnimatePresence></div>
  if(id>=23&&id<=31)return <div className="grid gap-4">{scene(dest.img,titles[id-1],event||dest.desc,<><Button onClick={()=>go(18)}>Exit scene</Button><Button icon={immersive?'close':'expand'} onClick={()=>setImmersive(!immersive)}>{immersive?'Show controls':'Immersive mode'}</Button></>,
    id===24&&rippleKey>0&&cinematic?(
      <div key={rippleKey} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
        {[0,0.28,0.56].map((delay,idx)=>(
          <motion.span
            key={idx}
            initial={{scale:0.2,opacity:0.85}}
            animate={{scale:3.6,opacity:0}}
            transition={{duration:1.7,delay,ease:'easeOut'}}
            className="absolute h-10 w-24 rounded-full border border-[#9df4f0cc]"
          />
        ))}
      </div>
    ):undefined
  )}
    {!immersive&&<Card className="grid gap-3"><div className="flex flex-wrap gap-2"><Button icon={audio?'volume':'mute'} onClick={toggleAudio}>{audio?'Mute ambience':'Play ambience'}</Button><Button icon="mic" onClick={()=>{pick({chatScene:id});go(33)}}>Talk together</Button><Button onClick={()=>{setStill(!still);setEvent(still?'Cinematic view ready.':'Static view ready.')}}>{still?'Cinematic view':'Static view'}</Button></div><div className="flex flex-wrap gap-2">
    {id===24?<><Button kind="primary" onClick={()=>{setRippleKey(k=>k+1);setEvent('A stone skips across the lake. Small rings spread over the water.');toast('A ripple spreads across the lake.')}}>Toss a rock</Button><Button icon="camera" onClick={()=>remember(id)}>Collect postcard</Button><Button onClick={()=>go(52)}>Journey Passport</Button></>:id===31?<><LottieEmoji name="relax-quiet" size={50} trigger="active" active={running||cinematic}/><Button onClick={()=>{if(seconds===0)setSeconds(60);setRunning(!running)}}>{running&&seconds>0?'Pause':'Start one quiet minute'}</Button><span role="status" className="self-center text-2xl font-extrabold tabular-nums text-cyan">{seconds}s</span></>:id===23?<><Button onClick={()=>{setPhase(p=>p+1);setEvent(['Sitting in the chair.','Standing beside the window.','Resting quietly.'][phase%3])}}>Change companion pose</Button><Button onClick={()=>go(55)}>My sanctuary</Button></>:id===26?<><Button onClick={()=>load(27)}>Start a beach walk</Button><Button onClick={()=>go(55)}>Customize sanctuary</Button></>:<><Button kind="primary" onClick={()=>{setPhase(p=>p+1);setEvent(phase%2===0?(id===27?'You take a few steps along the shore.':id===28?'You glide along the boardwalk.':id===29?'A gentle wave rolls in.':'Closer view of the coastline.'):'Paused. Take as long as you like.')}}>{phase%2===1?'Pause / continue view':id===27?'Walk a little further':id===28?'Start skating':id===29?'Ride a wave':'Change camera view'}</Button><Button icon="camera" onClick={()=>remember(id)}>Take a photo</Button></>}
    </div><p role="status" className="text-sm text-muted">{event||'Cinematic scene preview · No live 3D'}</p></Card>}</div>
  const homeImg=journeys.find(j=>j.id===state.home)?.img??'cabin'
  if(id===55)return <div className="grid gap-4">{scene(homeImg,'Your sanctuary',`${state.decor} · ${state.time} · ${state.weather}`,<><Button kind="primary" onClick={()=>go(56)}>Decorate</Button><Button onClick={()=>go(57)}>Atmosphere</Button><Button onClick={()=>go(60)}>Memory Wall</Button></>)}<div className="grid gap-2 sm:grid-cols-3">{[23,26,24].map(h=><Row key={h} title={h===24?'Lakeside Retreat':titles[h-1]} selected={state.home===h} onClick={()=>update(s=>({...s,home:h}))}/>)}</div></div>
  if(id===56||id===57)return <div className="grid gap-3">{scene(homeImg,id===56?'Decoration preview':'Atmosphere preview',`${decor} · ${time} · ${weather}`)}<Card className="grid gap-3">{id===56?<div className="grid gap-2 sm:grid-cols-2">{decorOptions.map(d=><Row key={d} title={d} selected={decor===d} onClick={()=>setDecor(d)}/>)}</div>:<><p className="font-bold">Time of day</p><div className="flex flex-wrap gap-2">{['Dawn','Daylight','Twilight','Night'].map(t=><Button key={t} kind={time===t?'primary':'secondary'} onClick={()=>setTime(t)}>{t}</Button>)}</div><p className="font-bold">Weather</p><div className="flex flex-wrap gap-2">{['Clear','Rain','Fog','Snow'].map(w=><Button key={w} kind={weather===w?'primary':'secondary'} onClick={()=>setWeather(w)}>{w}</Button>)}</div><Button icon="volume" onClick={toggleAudio}>{audio?'Stop ambient preview':'Preview ambient sound'}</Button></>}<div className="flex flex-wrap gap-2"><Button kind="primary" onClick={()=>{update(s=>({...s,decor,weather,time}));toast('Sanctuary updated.');go(55)}}>Apply changes</Button><Button onClick={()=>go(55)}>Cancel</Button></div></Card></div>
  if(id===58||id===59)return <div className="grid gap-3">{scene(id===58?'lake':'cabin',id===58?'A garden of your own':'A little companion',event||'Future preview · This won’t modify your everyday sanctuary.')}{(id===58?['Lavender','Moonflower','Fern']:['Golden retriever','Tabby cat','Rabbit']).map(a=><Row key={a} title={a} selected={event===`Previewing ${a}.`} onClick={()=>setEvent(`Previewing ${a}.`)}/>)}</div>
  return <Card className="grid gap-3"><p className="text-muted">Choose a visual keepsake to display in your sanctuary.</p>{state.album.length?state.album.map(a=><Row key={a.title} title={a.title} selected={state.wall===a.title} onClick={()=>update(s=>({...s,wall:a.title}))}/>):<p>No keepsakes yet. Collect one on a journey.</p>}{state.wall&&<Button onClick={()=>update(s=>({...s,wall:''}))}>Remove from wall</Button>}<Button onClick={()=>go(47)}>Open Memory Album</Button></Card>
}
