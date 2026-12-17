import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { BottomNav, type NavTab } from './BottomNav'
import { Context, type Selection, type Settings } from './context'
import { Icon3D, type Icon3DName } from './icons3d'
import { LOTTIE_META, LottieEmoji, MOOD_LOTTIE, type LottieEmojiName } from './LottieEmoji'
import { AmbientSparks, cozyEase, drawerItem, drawerList, LightPass, staggerItem, staggerList, tactileSpring } from './motion'
import { initialCompanion, seed, titles, journeys, future, flows, day } from './prototype'
import { Art, Button, Card, Dialog, Icon, IconButton, Row, Spark, Wave } from './ui'
const Creator=lazy(()=>import('./creator').then(m=>({default:m.Creator})))
const Worlds=lazy(()=>import('./worlds').then(m=>({default:m.Worlds})))
const Conversation=lazy(()=>import('./conversation').then(m=>({default:m.Conversation})))
const Wellness=lazy(()=>import('./wellness').then(m=>({default:m.Wellness})))
const Collections=lazy(()=>import('./collections').then(m=>({default:m.Collections})))
const Universe=lazy(()=>import('./universe').then(m=>({default:m.Universe})))

const tabs:NavTab[]=[
  {id:16,label:'Home',icon3d:'home'},
  {id:44,label:'Journal',icon3d:'journal'},
  {id:32,label:'Chat',icon3d:'chat'},
  {id:37,label:'Wellness',icon3d:'wellness'},
]
const initialSelect:Selection={region:0,destination:24,entry:1,stamp:24,category:'Journey Packs',group:[0,1,2],scenario:'Normal',course:'',circleEdit:-1,chatScene:0}
const readRoute=()=>{const n=Number(location.hash.slice(1));return Number.isInteger(n)&&n>=1&&n<=80?n:16}
const sectionFor=(id:number)=>id>=44&&id<=47?44:id>=32&&id<=36?32:id>=37&&id<=43?37:16
const drawer:[number,string,Icon3DName][]=[
  [15,'My Kindreds','kindreds'],
  [8,'Companion Creator','creator'],
  [19,'Kindred Maps','worlds'],
  [55,'My Kindred Home','home'],
  [52,'Journey Passport','passport'],
  [48,'Kindred Rewards','rewards'],
  [67,'Kindred Boutique','boutique'],
  [0,'Notifications','notifications'],
  [73,'My Subscription','subscription'],
  [15,'Profile','profile'],
  [78,'Settings','settings'],
  [80,'Get Help','help'],
]

