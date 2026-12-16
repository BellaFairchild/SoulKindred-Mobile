export const titles = [
  'Splash', 'Welcome', '18+ Age Confirmation', 'Sign Up', 'Email Verification', 'Login', 'Forgot Password',
  'Choose Appearance', 'Custom Avatar Generation', 'Avatar Generation Progress', 'Choose Inworld Voice', 'Choose Personality', 'Name and Memory Preferences', 'Meet Your Kindred', 'Companion Profile',
  'Immersive Home', 'Side Navigation Drawer', 'Choose a Journey', 'Kindred Worlds Map', 'World Collection Details', 'Destination Details', 'Scene Loading', 'Companion Cabin', 'Reflection Lake', 'Worry Fire', 'Beach Bungalow', 'Sandy Beach Walk', 'Rollerblading', 'Body Surfing', 'Parasailing', 'Quiet Together',
  'Text Chat', 'Live Voice Conversation', 'Conversation History', 'What I Remember About You', 'Memory Preferences', 'Wellness Dashboard', 'Daily Mood Check-in', 'Guided Breathing', 'Grounding Exercise', 'Bedtime Wind-down', 'Kindred Life Journeys', 'Wellness Insights', 'Journal Dashboard', 'New Journal Entry', 'Journal Entry Details', 'Memory Album',
  'Days Together', 'Daily Rituals', 'Kindred Sparks Wallet', 'Milestone Collection', 'Journey Passport', 'Journey Stamp Details', 'Rest Mode', 'My Kindred Home', 'Home Decoration Editor', 'Environment Atmosphere Settings', 'Kindred Garden', 'Virtual Pets', 'Memory Wall',
  'My Kindred Circle', 'Create Another Kindred', 'Select Journey Participants', 'Group Hangout', 'Group Voice Conversation', 'Private Friend Invitations', 'Kindred Boutique', 'Product Collection', 'Product Details', 'Rewards Redemption', 'My Inventory', 'Subscription Comparison', 'Manage Subscription and Voice Usage', 'Kindred Studio', 'Upload and Publish Asset', 'AI World Builder', 'My Worlds', 'Settings and Accessibility', 'Privacy and Account Controls', 'Get Help',
] as const

export const future = [58,59,61,62,63,64,65,66,74,75,76,77]
export const voices = [['Serenity','Gentle feminine voice'],['Sunny','Cheerful feminine voice'],['Sage','Calm masculine voice'],['Ember','Warm masculine voice']]
export const personalities = [['Best Friend','Warm, friendly and supportive'],['Gentle Soul','Calm, compassionate and patient'],['Playful Spirit','Funny, creative and cheerful'],['Wise Guide','Thoughtful, encouraging and reflective']]
export const regions = ['Woodland Retreat','Tropical Escape','Alpine Adventure','Serenity Valley','City Connections','Celestial Worlds']
export const journeys = [
  { id: 24, img:'lake', group:0, meta:'STILL WATER · REFLECTION', desc:'Skip a stone, watch the ripples, or simply take in the view.' },
  { id: 25, img:'fire', group:0, meta:'FIRESIDE · LETTING GO', desc:'A quiet fireside ritual to give a worry a little less room.' },
  { id: 27, img:'beach', group:1, meta:'OCEAN AIR · EXPLORATION', desc:'Follow the shoreline at your own pace and take a postcard home.' },
  { id: 23, img:'cabin', group:0, meta:'WOODLAND · SANCTUARY', desc:'A warm seat and a familiar view, any time you need them.' },
  { id: 26, img:'beach', group:1, meta:'TROPICAL · SANCTUARY', desc:'Soft light and the sound of waves just outside the door.' },
  { id: 28, img:'beach', group:1, meta:'TROPICAL · PREMIUM', desc:'Take a leisurely roll along the waterfront boardwalk.' },
  { id: 29, img:'beach', group:1, meta:'TROPICAL · PREMIUM', desc:'Float out on gentle swells with your companion nearby.' },
  { id: 30, img:'beach', group:1, meta:'TROPICAL · PREMIUM', desc:'See the coast from above, with an optional still view.' },
  { id: 31, img:'moon', group:0, meta:'STILLNESS · REST', desc:'Share a moment that doesn’t need words.' },
]
export const rituals = ['Say Hello','Mindful Moment','Reflect and Release','Journey Together','A Little Gratitude','Quiet Together']
export const courses = ['7 Days of Little Moments','14 Days of Gratitude','Finding Your Calm','Creative Confidence','Reconnecting With Nature','Building Healthy Habits']
export const moods = ['Low','Uneasy','Okay','Good','Bright']
export const milestones = [1,3,7,14,30,60,90,180,365]
export const categories = ['Journey Packs','Home Decorations','Kindred Styles','Avatar and Voice','Sparks Rewards','My Collections']
export const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate()+offset); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
export const flows: [string,number,string][] = [
 ['A · First Kindred',2,''],['B · Daily connection',16,''],['C · Calm journey',18,''],['D · Worry release',25,''],['E · Real-time voice',33,''],['F · Home customization',55,''],['G · Group adventure',61,''],['H · Boutique purchase',67,''],['I · Memory management',35,''],['J · World creation',74,''],
]
export type Entry = { id: number; date: string; title: string; text: string; mood: string; tags?: string[]; favorite?: boolean }
export type Companion = { name: string; avatar: number; voice: number; persona: number }
export const initialCompanion: Companion = { name:'Aria', avatar:0, voice:0, persona:1 }
export function seed() {
  return {
    companion: initialCompanion, records: Array.from({length:7},(_,i)=>({key:`seed-${i}`,date:day(-i-1)})),
    ledger:[{key:'opening',label:'Opening demo balance',value:120,date:day(-7)}],
    moods: {[day(-1)]:'Good',[day(-2)]:'Okay',[day(-3)]:'Bright'} as Record<string,string>,
    entries:[{id:1,date:day(-1),title:'A little more room',text:'I took the scenic route home and let myself notice the light in the trees.',mood:'Good',tags:['Nature','Peaceful'],favorite:true}] as Entry[],
    memories:[{id:1,text:'You like slow mornings and the sound of rain.',pinned:true},{id:2,text:'A walk outdoors helps you feel grounded.',pinned:false}],
    allow:false,paused:false,rest:false,
    stamps:[] as number[], album:[] as {title:string;img:string;caption:string}[],
    owned:[] as string[], plan:'Free', decor:'Amber lamp', home:23, weather:'Clear', time:'Twilight', wall:'',
    circle:[initialCompanion,{name:'Nova',avatar:1,voice:1,persona:2},{name:'Sage',avatar:2,voice:2,persona:3}],
    worlds:[] as {name:string;style:string}[],
    history:[] as {id:number;date:string;messages:{text:string;mine:boolean}[]}[],
    chat:[{text:'Hey, I’m glad you’re here. Would you like to talk about your day, or just sit together for a while?',mine:false}] as {text:string;mine:boolean}[],
  }
}
export type State = ReturnType<typeof seed>
export function grant(s:State,key:string,label:string,value:number):State {
  if(s.ledger.some(t=>t.key===key)) return s
  return {...s,ledger:[...s.ledger,{key,label,value,date:day()}]}
}
export function activity(s:State,key:string,label:string,value=0):State {
  if(s.records.some(r=>r.key===key)) return s
  return grant({...s,records:[...s.records,{key,date:day()}]},key,label,value)
}
export function streak(records:State['records']) {
  const days = new Set(records.map(r=>r.date))
  let n=days.has(day())?0:1, total=0
  while(days.has(day(-n))){n++;total++}
  return total
}
