import { useEffect, useRef, useState } from 'react'
import { LottieLight, type LottieHandle } from 'lottie-react'
import { useReducedMotion } from 'framer-motion'
import { useApp } from './context'

export type LottieEmojiName =
  | 'mood-low'
  | 'mood-uneasy'
  | 'mood-okay'
  | 'mood-good'
  | 'mood-bright'
  | 'relax-breathing'
  | 'relax-body'
  | 'relax-grounding'
  | 'relax-bedtime'
  | 'relax-fire'
  | 'relax-quiet'
  | 'relax-gratitude'
  | 'journal-favorite'
  | 'tag-nature'
  | 'tag-peaceful'
  | 'spark-celebrate'
  | 'nav-bell'
  | 'nav-map'

export const MOOD_LOTTIE: Record<string, LottieEmojiName> = {
  Low: 'mood-low',
  Uneasy: 'mood-uneasy',
  Okay: 'mood-okay',
  Good: 'mood-good',
  Bright: 'mood-bright',
}

export const JOURNAL_TAGS: { id: string; lottie: LottieEmojiName }[] = [
  { id: 'Grateful', lottie: 'relax-gratitude' },
  { id: 'Peaceful', lottie: 'tag-peaceful' },
  { id: 'Nature', lottie: 'tag-nature' },
  { id: 'Rested', lottie: 'relax-bedtime' },
]

export const LOTTIE_META: Record<
  LottieEmojiName,
  { label: string; category: 'Mood' | 'Relaxation' | 'Journal & Rewards'; heroFrame: number; speed: number }
> = {
  'mood-low': { label: 'Low', category: 'Mood', heroFrame: 22, speed: 0.85 },
  'mood-uneasy': { label: 'Uneasy', category: 'Mood', heroFrame: 18, speed: 0.85 },
  'mood-okay': { label: 'Okay', category: 'Mood', heroFrame: 15, speed: 0.9 },
  'mood-good': { label: 'Good', category: 'Mood', heroFrame: 22, speed: 0.95 },
  'mood-bright': { label: 'Bright', category: 'Mood', heroFrame: 24, speed: 0.95 },
  'relax-breathing': { label: 'Breathing', category: 'Relaxation', heroFrame: 28, speed: 0.45 },
  'relax-body': { label: 'Relaxation', category: 'Relaxation', heroFrame: 20, speed: 0.75 },
  'relax-grounding': { label: 'Grounding', category: 'Relaxation', heroFrame: 26, speed: 0.85 },
  'relax-bedtime': { label: 'Wind-down', category: 'Relaxation', heroFrame: 18, speed: 0.7 },
  'relax-fire': { label: 'Worry Fire', category: 'Relaxation', heroFrame: 24, speed: 1.0 },
  'relax-quiet': { label: 'Quiet Time', category: 'Relaxation', heroFrame: 32, speed: 0.8 },
  'relax-gratitude': { label: 'Gratitude', category: 'Relaxation', heroFrame: 24, speed: 0.9 },
  'journal-favorite': { label: 'Favorite', category: 'Journal & Rewards', heroFrame: 22, speed: 1.0 },
  'tag-nature': { label: 'Nature', category: 'Journal & Rewards', heroFrame: 18, speed: 0.85 },
  'tag-peaceful': { label: 'Peaceful', category: 'Journal & Rewards', heroFrame: 20, speed: 0.8 },
  'spark-celebrate': { label: 'Sparks', category: 'Journal & Rewards', heroFrame: 22, speed: 0.9 },
  'nav-bell': { label: 'Notifications', category: 'Journal & Rewards', heroFrame: 0, speed: 1.0 },
  'nav-map': { label: 'Map', category: 'Journal & Rewards', heroFrame: 22, speed: 0.9 },
}