export default function App() {
  const [id,setId]=useState(readRoute), [state,update]=useState(seed), [select,setSelect]=useState(initialSelect)
  const [settings,setSettings]=useState<Settings>({theme:'Dark',reduced:false,scene:'Cinematic',captions:true})
  const [draft,changeDraft]=useState(initialCompanion), [draftMemory,setDraftMemory]=useState(false)
  const [overlay,open]=useState<''|'drawer'|'index'|'future'|'notifications'|'gallery'>('')
  const [notice,toast]=useState(''), [audio,setAudio]=useState(false), [immersive,setImmersive]=useState(false), [activities,setActivities]=useState(true)
  const [playGalleryLotties,setPlayGalleryLotties]=useState(true)
  const [bellHover,setBellHover]=useState(false)
  const [guard,setGuard]=useState(false), [pending,setPending]=useState<number|null>(null)
  const [osLight,setOsLight]=useState(()=>matchMedia('(prefers-color-scheme: light)').matches)
  const main=useRef<HTMLElement>(null), ambient=useRef<HTMLAudioElement>(null), first=useRef(true)
  const pick=(patch:Partial<Selection>)=>setSelect(p=>({...p,...patch}))
  const prefs=(patch:Partial<Settings>)=>setSettings(s=>({...s,...patch}))
  const navigate=(n:number)=>{open('');if(n===17){open('drawer');return}if(n===id)return;history.pushState({sk:true},'',`#${n}`);setId(n)}
  const go=(n:number)=>{if(guard&&id===25&&n!==25){setPending(n);return}navigate(n)}
  const back=()=>{if(guard&&id===25){setPending(37);return}if(history.state?.sk) history.back();else go(16)}
  const reset=()=>{update(seed());setSelect(initialSelect);changeDraft(initialCompanion);setDraftMemory(false);setSettings({theme:'Dark',reduced:false,scene:'Cinematic',captions:true});setAudio(false);setImmersive(false);setActivities(true);setGuard(false);setPending(null);navigate(16);toast('Demo reset.')}
  useEffect(()=>{const sync=()=>{setId(readRoute());open('')};window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);if(location.hash==='#17')open('drawer');return()=>{window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync)}},[])
  useEffect(()=>{window.scrollTo(0,0);if(!first.current) main.current?.focus({preventScroll:true});first.current=false;setGuard(false)},[id])
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>toast(''),3200);return()=>clearTimeout(t)},[notice])
  useEffect(()=>{const m=matchMedia('(prefers-color-scheme: light)');const fn=()=>setOsLight(m.matches);m.addEventListener('change',fn);return()=>m.removeEventListener('change',fn)},[])
  useEffect(()=>{const el=ambient.current;if(audio)void el?.play().catch(()=>{setAudio(false);toast('Ambient sound is unavailable. You can continue quietly.')});else el?.pause()},[audio])
  const balance=state.ledger.reduce((n,t)=>n+t.value,0), days=new Set(state.records.map(r=>r.date)).size
  const light=settings.theme==='Light'||settings.theme==='System'&&osLight
  const showTabs=id>=15&&![22,23,24,25,26,27,28,29,30,31,33,64,65].includes(id)
  const cinematic=settings.scene==='Cinematic'&&!settings.reduced
  const themeIcon:Icon3DName=settings.theme==='Dark'?'theme-dark':settings.theme==='Light'?'theme-light':'theme-system'
  const start=(n:number,scenario='Normal')=>{reset();pick({scenario});if(n!==16){history.pushState({sk:true},'',`#${n}`);setId(n)}open('')}
  const context={id,go,back,state,update,select,pick,settings,prefs,draft,changeDraft,draftMemory,setDraftMemory,toast,open,toggleAudio:()=>setAudio(a=>!a),audio,reset,setGuard}
  return <MotionConfig reducedMotion={settings.reduced?'always':'user'}><Context.Provider value={context}><div data-light={light} data-reduce={settings.reduced} className="sk-canvas min-h-dvh text-ink transition-colors duration-300">
    <audio ref={ambient} src="/art/ambience.wav" loop preload="none"/>
    <header className="sticky top-0 z-20 bg-[var(--header-bg)] shadow-[0_6px_28px_-12px_rgba(56,215,255,0.45)] backdrop-blur-2xl">
      <LightPass active={!settings.reduced} duration={6.6} />
      <div className="mx-auto flex h-[70px] max-w-[1232px] items-center justify-between gap-3 px-4 sm:px-7 lg:h-[76px]">
        <div className="flex items-center gap-3">
          <IconButton label="Open menu" name="menu" onClick={()=>open('drawer')} className="!bg-transparent"/>
          <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} transition={tactileSpring} onClick={()=>go(16)} className="flex min-h-11 items-center gap-2" aria-label="SoulKindred Home">
            <motion.span whileHover={{rotate:-6,scale:1.08}} transition={tactileSpring} className="grid size-11 place-items-center rounded-xl border border-[#67f3ff88] bg-[radial-gradient(circle_at_30%_25%,#1b3e78,#0d1b3d)] shadow-[0_0_20px_-4px_rgba(82,235,255,0.7)]"><Art name="mark" className="size-9 object-contain"/></motion.span>
            <span className="font-display text-[24px] tracking-tight sm:text-[27px]">SoulKindred<span className="text-cyan">.</span></span>
          </motion.button>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            key={balance}
            initial={{scale:1.12}}
            animate={{scale:1}}
            whileHover={{y:-1.5,scale:1.03}}
            whileTap={{scale:0.95}}
            transition={tactileSpring}
            onClick={()=>go(50)}
            className="sk-glass-interactive flex h-12 items-center gap-2 rounded-2xl px-3.5 text-sm font-extrabold text-gold"
            aria-label={`${balance} Kindred Sparks`}
          >
            <Spark size={22}/><span className="text-xl font-extrabold tabular-nums leading-none">{balance}</span><span className="hidden sm:inline">Sparks</span>
          </motion.button>
          <motion.button
            type="button"
            title="Notifications"
            aria-label="Notifications"
            onClick={()=>open('notifications')}
            onMouseEnter={()=>setBellHover(true)}
            onMouseLeave={()=>setBellHover(false)}
            onFocus={()=>setBellHover(true)}
            onBlur={()=>setBellHover(false)}
            whileHover={{scale:1.07}}
            whileTap={{scale:0.91}}
            transition={tactileSpring}
            className={`hidden size-12 shrink-0 place-items-center rounded-xl text-ink sm:grid ${overlay==='notifications'?'sk-glass-selected':'sk-glass-interactive !bg-transparent'}`}
          >
            <LottieEmoji name="nav-bell" size={34} trigger="hover" active={bellHover||overlay==='notifications'}/>
          </motion.button>
          <motion.button whileHover={{scale:1.07}} whileTap={{scale:0.93}} transition={tactileSpring} aria-label="Companion profile" onClick={()=>go(15)} className="hidden size-12 place-items-center rounded-full border-[1.5px] border-[#67f3ff99] bg-layer/70 shadow-[0_0_18px_-3px_rgba(82,235,255,0.7)] hover:border-[#b4f9ff] min-[365px]:grid"><Art name={`avatar-${state.companion.avatar}`} className="size-10 rounded-full"/></motion.button>
        </div>
      </div>
      <div aria-hidden="true" className="h-[1.5px] w-full opacity-90" style={{background:'var(--rim-gradient)'}}/>
    </header>
    <main ref={main} tabIndex={-1} className="mx-auto max-w-[1232px] px-4 pt-6 pb-36 outline-none sm:px-7 lg:pt-8">
      <AnimatePresence mode="wait">
      {id===16 ? (
        <motion.div key="home-16" variants={staggerList} initial="hidden" animate="show" exit={{opacity:0,y:-8,transition:{duration:0.18,ease:cozyEase}}}>
          <motion.div variants={staggerItem} className="mb-5 flex flex-wrap items-end justify-between gap-3 lg:mb-6">
            <div><div className="mb-2 flex items-center gap-2 text-sm font-extrabold tracking-[.14em] text-cyan"><Icon name="moon" size={22}/> YOUR LITTLE CORNER OF THE UNIVERSE</div><h1 className="font-display text-[38px] leading-[1.08] tracking-[-.035em] sm:text-[54px]">Welcome back, Jamie<span className="text-cyan">.</span></h1><p className="mt-2 text-sm text-muted sm:text-base">Make yourself at home. There’s no rush here.</p></div>
            <motion.button whileHover={{y:-2,scale:1.015}} whileTap={{scale:0.97}} transition={tactileSpring} onClick={()=>go(48)} className="sk-glass-interactive flex min-h-12 items-center gap-3 rounded-2xl px-4 text-left"><span className="text-cyan"><Icon name="calendar" size={24}/></span><span className="text-sm"><strong className="inline-flex items-baseline gap-1.5"><span className="text-xl font-extrabold tabular-nums text-cyan">{days}</span> Days Together</strong><span className="ml-2 hidden text-muted xl:inline">· Little moments add up</span></span></motion.button>
          </motion.div>
          <div className={`grid gap-5 ${immersive?'':'lg:grid-cols-[minmax(0,1fr)_312px]'}`}>
            <motion.section layout transition={{duration:0.42,ease:cozyEase}} variants={staggerItem} aria-label="Your sanctuary" className="relative isolate flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[28px] border-[1.5px] border-[#67f3ffaa] bg-[#0e1b38] p-4 text-[#f8f7fc] shadow-[0_0_32px_-6px_rgba(56,215,255,0.52),0_0_52px_-16px_rgba(139,92,246,0.45),0_22px_50px_-20px_rgba(4,9,24,0.92)] sm:min-h-[408px] sm:p-5">
              {settings.scene!=='Audio only'&&(
                <motion.div
                  className="absolute inset-0 -z-20"
                  animate={cinematic?{scale:[1,1.045,1],x:[0,-6,0]}:{scale:1,x:0}}
                  transition={cinematic?{duration:18,repeat:Infinity,ease:'easeInOut'}:{duration:0.4}}
                >
                  <Art name={journeys.find(j=>j.id===state.home)?.img??'cabin'} alt="A warm cabin at twilight, with Aria sitting beside a window overlooking the lake" className="size-full object-[64%_center]"/>
                </motion.div>
              )}
              <AmbientSparks active={cinematic} tone="sanctuary"/>
              <LightPass active={cinematic} duration={6.2} />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#100e22_0%,#131127c9_17%,transparent_62%),linear-gradient(115deg,#120f24a0,transparent_60%)]"/>
              <div className="flex items-start justify-between gap-2">
                <span className="flex items-center gap-2 rounded-full border border-[#67f3ff99] bg-[#0a1834de] px-3.5 py-1.5 text-xs font-bold tracking-[.07em] text-[#e8faff] shadow-[0_0_18px_-4px_rgba(82,235,255,0.65)] backdrop-blur-md">
                  <span className="relative flex size-2">
                    {cinematic&&<motion.span animate={{scale:[1,2.2,1],opacity:[0.8,0,0.8]}} transition={{duration:2.6,repeat:Infinity,ease:'easeInOut'}} className="absolute inset-0 rounded-full bg-[#67f3ff]"/>}
                    <span className="relative size-2 rounded-full bg-[#67f3ff] shadow-[0_0_8px_#67f3ff]"/>
                  </span>
                  YOUR SANCTUARY
                </span>
                <IconButton label={immersive?'Exit immersive mode':'Enter immersive mode'} name={immersive?'close':'expand'} pressed={immersive} onClick={()=>setImmersive(v=>!v)} className="!rounded-full !border-[#67f3ffaa] !bg-[#0a1834e6] !text-[#e8faff] shadow-[0_0_18px_-4px_rgba(82,235,255,0.65)] backdrop-blur-md"/>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="mb-1 text-sm font-bold text-[#9df6ff]">{settings.scene==='Audio only'?'Audio-only sanctuary':`${state.time} at ${state.home===23?'the Cabin':state.home===26?'the Bungalow':'the Lake'}`}</p>
                  <motion.button whileHover={{x:2}} transition={tactileSpring} className="min-h-11 text-left font-display text-[40px] leading-none tracking-tight sm:text-[48px]" onClick={()=>go(15)}>At home with {state.companion.name}<span className="text-[#67f3ff]">.</span></motion.button>
                  <p className="mt-1 max-w-[410px] text-sm text-[#eee8fc]">“I saved you the comfiest seat.”</p>
                </div>
                <div className="flex gap-2">
                  <IconButton label="Open voice controls" name="mic" onClick={()=>go(33)} className="!rounded-full !border-[#67f3ffaa] !bg-[#0a1834eb] !text-[#e8faff] shadow-[0_0_18px_-4px_rgba(82,235,255,0.65)] backdrop-blur-md"/>
                  <IconButton label={audio?'Turn ambience off':'Turn ambience on'} name={audio?'volume':'mute'} pressed={audio} onClick={()=>setAudio(v=>!v)} className="!rounded-full !border-[#67f3ffaa] !bg-[#0a1834eb] !text-[#e8faff] shadow-[0_0_18px_-4px_rgba(82,235,255,0.65)] backdrop-blur-md"/>
                </div>
              </div>
            </motion.section>
            <AnimatePresence initial={false}>
              {!immersive&&(
                <motion.section key="home-side" variants={staggerItem} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:16}} transition={{duration:0.32,ease:cozyEase}} aria-label="Together today" className="flex flex-col gap-3">
                  <motion.div whileHover={{y:-2}} transition={tactileSpring} className="sk-glass relative overflow-hidden rounded-[24px] p-4"><LightPass active={!settings.reduced} duration={5.6} delay={1.1} /><div className="flex items-start justify-between gap-2"><div><div className="mb-1.5 flex items-center gap-2 text-sm font-extrabold text-cyan"><Icon name="heart" size={22}/> DAILY CHECK-IN</div><h2 className="font-display text-[27px]">{state.moods[day()]?`Today feels ${state.moods[day()]}`:'How are you, really?'}</h2></div><LottieEmoji name={MOOD_LOTTIE[state.moods[day()]]??'mood-good'} size={52} trigger={state.moods[day()]?'loop':'hover'}/></div><p className="mt-1 text-sm text-muted">Take a little moment for yourself.</p><Button kind="primary" className="mt-3 w-full justify-between" onClick={()=>go(38)}>{state.moods[day()]?'View today’s check-in':'Check in'} <Icon name="arrow" size={22}/></Button></motion.div>
                  <div className="flex items-center justify-between gap-2"><h2 className="font-display text-xl">Together today</h2><motion.button type="button" title={activities?'Collapse activities':'Expand activities'} aria-label={activities?'Collapse activities':'Expand activities'} aria-pressed={activities} onClick={()=>setActivities(!activities)} whileTap={{scale:0.9}} className="grid size-12 shrink-0 place-items-center rounded-xl text-cyan hover:bg-layer/60"><motion.span animate={{rotate:activities?90:0}} transition={tactileSpring}><Icon name="chevron" size={24}/></motion.span></motion.button></div>
                  <AnimatePresence initial={false}>
                    {activities&&(
                      <motion.div key="activities-list" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.28,ease:cozyEase}} className="overflow-hidden">
                        <div className="grid gap-2 pt-0.5">{[[33,'Talk Together','A chat whenever you like','mic',''],[18,'Choose a Journey','Go somewhere beautiful','map','nav-map'],[31,'Quiet Together','Company without words','moon','relax-quiet']].map(([n,t,d,i,lot])=><Row key={n} title={String(t)} desc={String(d)} icon={String(i)} lottie={lot?lot as LottieEmojiName:undefined} onClick={()=>go(Number(n))}/>)}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
          <AnimatePresence initial={false}>
            {!immersive&&(
              <motion.section key="home-worlds" variants={staggerItem} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}} transition={{duration:0.32,ease:cozyEase}} className="mt-8">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2"><div><p className="mb-1 text-sm font-extrabold tracking-[.14em] text-cyan">KINDRED WORLDS</p><h2 className="font-display text-[33px] tracking-tight sm:text-[38px]">A little further from everyday</h2></div><Button kind="ghost" onClick={()=>go(19)}><LottieEmoji name="nav-map" size={26} trigger="hover"/>View Maps <Icon name="arrow" size={21}/></Button></div>
                <div className="grid gap-4 sm:grid-cols-3">{journeys.slice(0,3).map(j=>(
                  <motion.button key={j.id} whileHover={{y:-5,scale:1.01}} whileTap={{scale:0.985}} transition={tactileSpring} onClick={()=>{pick({destination:j.id});go(21)}} className="group relative isolate min-h-40 overflow-hidden rounded-[24px] border-[1.5px] border-[#67f3ff77] p-4 text-left text-white shadow-[0_0_24px_-8px_rgba(56,215,255,0.48),0_16px_34px_-16px_rgba(4,9,24,0.88)] transition-all hover:border-[#8af6ff] hover:shadow-[0_0_32px_-4px_rgba(82,235,255,0.75)] sm:min-h-44">
                    <Art name={j.img} className="absolute inset-0 -z-20 size-full transition-transform duration-500 ease-out group-hover:scale-108"/>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100d20] via-[#100d2052] to-transparent"/>
                    <div className="flex min-h-32 items-end justify-between gap-2">
                      <div><div className="text-xs font-extrabold tracking-wider text-[#9df6ff]">{j.meta}</div><div className="mt-1 font-display text-[28px]">{titles[j.id-1]}</div></div>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_25%,#46d8ff,#5b58ff_65%,#8c3aff)] shadow-[0_0_16px_rgba(82,235,255,0.72)] transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105"><Icon name="arrow" size={21}/></span>
                    </div>
                  </motion.button>
                ))}</div>
              </motion.section>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div key={`screen-${id}`} initial={{opacity:0,y:10,scale:0.994}} animate={{opacity:1,y:0,scale:1,transition:{duration:0.24,ease:cozyEase}}} exit={{opacity:0,y:-6,transition:{duration:0.15,ease:cozyEase}}} className="mx-auto max-w-[900px]">
          <div className="mb-5 flex items-center gap-3"><IconButton name="left" label="Go back" onClick={back}/><div><p className="text-sm font-extrabold tracking-[.1em] text-cyan">{future.includes(id)?'UNIVERSE PREVIEW · FUTURE':id<15?'YOUR FIRST KINDRED':'SOULKINDRED'}</p><h1 className="font-display text-[34px] leading-tight sm:text-[42px]">{titles[id-1]}</h1></div></div>
          <div className="pb-3"><Suspense fallback={<Card>Opening {titles[id-1]}…</Card>}>{id<=15?<Creator/>:id<=31||id>=55&&id<=60?<Worlds/>:id<=36?<Conversation/>:id<=47?<Wellness/>:id<=54||id>=67&&id<=73?<Collections/>:<Universe/>}</Suspense></div>
        </motion.div>
      )}
      </AnimatePresence>
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm text-muted"><p className="text-[18px] font-bold" style={{fontFamily:"'Maname', serif"}}>Calm. Caring. Connections.</p><button className="min-h-11 px-2 font-bold text-cyan hover:underline" onClick={()=>open('index')}>Prototype Index</button></footer>
    </main>
    <AnimatePresence>
      {showTabs&&(
        <BottomNav
          tabs={tabs}
          activeId={sectionFor(id)}
          onSelect={go}
          light={light}
          reduced={settings.reduced}
        />
      )}
    </AnimatePresence>
    <AnimatePresence>
      {notice&&(
        <motion.div
          key="toast"
          role="status"
          initial={{opacity:0,y:24,scale:0.94}}
          animate={{opacity:1,y:0,scale:1}}
          exit={{opacity:0,y:16,scale:0.95}}
          transition={tactileSpring}
          className="sk-glass-selected fixed inset-x-4 bottom-32 z-40 mx-auto max-w-md rounded-2xl p-3.5 text-sm font-bold text-ink"
        >
          {notice}
        </motion.div>
      )}
    </AnimatePresence>
    <AnimatePresence>
      {pending!==null&&(
        <Dialog key="pending-dialog" title="Discard your worry draft?" onClose={()=>setPending(null)}>
          <p className="mb-3 text-muted">This worry has not been saved.</p>
          <div className="flex flex-wrap gap-2"><Button onClick={()=>setPending(null)}>Stay</Button><Button kind="primary" onClick={()=>{setGuard(false);navigate(pending);setPending(null)}}>Discard and leave</Button></div>
        </Dialog>
      )}
      {overlay==='drawer'&&(
        <Dialog key="drawer" title="Explore SoulKindred" side onClose={()=>open('')}>
          <motion.div variants={drawerList} initial="hidden" animate="show" className="grid gap-2">
            {drawer.map(([n,label,icon3d])=>(
              <motion.div key={label} variants={drawerItem}>
                <Row title={label} icon3d={icon3d} selected={n!==0&&id===n&&label!=='Profile'} onClick={()=>n===0?open('notifications'):go(n)}/>
              </motion.div>
            ))}
            <motion.div variants={drawerItem}>
              <Row
                title={`Theme: ${settings.theme}`}
                desc="Tap to cycle Dark, Light, or System"
                icon3d={themeIcon}
                onClick={()=>prefs({theme:settings.theme==='Dark'?'Light':settings.theme==='Light'?'System':'Dark'})}
              />
            </motion.div>
          </motion.div>
        </Dialog>
      )}
      {overlay==='notifications'&&(
        <Dialog key="notifications" title="Notifications" onClose={()=>open('')}>
          <Card><p className="font-bold">You’re all caught up.</p><p className="mt-2 text-sm text-muted">There’s nothing you need to do right now.</p></Card>
        </Dialog>
      )}
      {overlay==='future'&&(
        <Dialog key="future" title="Universe Preview" onClose={()=>open('')}>
          <p className="mb-3 text-muted">Explore future features in a separate demo. Private chats and memories stay out of group experiences.</p>
          <div className="grid gap-2">{[61,66,58,59,74,76].map(n=><Row key={n} title={titles[n-1]} onClick={()=>go(n)}/>)}</div>
        </Dialog>
      )}
      {overlay==='index'&&(
        <Dialog key="index" title="Prototype Index" onClose={()=>open('')} wide>
          <div className="space-y-4"><p className="text-sm text-muted">80 screens and states. These demos reset on reload. Flow and edge-case shortcuts reset shared demo data.</p><div className="flex flex-wrap gap-2"><Button onClick={()=>open('gallery')}>Design system</Button><Button onClick={()=>open('future')}>Universe Preview</Button><Button onClick={reset}>Reset demo</Button></div><div className="grid gap-2 sm:grid-cols-2">{flows.map(([label,n,s])=><Row key={label} title={label} onClick={()=>start(n,s||'Normal')}/>)}</div><details><summary className="min-h-11 font-bold">Edge-case scenarios</summary><div className="grid gap-2 sm:grid-cols-2">{[['Permission denied',33],['Reconnecting',33],['Connection failed',33],['Allowance reached',33],['Generation failure',10],['Empty journal',44],['Insufficient Sparks',70],['Scene unavailable',22]].map(([s,n])=><Row key={s} title={String(s)} onClick={()=>{start(Number(n),String(s));if(s==='Empty journal')update(v=>({...v,entries:[]}));if(s==='Insufficient Sparks')update(v=>({...v,ledger:[]}))}}/>)}</div></details><details><summary className="min-h-11 font-bold">All 80 screens and states</summary><div className="grid gap-2 sm:grid-cols-2">{titles.map((t,i)=><Row key={t} title={`${i+1}. ${t}`} desc={future.includes(i+1)?'Future preview':undefined} onClick={()=>go(i+1)}/>)}</div></details></div>
        </Dialog>
      )}
      {overlay==='gallery'&&(
        <Dialog key="gallery" title="SoulKindred Design System" onClose={()=>open('')} wide>
          <div className="grid gap-4">
            <div className="flex flex-wrap gap-2">{(['Dark','Light','System'] as const).map(t=><Button key={t} kind={settings.theme===t?'primary':'secondary'} onClick={()=>prefs({theme:t})}>{t}</Button>)}</div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{[['Outer Cyan Glow','#5CEBFF'],['Midnight Sapphire','#0A142C'],['Indigo','#292449'],['Lavender','#A78BFA'],['Lilac','#DDD6FE'],['Calm Teal','#45B8BE'],['Warm Blush','#F49BE3'],['Golden Sparks','#EAC477'],['Moonlight','#F2FAFF']].map(([n,c])=><Card key={n}><div className="mb-2 h-8 rounded-lg border border-line" style={{background:c,boxShadow:n==='Outer Cyan Glow'?'0 0 16px #5CEBFF':undefined}}/><p className="text-sm font-bold">{n} · {c}</p></Card>)}</div>
            <Card>
              <h3 className="font-display text-2xl">3D Navigation Icons</h3>
              <p className="mt-1 mb-3 text-sm text-muted">Sculpted dimensional icons for the bottom tab bar and side drawer.</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {(['home','journal','chat','wellness','kindreds','creator','worlds','passport','rewards','boutique','notifications','subscription','profile','settings','help','theme-dark','theme-light','theme-system'] as Icon3DName[]).map(icon=>(
                  <motion.div key={icon} whileHover={{y:-3,scale:1.08}} transition={tactileSpring} className="grid justify-items-center gap-1 rounded-xl border border-line bg-layer/70 p-2 text-center">
                    <Icon3D name={icon} size={40}/>
                    <span className="text-xs font-bold text-muted">{icon}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl">Wellness & Mood Lottie Emojis</h3>
                  <p className="mt-1 text-sm text-muted">16 custom offline Lottie animations for moods, journal tags, and relaxation.</p>
                </div>
                <Button onClick={()=>setPlayGalleryLotties(p=>!p)}>{playGalleryLotties?'Pause all':'Play all'}</Button>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-4">
                {(Object.keys(LOTTIE_META) as LottieEmojiName[]).map(name=>(
                  <div key={name} className="sk-glass-interactive grid justify-items-center gap-1 rounded-2xl p-2.5 text-center">
                    <LottieEmoji name={name} size={48} trigger="hover" active={playGalleryLotties}/>
                    <span className="text-xs font-bold text-ink">{LOTTIE_META[name].label}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card><h3 className="font-display text-3xl">Fraunces display</h3><p className="text-muted">Manrope UI · 4/8/12/16/24/32 spacing · 44px targets.</p><div className="my-3 flex flex-wrap gap-2"><Button kind="primary" onClick={()=>toast('Primary action')}>Primary</Button><Button onClick={()=>toast('Secondary action')}>Secondary</Button><Button disabled>Disabled</Button><Button icon="help" onClick={()=>toast('Example error: try again.')}>Error example</Button></div><Row title="Selected card" selected onClick={()=>toast('This card is selected.')}/><Wave active/></Card>
            <Card><h3 className="font-bold">Native handoff</h3><p className="mt-1 text-sm text-muted">Expo / React Native targets a 390 × 844 canvas, with semantic themes, safe areas, scene fallbacks and explicit voice permissions. See docs/soulkindred-handoff.md in the project.</p></Card>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  </div></Context.Provider></MotionConfig>
}
