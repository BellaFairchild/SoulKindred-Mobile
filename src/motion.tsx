import { motion, useReducedMotion, type Variants } from 'framer-motion'

export const cozyEase = [0.22, 1, 0.36, 1] as const
export const cozySpring = { type: 'spring' as const, stiffness: 320, damping: 28, mass: 0.9 }
export const tactileSpring = { type: 'spring' as const, stiffness: 460, damping: 26 }

export const staggerList: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.045, delayChildren: 0.02 },
  },
}

export const drawerList: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.032, delayChildren: 0.06 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: cozyEase },
  },
}

export const drawerItem: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 380, damping: 28 },
  },
}

const MOTES = [
  { x: '12%', y: '76%', size: 4, dx: 10, dy: -46, dur: 6.4, delay: 0.0 },
  { x: '26%', y: '64%', size: 3, dx: -8, dy: -38, dur: 7.2, delay: 1.1 },
  { x: '41%', y: '82%', size: 5, dx: 12, dy: -56, dur: 5.8, delay: 0.6 },
  { x: '58%', y: '70%', size: 3.5, dx: -10, dy: -44, dur: 6.9, delay: 2.0 },
  { x: '73%', y: '78%', size: 4.5, dx: 8, dy: -52, dur: 6.1, delay: 0.4 },
  { x: '86%', y: '62%', size: 3, dx: -6, dy: -36, dur: 7.6, delay: 1.6 },
  { x: '34%', y: '52%', size: 2.5, dx: 6, dy: -30, dur: 8.1, delay: 2.5 },
  { x: '66%', y: '48%', size: 3, dx: -7, dy: -34, dur: 7.4, delay: 0.9 },
]

const TONES = {
  sanctuary: ['#EAC477', '#DDD6FE', '#F8E3AE', '#A78BFA'],
  fire: ['#FFB35C', '#EAC477', '#FFE39E', '#F08A5D'],
  water: ['#8CEAEF', '#DDD6FE', '#A78BFA', '#EAC477'],
  starlight: ['#F8F7FC', '#DDD6FE', '#EAC477', '#A78BFA'],
}

export function AmbientSparks({
  active = true,
  tone = 'sanctuary',
}: {
  active?: boolean
  tone?: keyof typeof TONES
}) {
  const reduced = useReducedMotion()
  if (!active || reduced) return null
  const palette = TONES[tone]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {MOTES.map((m, i) => {
        const color = palette[i % palette.length]
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: m.x,
              top: m.y,
              width: m.size,
              height: m.size,
              backgroundColor: color,
              boxShadow: `0 0 ${m.size * 3.2}px ${color}`,
            }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 0.85, 0.45, 0.9, 0],
              x: [0, m.dx * 0.5, m.dx],
              y: [0, m.dy * 0.55, m.dy],
              scale: [0.6, 1.15, 0.85, 1.05, 0.5],
            }}
            transition={{
              duration: m.dur,
              delay: m.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )
      })}
    </div>
  )
}

export function LightPass({
  active = true,
  duration = 5.4,
  delay = 0.6,
}: {
  active?: boolean
  duration?: number
  delay?: number
}) {
  const reduced = useReducedMotion()
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <div
        className="absolute inset-x-4 top-0 h-[1.5px] rounded-full opacity-90"
        style={{ background: 'var(--rim-gradient)' }}
      />
      {active && !reduced && (
        <motion.div
          className="absolute -top-2 left-0 h-6 w-44 rounded-full blur-md"
          style={{ background: 'var(--lightpass-beam)' }}
          animate={{ x: [-180, 960] }}
          transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.8 }}
        />
      )}
    </div>
  )
}