const loaders: Record<LottieEmojiName, () => Promise<{ default: object }>> = {
  'mood-low': () => import('./lottie/mood-low.json'),
  'mood-uneasy': () => import('./lottie/mood-uneasy.json'),
  'mood-okay': () => import('./lottie/mood-okay.json'),
  'mood-good': () => import('./lottie/mood-good.json'),
  'mood-bright': () => import('./lottie/mood-bright.json'),
  'relax-breathing': () => import('./lottie/relax-breathing.json'),
  'relax-body': () => import('./lottie/relax-body.json'),
  'relax-grounding': () => import('./lottie/relax-grounding.json'),
  'relax-bedtime': () => import('./lottie/relax-bedtime.json'),
  'relax-fire': () => import('./lottie/relax-fire.json'),
  'relax-quiet': () => import('./lottie/relax-quiet.json'),
  'relax-gratitude': () => import('./lottie/relax-gratitude.json'),
  'journal-favorite': () => import('./lottie/journal-favorite.json'),
  'tag-nature': () => import('./lottie/tag-nature.json'),
  'tag-peaceful': () => import('./lottie/tag-peaceful.json'),
  'spark-celebrate': () => import('./lottie/spark-celebrate.json'),
  'nav-bell': () => import('./lottie/nav-bell.json'),
  'nav-map': () => import('./lottie/nav-map.json'),
}

const cache = new Map<LottieEmojiName, object>()

export function LottieEmoji({
  name,
  size = 40,
  trigger = 'active',
  active = false,
  speed,
  playKey = 0,
  className = '',
}: {
  name: LottieEmojiName
  size?: number
  trigger?: 'loop' | 'hover' | 'active' | 'once'
  active?: boolean
  speed?: number
  playKey?: number
  className?: string
}) {
  const app = useApp()
  const prefersReduced = useReducedMotion()
  const staticMode = Boolean(prefersReduced || app?.settings.reduced || app?.settings.scene === 'Static')
  const [data, setData] = useState<object | null>(() => cache.get(name) ?? null)
  const [hovered, setHovered] = useState(false)
  const [ready, setReady] = useState(false)
  const ref = useRef<LottieHandle>(null)
  const meta = LOTTIE_META[name]

  useEffect(() => {
    let alive = true
    const cached = cache.get(name)
    if (cached) {
      setData(cached)
      return
    }
    setReady(false)
    void loaders[name]().then((mod) => {
      cache.set(name, mod.default)
      if (alive) setData(mod.default)
    })
    return () => {
      alive = false
    }
  }, [name])

  const shouldPlay =
    !staticMode &&
    (trigger === 'loop' ||
      (trigger === 'active' && active) ||
      (trigger === 'hover' && (hovered || active)) ||
      (trigger === 'once' && (active || playKey > 0)))

  useEffect(() => {
    const inst = ref.current
    if (!inst || !data || !ready) return
    if (staticMode) {
      inst.pause()
      inst.seek(meta.heroFrame)
      return
    }
    if (trigger === 'once') {
      if (active || playKey > 0) {
        inst.seek(0)
        inst.play()
      } else {
        inst.pause()
        inst.seek(meta.heroFrame)
      }
      return
    }
    if (shouldPlay) {
      inst.play()
    } else {
      inst.pause()
      inst.seek(meta.heroFrame)
    }
  }, [data, ready, staticMode, shouldPlay, trigger, active, playKey, meta.heroFrame])

  return (
    <span
      aria-hidden="true"
      onMouseEnter={trigger === 'hover' ? () => setHovered(true) : undefined}
      onMouseLeave={trigger === 'hover' ? () => setHovered(false) : undefined}
      className={`inline-grid shrink-0 place-items-center overflow-visible ${className}`}
      style={{ width: size, height: size }}
    >
      {data ? (
        <LottieLight
          as="span"
          lottieRef={ref}
          src={data}
          loop={trigger !== 'once'}
          speed={speed ?? meta.speed}
          autoplay={shouldPlay}
          subscriptions={{ ready: () => setReady(true) }}
          style={{ width: size, height: size }}
          className="block drop-shadow-[0_4px_10px_rgba(12,18,48,0.45)]"
        />
      ) : (
        <span
          className="rounded-full bg-gradient-to-br from-[#5cebff66] to-[#a78bfa66]"
          style={{ width: Math.round(size * 0.65), height: Math.round(size * 0.65) }}
        />
      )}
    </span>
  )
}
