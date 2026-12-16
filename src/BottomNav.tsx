import { useId } from 'react'
import { motion } from 'framer-motion'
import { Icon3D, type Icon3DName } from './icons3d'
import { tactileSpring } from './motion'

export type NavTab = {
  id: number
  label: string
  icon3d: Icon3DName
}

const ARC_SPARKLES = [
  { cx: 12, cy: 14, r: 1.5, delay: 0.0 },
  { cx: 17, cy: 23, r: 1.2, delay: 0.35 },
  { cx: 23, cy: 30, r: 1.7, delay: 0.7 },
  { cx: 31, cy: 35, r: 1.3, delay: 0.2 },
  { cx: 40, cy: 38, r: 2.0, delay: 0.55 },
  { cx: 48, cy: 39, r: 1.8, delay: 0.1 },
  { cx: 56, cy: 38, r: 2.1, delay: 0.85 },
  { cx: 65, cy: 35, r: 1.4, delay: 0.4 },
  { cx: 73, cy: 30, r: 1.7, delay: 0.65 },
  { cx: 79, cy: 23, r: 1.2, delay: 0.25 },
  { cx: 84, cy: 14, r: 1.5, delay: 0.5 },
]

function StardustArc({ reduced }: { reduced: boolean }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 48"
      className="pointer-events-none absolute -bottom-2 left-1/2 h-[44px] w-[88px] -translate-x-1/2 overflow-visible"
    >
      <defs>
        <linearGradient id={`${uid}-arc`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
          <stop offset="22%" stopColor="#C084FC" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#FF7CE5" stopOpacity="1" />
          <stop offset="78%" stopColor="#C084FC" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Glowing crescent sweep */}
      <path
        d="M 10 10 A 38 38 0 0 0 86 10"
        fill="none"
        stroke={`url(#${uid}-arc)`}
        strokeWidth="3.2"
        strokeLinecap="round"
        filter={`url(#${uid}-glow)`}
      />
      <path
        d="M 16 14 A 34 34 0 0 0 80 14"
        fill="none"
        stroke="#FFE4FF"
        strokeWidth="1.2"
        strokeDasharray="2 4"
        strokeLinecap="round"
        opacity="0.88"
      />
      {/* Twinkling stardust motes */}
      {ARC_SPARKLES.map((s, idx) => (
        <motion.circle
          key={idx}
          cx={s.cx}
          cy={s.cy}
          r={s.r}
          fill={idx % 3 === 0 ? '#FFFFFF' : idx % 3 === 1 ? '#FF94F2' : '#9BF6FF'}
          filter={`url(#${uid}-glow)`}
          animate={
            reduced
              ? { opacity: 0.85, scale: 1 }
              : { opacity: [0.3, 1, 0.45, 0.95, 0.3], scale: [0.75, 1.3, 0.85, 1.15, 0.75] }
          }
          transition={{
            duration: 2.2 + (idx % 4) * 0.35,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}

export function BottomNav({
  tabs,
  activeId,
  onSelect,
  light,
  reduced,
}: {
  tabs: NavTab[]
  activeId: number
  onSelect: (id: number) => void
  light: boolean
  reduced: boolean
}) {
  return (
    <motion.nav
      key="bottom-tabs"
      initial={{ y: 88, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 88, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      aria-label="Main navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pt-6 pb-[calc(12px+env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto relative mx-auto max-w-[540px]">
        {/* Ambient exterior bloom behind the floating glass pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-[38px] blur-xl"
          style={{
            background: light
              ? 'linear-gradient(90deg, rgba(96,239,255,0.48) 0%, rgba(255,148,224,0.42) 38%, rgba(167,139,250,0.48) 65%, rgba(96,239,255,0.48) 100%)'
              : 'linear-gradient(90deg, rgba(38,210,255,0.34) 0%, rgba(124,92,255,0.36) 50%, rgba(38,210,255,0.34) 100%)',
          }}
        />

        {/* Glowing outer border shell */}
        <div
          className="relative rounded-[34px] p-[1.75px]"
          style={{
            background: light
              ? 'linear-gradient(95deg, #6DF5FF 0%, #FF9CE6 32%, #FFFFFF 50%, #B89BFF 72%, #6DF5FF 100%)'
              : 'linear-gradient(95deg, #5CEBFF 0%, #38BDF8 35%, #93C5FD 50%, #6366F1 75%, #5CEBFF 100%)',
            boxShadow: light
              ? '0 0 24px rgba(105,235,255,0.55), 0 0 38px -6px rgba(232,121,249,0.42), 0 14px 28px -10px rgba(25,38,76,0.28)'
              : '0 0 22px rgba(56,215,255,0.45), 0 0 42px -8px rgba(139,92,246,0.42), 0 16px 34px -8px rgba(3,6,20,0.9)',
          }}
        >
          {/* Frosted glass interior capsule */}
          <div
            className="relative h-[80px] rounded-[32px] backdrop-blur-2xl"
            style={{
              background: light
                ? 'linear-gradient(180deg, rgba(244,252,255,0.93) 0%, rgba(203,240,250,0.86) 52%, rgba(219,221,254,0.90) 100%)'
                : 'linear-gradient(180deg, rgba(16,34,68,0.90) 0%, rgba(9,19,42,0.95) 54%, rgba(14,30,62,0.92) 100%)',
              boxShadow: light
                ? 'inset 0 2px 3px rgba(255,255,255,0.96), inset 0 -2px 5px rgba(116,225,255,0.55)'
                : 'inset 0 1.5px 2px rgba(185,248,255,0.52), inset 0 -1.5px 4px rgba(56,215,255,0.34)',
            }}
          >
            {/* Clipped animated light pass along top & bottom rims + soft glass sheen */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
              {/* Top specular rim glow */}
              <div
                className="absolute inset-x-4 top-0 h-[2px] rounded-full"
                style={{
                  background: light
                    ? 'linear-gradient(90deg, rgba(115,245,255,0.3), rgba(255,140,218,0.9), rgba(255,255,255,1), rgba(148,238,255,0.8), rgba(115,245,255,0.3))'
                    : 'linear-gradient(90deg, rgba(56,215,255,0.15), rgba(135,245,255,0.85), rgba(220,252,255,0.95), rgba(135,245,255,0.85), rgba(56,215,255,0.15))',
                }}
              />
              {/* Animated sweeping light pass beam */}
              {!reduced && (
                <>
                  <motion.div
                    className="absolute -top-2 left-0 h-8 w-44 rounded-full blur-md"
                    style={{
                      background: light
                        ? 'linear-gradient(90deg, transparent, rgba(255,120,215,0.85), rgba(255,255,255,0.98), rgba(95,242,255,0.85), transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(56,225,255,0.75), rgba(235,253,255,0.95), rgba(168,85,247,0.72), transparent)',
                    }}
                    animate={{ x: [-180, 560] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.9 }}
                  />
                  <motion.div
                    className="absolute inset-y-0 left-0 w-36 -skew-x-18 opacity-35"
                    style={{
                      background: light
                        ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), rgba(135,245,255,0.45), transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(110,235,255,0.38), rgba(192,132,252,0.28), transparent)',
                    }}
                    animate={{ x: [-160, 580] }}
                    transition={{ duration: 5.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.4 }}
                  />
                </>
              )}
              {/* Bottom cyan glow edge */}
              <div
                className="absolute inset-x-6 bottom-0 h-[2px] rounded-full opacity-85"
                style={{
                  background: light
                    ? 'linear-gradient(90deg, transparent, rgba(96,239,255,0.85), rgba(192,132,252,0.85), rgba(96,239,255,0.85), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(56,225,255,0.9), rgba(192,132,252,0.8), rgba(56,225,255,0.9), transparent)',
                }}
              />
            </div>

            {/* Four SoulKindred tabs */}
            <div className="relative grid h-full grid-cols-4 items-end">
              {tabs.map((t, index) => {
                const active = activeId === t.id
                return (
                  <motion.button
                    key={t.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => onSelect(t.id)}
                    whileHover={{ y: active ? 0 : -1.5 }}
                    whileTap={{ scale: 0.94 }}
                    transition={tactileSpring}
                    className="group relative flex h-full flex-col items-center justify-end pb-2 text-xs font-extrabold tracking-tight sm:text-sm"
                  >
                    {/* Vertical glowing glass divider between tabs */}
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-0 h-11 w-px -translate-y-1/2"
                        style={{
                          background: light
                            ? 'linear-gradient(180deg, transparent, rgba(44,85,126,0.28), transparent)'
                            : 'linear-gradient(180deg, transparent, rgba(103,232,249,0.34), transparent)',
                        }}
                      />
                    )}

                    {/* Active elevated glowing orb OR inactive softly haloed 3D icon */}
                    <div className="relative mb-0.5 flex h-[44px] w-full items-center justify-center">
                      {active ? (
                        <motion.div
                          layoutId="soulkindred-glow-orb"
                          transition={{ type: 'spring', stiffness: 390, damping: 27 }}
                          className="relative -mt-9 grid size-[64px] place-items-center"
                        >
                          {/* Outer cyan + violet ambient bloom */}
                          <motion.span
                            aria-hidden="true"
                            animate={
                              reduced
                                ? { scale: 1, opacity: 0.85 }
                                : { scale: [0.96, 1.08, 0.96], opacity: [0.75, 1, 0.75] }
                            }
                            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                            className="pointer-events-none absolute -inset-2.5 rounded-full blur-lg"
                            style={{
                              background:
                                'radial-gradient(circle at 30% 25%, rgba(90,245,255,0.85), rgba(114,88,255,0.72) 55%, rgba(236,72,249,0.68) 100%)',
                            }}
                          />

                          {/* Sparkling magenta-violet stardust crescent beneath orb */}
                          <StardustArc reduced={reduced} />

                          {/* Elevated 3D cyan-to-violet frosted glass sphere */}
                          <span
                            className="relative grid size-[62px] place-items-center overflow-hidden rounded-full border-2 border-white/95"
                            style={{
                              background:
                                'radial-gradient(circle at 28% 22%, #92FCFF 0%, #33C8FF 26%, #5B58FF 62%, #8C3AFF 88%, #C955FF 100%)',
                              boxShadow:
                                '0 0 20px rgba(82,235,255,0.85), 0 6px 22px rgba(168,85,247,0.78), inset 0 2.5px 6px rgba(255,255,255,0.92), inset 0 -5px 12px rgba(115,35,215,0.65)',
                            }}
                          >
                            {/* Top-left glossy glass crescent highlight */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1 left-2 h-5 w-8 -rotate-25 rounded-full bg-white/45 blur-[2px]"
                            />
                            {/* Subtle inner animated sheen */}
                            {!reduced && (
                              <motion.span
                                aria-hidden="true"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                                className="pointer-events-none absolute inset-0 rounded-full opacity-40"
                                style={{
                                  background:
                                    'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.65) 55deg, transparent 130deg, rgba(244,114,255,0.5) 230deg, transparent 360deg)',
                                }}
                              />
                            )}
                            {/* Active 3D icon glowing cleanly inside orb */}
                            <span className="relative z-10 translate-y-0.5 drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]">
                              <Icon3D name={t.icon3d} size={36} active />
                            </span>
                          </span>
                        </motion.div>
                      ) : (
                        <div className="relative grid place-items-center">
                          {/* Soft luminous halo behind inactive 3D icon (matching Light & Dark refs) */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-2 rounded-full transition-opacity duration-300 group-hover:opacity-100"
                            style={{
                              opacity: light ? 0.9 : 0.72,
                              background: light
                                ? 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(125,238,255,0.45) 52%, transparent 74%)'
                                : 'radial-gradient(circle, rgba(86,225,255,0.30) 0%, rgba(99,102,241,0.14) 55%, transparent 75%)',
                            }}
                          />
                          <Icon3D name={t.icon3d} size={34} />
                        </div>
                      )}
                    </div>

                    {/* Crisp glowing tab title */}
                    <span
                      className="relative z-10 leading-none transition-colors"
                      style={
                        active
                          ? light
                            ? {
                                color: '#291763',
                                textShadow: '0 0 10px rgba(255,255,255,0.98), 0 0 14px rgba(192,132,252,0.75)',
                              }
                            : {
                                color: '#FFFFFF',
                                textShadow: '0 0 10px rgba(192,132,252,0.95), 0 0 18px rgba(56,225,255,0.8)',
                              }
                          : light
                            ? {
                                color: '#182A4D',
                                textShadow: '0 1px 6px rgba(255,255,255,0.85)',
                              }
                            : {
                                color: '#D4EEFF',
                                textShadow: '0 0 8px rgba(56,215,255,0.38)',
                              }
                      }
                    >
                      {t.label}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
