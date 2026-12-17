import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from './context'
import { JOURNAL_TAGS, LottieEmoji, MOOD_LOTTIE, type LottieEmojiName } from './LottieEmoji'
import { AmbientSparks, cozyEase, LightPass, tactileSpring } from './motion'
import { activity, courses, day, moods, type Entry } from './prototype'
import { Art, Button, Card, Dialog, Field, Row } from './ui'
import { speakSample, stopSample } from './creator'

export function downloadJournal(entries:Entry[]){
  const file=new Blob([JSON.stringify(entries,null,2)],{type:'application/json'})
  const url=URL.createObjectURL(file);const a=document.createElement('a');a.href=url;a.download='soulkindred-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500)
}
const wellnessTiles:[number,string,string,LottieEmojiName][]=[
  [38,'Daily Mood Check-in','Notice how today feels.','mood-good'],
  [39,'Guided Breathing','A moment to slow down.','relax-breathing'],
  [40,'Grounding','Gently return to the present.','relax-grounding'],
  [25,'Worry Fire','Let go of what you choose.','relax-fire'],
  [41,'Bedtime Wind-down','Make room for rest.','relax-bedtime'],
  [31,'Quiet Together','Companionship, without pressure.','relax-quiet'],
  [42,'Kindred Life Journeys','Small steps at your pace.','spark-celebrate'],
  [43,'Wellness Insights','Optional patterns from your own check-ins.','mood-bright'],
]
const ground=['Notice five things you can see.','Notice four things you can feel.','Notice three sounds nearby.','Notice two scents or imagine a favorite one.','Notice a taste, or take a small sip of water.']
export function Wellness(){
  const {id,go,state,update,select,pick,settings,toast}=useApp()
  const entry=state.entries.find(e=>e.id===select.entry)
  const [title,setTitle]=useState(id===46?entry?.title??'':''),[text,setText]=useState(id===46?entry?.text??'':'')
  const [mood,setMood]=useState(id===38?state.moods[day()]??'':id===46?entry?.mood??'':''),[modal,setModal]=useState(''),[editing,setEditing]=useState(false)
  const [tags,setTags]=useState<string[]>(id===46?entry?.tags??[]:[]),[favBurst,setFavBurst]=useState(0)
  const [filter,setFilter]=useState('All'),[date,setDate]=useState(''),[seconds,setSeconds]=useState(0),[running,setRunning]=useState(false),[step,setStep]=useState(0)
  const [albumIndex,setAlbumIndex]=useState(0),[tool,setTool]=useState(''),[goal,setGoal]=useState('')
  useEffect(()=>{if(!running)return;const t=setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(t)},[running])
  useEffect(()=>()=>stopSample(),[])
  const complete=(label:string,next=37)=>{update(s=>activity(s,`well-${label}-${day()}`,label));toast('Moment complete.');go(next)}
  const toggleTag=(tag:string)=>setTags(curr=>curr.includes(tag)?curr.filter(t=>t!==tag):[...curr,tag])
  const moodChoices=(
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5" role="group" aria-label="Choose a mood">
      {moods.map(m=>{
        const active=mood===m
        return (
          <motion.button
            key={m}
            type="button"
            aria-pressed={active}
            onClick={()=>setMood(m)}
            whileHover={{y:-3,scale:1.03}}
            whileTap={{scale:0.95}}
            transition={tactileSpring}
            className={`flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl p-3 text-sm font-extrabold ${active?'sk-glass-selected text-cyan':'sk-glass-interactive text-ink'}`}
          >
            <LottieEmoji name={MOOD_LOTTIE[m]} size={54} trigger="hover" active={active}/>
            <span>{m}</span>
          </motion.button>
        )
      })}
    </div>
  )
  const tagChoices=(
    <div className="grid gap-2">
      <p className="text-sm font-bold">Reflection tags (optional)</p>
      <div className="flex flex-wrap gap-2">
        {JOURNAL_TAGS.map(t=>{
          const active=tags.includes(t.id)
          return (
            <motion.button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={()=>toggleTag(t.id)}
              whileHover={{y:-1.5,scale:1.03}}
              whileTap={{scale:0.95}}
              transition={tactileSpring}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold ${active?'sk-glass-selected text-cyan':'sk-glass-interactive text-ink'}`}
            >
              <LottieEmoji name={t.lottie} size={28} trigger="hover" active={active}/>
              {t.id}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
  const todayMood=state.moods[day()]
  if(id===37)return <div className="grid gap-4"><div className="relative isolate min-h-44 overflow-hidden rounded-[28px] border-[1.5px] border-[#67f3ff99] p-6 text-white shadow-[0_0_30px_-6px_rgba(56,215,255,0.5)]"><Art name="lake" className="absolute inset-0 -z-20 size-full"/><LightPass active={settings.scene==='Cinematic'&&!settings.reduced} /><AmbientSparks active={settings.scene==='Cinematic'&&!settings.reduced} tone="water"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08132af0] to-[#08132a52]"/><h2 className="font-display text-4xl">Take what you need.</h2><p className="mt-2 max-w-md">Gentle tools for everyday moments, not a substitute for professional care.</p></div><div className="grid gap-2.5 sm:grid-cols-2">{wellnessTiles.map(([n,t,d,lot])=><Row key={n} title={t} desc={n===38&&todayMood?`Logged today: ${todayMood}`:d} lottie={n===38&&todayMood?MOOD_LOTTIE[todayMood]:lot} onClick={()=>{setTool('');go(n)}}/>)}<Row title="Body relaxation" desc="Let your shoulders soften, if comfortable." lottie="relax-body" onClick={()=>{pick({course:'Body relaxation'});go(39)}}/><Row title="Gratitude reflection" desc="Make a little space for something good." lottie="relax-gratitude" onClick={()=>go(45)}/></div><Card><Field label="A small personal goal" value={goal} set={setGoal} placeholder="Make time for a short walk"/><Button className="mt-2" disabled={!goal.trim()} onClick={()=>{update(s=>activity(s,`goal-${day()}`,'Personal goal set'));toast('Goal noted for this visit.')}}>Set intention</Button></Card><Button icon="help" onClick={()=>go(80)}>Get free help</Button></div>
  if(id===38)return <Card className="grid gap-4"><h2 className="font-display text-2xl">How does today feel?</h2><p className="text-muted">There are no right answers. You can skip this any time.</p>{moodChoices}<Field label="Private note (optional, not saved unless added to Journal)" value={text} set={setText} area/><div className="flex flex-wrap gap-2"><Button kind="primary" disabled={!mood} onClick={()=>{const grantToday=!state.moods[day()];update(s=>activity({...s,moods:{...s.moods,[day()]:mood}},`mood-${day()}`,'Daily check-in',10));toast(grantToday?'Check-in saved · +10 Sparks':'Today’s check-in updated');go(49)}}>Save check-in</Button><Button onClick={()=>go(37)}>Skip</Button></div></Card>
  if(id===39||id===40||id===41){
    const label=id===39&&select.course==='Body relaxation'?'Body relaxation':id===39?'Guided breathing':id===40?'Grounding':'Bedtime wind-down'
    const instruction=id===40?ground[step]:id===41?'Let the day end at its own pace. Find a position that feels comfortable.':label==='Body relaxation'?'Gently notice and relax one area of the body at a time.':seconds%8<4?'Breathe in gently':'Let your breath out slowly'
    const inhaling=running&&id===39&&seconds%8<4
    const exerciseLottie:LottieEmojiName=id===41?'relax-bedtime':id===40?'relax-grounding':label==='Body relaxation'?'relax-body':'relax-breathing'
    return <Card className="grid justify-items-center gap-4 text-center">
      <div className="relative my-3 grid size-48 place-items-center">
        <motion.span aria-hidden="true" animate={!settings.reduced&&running&&id===39?{scale:inhaling?1.4:0.9,opacity:inhaling?0.7:0.25}:!settings.reduced&&id===41?{scale:[1,1.14,1],opacity:[0.3,0.55,0.3]}:{scale:1,opacity:0.35}} transition={id===41?{duration:6,repeat:Infinity,ease:'easeInOut'}:{duration:3.8,ease:'easeInOut'}} className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(92,245,255,0.85),rgba(114,88,255,0.7)_58%,rgba(236,72,249,0.65))] blur-xl"/>
        <motion.div animate={!settings.reduced&&running&&id===39?{scale:inhaling?1.16:0.92}:{scale:1}} transition={{duration:3.8,ease:'easeInOut'}} className="relative grid size-40 place-items-center rounded-full border-2 border-white/95 bg-[radial-gradient(circle_at_28%_22%,rgba(146,252,255,0.35)_0%,rgba(51,200,255,0.28)_30%,rgba(91,88,255,0.52)_68%,rgba(140,58,255,0.72)_100%)] shadow-[0_0_28px_rgba(82,235,255,0.82),0_6px_28px_rgba(168,85,247,0.75),inset_0_2px_6px_rgba(255,255,255,0.85)] backdrop-blur-md">
          <LottieEmoji
            name={exerciseLottie}
            size={126}
            trigger={id===40?'once':'active'}
            active={id===40?true:running}
            playKey={id===40?step+1:0}
            speed={id===39&&label==='Guided breathing'?0.375:undefined}
          />
        </motion.div>
      </div>
      <h2 className="font-display text-3xl">{label}</h2>
      <AnimatePresence mode="wait"><motion.p key={instruction} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:0.25,ease:cozyEase}} role="status" className="max-w-md text-muted">{instruction}</motion.p></AnimatePresence>
      {id===40?<><p><strong className="text-xl font-extrabold tabular-nums text-cyan">Step {step+1} of 5</strong> · go at your pace</p><Button onClick={()=>step===4?complete(label):setStep(step+1)}>{step===4?'Finish':'Next step'}</Button></>:<><p><strong className="text-2xl font-extrabold tabular-nums text-cyan">{seconds}s</strong> elapsed · no target required</p><Button kind="primary" onClick={()=>setRunning(!running)}>{running?'Pause':'Start'}</Button></>}
      <div className="flex flex-wrap justify-center gap-2"><Button icon="play" onClick={()=>{if(!speakSample('Find a position that feels comfortable. You can stop or rest whenever you want.'))toast('Guidance transcript is shown above.')}}>Play sample guidance</Button><Button onClick={()=>complete(label)}>Finish</Button><Button onClick={()=>go(37)}>Exit</Button></div>
    </Card>
  }
  if(id===42){const courseLotties:LottieEmojiName[]=['spark-celebrate','relax-gratitude','relax-breathing','mood-bright','tag-nature','tag-peaceful'];return <div className="grid gap-3">{courses.map((c,i)=><Row key={c} lottie={courseLotties[i%courseLotties.length]} title={c} desc="Self-paced · Preview a first activity" selected={tool===c} onClick={()=>{setTool(c);setStep(0)}}/>)}{tool&&<Card><h2 className="font-display text-2xl">{tool}</h2><p className="my-2 text-muted">{['Notice something ordinary that made today a little easier.','Make time for a small thing you enjoy.','Reflect on what felt possible, without judgment.'][step]}</p><Button onClick={()=>{update(s=>activity(s,`course-${tool}-${step}`,`Life Journey: ${tool}`));setStep((step+1)%3);toast('Step marked complete.')}}>Complete this step</Button></Card>}</div>}
  if(id===43){const data=Object.entries(state.moods).sort().slice(-7);return <Card className="grid gap-4"><p className="text-muted">Your own check-ins, not a diagnosis or score.</p>{data.length<2?<div className="grid justify-items-center gap-2 py-4 text-center"><LottieEmoji name="tag-peaceful" size={76} trigger="loop"/><p>There aren’t enough check-ins to show a pattern yet.</p></div>:<div className="grid gap-2.5">{data.map(([d,m],idx)=><div key={d} className="flex items-center gap-3"><span className="w-28 shrink-0 text-sm">{d}</span><LottieEmoji name={MOOD_LOTTIE[m]??'mood-okay'} size={36} trigger="hover"/><motion.div initial={{width:0}} animate={{width:`${(moods.indexOf(m)+1)*10}%`}} transition={{duration:0.55,delay:idx*0.06,ease:cozyEase}} className="h-3 rounded-full bg-gradient-to-r from-[#5cebff] via-[#60a5fa] to-[#c084fc] shadow-[0_0_12px_rgba(92,235,255,0.6)]"/><strong className="text-sm">{m}</strong></div>)}</div>}<p className="text-sm text-muted">{state.records.filter(r=>r.date>=day(-6)).length} recorded moments in the last seven days.</p><Button onClick={()=>go(37)}>Back to Wellness</Button></Card>}
  if(id===44){const shown=state.entries.filter(e=>(!date||e.date===date)&&(filter==='All'||filter==='Favorites'&&e.favorite||e.mood===filter)&&`${e.title} ${e.text} ${(e.tags??[]).join(' ')}`.toLowerCase().includes(text.toLowerCase()));return <div className="grid gap-4"><Card className="grid gap-3"><div className="flex flex-wrap gap-2"><Button kind="primary" icon="plus" onClick={()=>go(45)}>Create entry</Button><Button icon="camera" onClick={()=>go(47)}>Memory Album</Button><Button onClick={()=>setModal('export')}>Export</Button></div><Field label="Search entries" value={text} set={setText}/><div className="flex w-full flex-col gap-2">{['All','Favorites',...moods].map(m=><Button key={m} kind={filter===m?'primary':'secondary'} className="w-full" onClick={()=>setFilter(m)}>{MOOD_LOTTIE[m]?<LottieEmoji name={MOOD_LOTTIE[m]} size={26} trigger="active" active={filter===m}/>:m==='Favorites'?<LottieEmoji name="journal-favorite" size={26} trigger="active" active={filter===m}/>:null}{m}</Button>)}</div><label className="grid gap-2 text-sm font-bold">Calendar filter<input className="min-h-11 w-fit rounded-xl border-[1.5px] border-line bg-[var(--input-bg)] px-3 focus:border-cyan" type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></Card>{shown.length?shown.map(e=><Row key={e.id} lottie={MOOD_LOTTIE[e.mood]??(e.favorite?'journal-favorite':'tag-peaceful')} title={e.title} desc={`${e.date}${e.mood?` · ${e.mood}`:''}${e.tags?.length?` · ${e.tags.join(', ')}`:''}`} onClick={()=>{pick({entry:e.id});go(46)}}/>):<Card className="grid justify-items-center gap-2 py-6 text-center"><LottieEmoji name="tag-peaceful" size={76} trigger="loop"/><p>No entries match. Try a different filter or create a private entry.</p></Card>}{modal&&<Dialog title="Export your journal?" onClose={()=>setModal('')}><p className="mb-3 text-muted">Download a local JSON file. It excludes chat and AI memories.</p><Button onClick={()=>{downloadJournal(state.entries);setModal('')}}>Download journal</Button></Dialog>}</div>}
  if(id===45||id===46){
    if(id===46&&!entry)return <Card><p>No entry selected.</p><Button className="mt-3" onClick={()=>go(44)}>Open Journal</Button></Card>
    const save=()=>{const v={id:entry&&id===46?entry.id:Date.now(),date:entry&&id===46?entry.date:day(),title:title.trim()||'Untitled moment',text:text.trim(),mood,tags,favorite:id===46?entry?.favorite:false};update(s=>({...s,entries:id===46?s.entries.map(e=>e.id===v.id?v:e):[v,...s.entries]}));pick({entry:v.id});toast('Private entry saved.');if(id===46)setEditing(false);else go(46)}
    return <Card className="grid gap-4">{id===45||editing?<><p className="text-muted">Private by default. Nothing is uploaded in this demo.</p><Field label="Entry title" value={title} set={setTitle}/><Field label="Your reflection" value={text} set={setText} area placeholder="What made a little difference today?"/>{moodChoices}{tagChoices}<div className="flex flex-wrap gap-2"><Button onClick={()=>{setText(t=>`${t}${t?'\n\n':''}One small thing I’m grateful for is…`);if(!tags.includes('Grateful'))setTags(curr=>[...curr,'Grateful'])}}><LottieEmoji name="relax-gratitude" size={26} trigger="hover"/> Add gratitude prompt</Button><Button icon="mic" onClick={()=>setModal('mic')}>Demo voice input</Button><Button kind="primary" disabled={!text.trim()} onClick={save}>Save private entry</Button></div></>:<><div className="flex flex-wrap items-center gap-3">{entry?.mood&&MOOD_LOTTIE[entry.mood]&&<LottieEmoji name={MOOD_LOTTIE[entry.mood]} size={56} trigger="loop"/>}<div><p className="text-sm text-muted">{entry?.date} · {entry?.mood||'No mood selected'} · Private</p><h2 className="font-display text-3xl">{entry?.title}</h2></div></div>{!!entry?.tags?.length&&<div className="flex flex-wrap gap-2">{entry.tags.map(t=>{const meta=JOURNAL_TAGS.find(x=>x.id===t);return <span key={t} className="sk-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold text-cyan">{meta&&<LottieEmoji name={meta.lottie} size={24} trigger="hover"/>}{t}</span>})}</div>}<p className="whitespace-pre-wrap break-words">{entry?.text}</p><div className="flex flex-wrap gap-2"><Button onClick={()=>setEditing(true)}>Edit</Button><Button onClick={()=>{if(!entry?.favorite)setFavBurst(k=>k+1);update(s=>({...s,entries:s.entries.map(e=>e.id===entry?.id?{...e,favorite:!e.favorite}:e)}))}}><LottieEmoji name="journal-favorite" size={26} trigger="once" active={Boolean(entry?.favorite)} playKey={favBurst}/>{entry?.favorite?'Favorited':'Favorite'}</Button><Button onClick={()=>setModal('export')}>Export entry</Button><Button onClick={()=>setModal('delete')}>Delete</Button></div></>}{modal&&<Dialog title={modal==='mic'?'Demo voice permission':modal==='delete'?'Delete this entry?':'Export this entry?'} onClose={()=>setModal('')}><p className="mb-3 text-muted">{modal==='mic'?'No recording occurs. Allow to insert a sample transcription.':modal==='delete'?'The entry will be removed from this session.':'This creates a local file with this entry only.'}</p><Button kind="primary" onClick={()=>{if(modal==='mic')setText(t=>`${t}${t?' ':''}I noticed the moon on my walk home.`);else if(modal==='export'&&entry)downloadJournal([entry]);else{update(s=>({...s,entries:s.entries.filter(e=>e.id!==entry?.id)}));go(44)}setModal('')}}>{modal==='mic'?'Allow demo input':modal==='delete'?'Confirm delete':'Download entry'}</Button></Dialog>}</Card>
  }
  return <div className="grid gap-3 sm:grid-cols-2">{!state.album.length&&<Card><p>No keepsakes yet. Collect a postcard on a journey.</p><Button className="mt-3" onClick={()=>go(18)}>Find a journey</Button></Card>}{state.album.map((a,i)=><Card key={a.title}><Art name={a.img} className="mb-3 h-32 w-full rounded-xl"/><h2 className="font-display text-2xl">{a.title}</h2><p className="my-2 break-words text-muted">{a.caption||'No caption yet.'}</p><Button onClick={()=>{setAlbumIndex(i);setText(a.caption);setModal('caption')}}>Edit caption</Button></Card>)}{modal&&<Dialog title="Edit keepsake caption" onClose={()=>setModal('')}><Field label="Caption" value={text} set={setText}/><Button className="mt-3" onClick={()=>{update(s=>({...s,album:s.album.map((a,i)=>i===albumIndex?{...a,caption:text}:a)}));setModal('')}}>Save caption</Button></Dialog>}</div>
}
