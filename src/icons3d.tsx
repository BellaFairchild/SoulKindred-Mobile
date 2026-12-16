import { useId } from 'react'
import { motion } from 'framer-motion'

export type Icon3DName =
  | 'home'
  | 'journal'
  | 'chat'
  | 'wellness'
  | 'kindreds'
  | 'creator'
  | 'worlds'
  | 'passport'
  | 'rewards'
  | 'boutique'
  | 'notifications'
  | 'subscription'
  | 'profile'
  | 'settings'
  | 'help'
  | 'theme-dark'
  | 'theme-light'
  | 'theme-system'

export function Icon3D({
  name,
  size = 36,
  active = false,
  className = '',
}: {
  name: Icon3DName
  size?: number
  active?: boolean
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const id = (part: string) => `${uid}-${part}`

  const renderGlyph = () => {
    switch (name) {
      case 'home':
        return (
          <>
            <defs>
              <linearGradient id={id('wall')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9C84F5" />
                <stop offset="55%" stopColor="#654EC2" />
                <stop offset="100%" stopColor="#3B2B7E" />
              </linearGradient>
              <linearGradient id={id('side')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#483696" />
                <stop offset="100%" stopColor="#261D57" />
              </linearGradient>
              <linearGradient id={id('roof')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#F5EEFF" />
                <stop offset="38%" stopColor="#C1A8FF" />
                <stop offset="100%" stopColor="#7758DE" />
              </linearGradient>
              <radialGradient id={id('glow')} cx="0.5" cy="0.35" r="0.65">
                <stop offset="0%" stopColor="#FFF8D6" />
                <stop offset="55%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#C97D2E" />
              </radialGradient>
              <linearGradient id={id('chimney')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E8A5C7" />
                <stop offset="100%" stopColor="#8E4E83" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="35.5" rx="12.5" ry="2.6" fill="#0B0A1A" opacity="0.45" />
            {/* Chimney */}
            <rect x="26.5" y="9.5" width="4.5" height="8.5" rx="1.6" fill={`url(#${id('chimney')})`} />
            <rect x="27.2" y="10.2" width="1.2" height="5" rx="0.6" fill="#FFF0F8" opacity="0.55" />
            {/* House body */}
            <path d="M8.5 19.5h17v13a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-13Z" fill={`url(#${id('wall')})`} />
            {/* 3D right shaded face */}
            <path d="M25 19.5h6.5v12.5a3.5 3.5 0 0 1-3.5 3.5H23.5a2.5 2.5 0 0 0 1.5-2.5v-13.5Z" fill={`url(#${id('side')})`} />
            {/* Warm glowing doorway / sanctuary hearth */}
            <path d="M13.5 35.5v-7.5a3.8 3.8 0 0 1 7.6 0v7.5h-7.6Z" fill={`url(#${id('glow')})`} />
            <path d="M14.7 28.4a2.6 2.6 0 0 1 4.6-1.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" fill="none" />
            {/* Tiny side window */}
            <rect x="26.6" y="24.5" width="3.2" height="4" rx="1.3" fill={`url(#${id('glow')})`} />
            {/* Roof underside shadow */}
            <path d="M5.5 21 19.5 9.2l15 11.8c.9.7.3 2.2-.9 2.2H6.4c-1.2 0-1.8-1.5-.9-2.2Z" fill="#2A1D61" opacity="0.45" />
            {/* Sculpted curved 3D roof */}
            <path d="M4.8 19.2 18.4 7.3a2.4 2.4 0 0 1 3.2 0l13.6 11.9c1 .9.4 2.6-1 2.6h-2.4L20 11.6 8.2 21.8H5.8c-1.4 0-2-1.7-1-2.6Z" fill={`url(#${id('roof')})`} />
            {/* Specular roof edge */}
            <path d="M7.8 18.6 19.1 8.8c.5-.4 1.3-.4 1.8 0l5.4 4.7" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round" opacity="0.72" fill="none" />
          </>
        )

      case 'journal':
        return (
          <>
            <defs>
              <linearGradient id={id('cover')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#D8C9FF" />
                <stop offset="42%" stopColor="#9474EE" />
                <stop offset="100%" stopColor="#4A3299" />
              </linearGradient>
              <linearGradient id={id('spine')} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B2580" />
                <stop offset="55%" stopColor="#6E51C7" />
                <stop offset="100%" stopColor="#46318C" />
              </linearGradient>
              <linearGradient id={id('pages')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#CCC5E6" />
              </linearGradient>
              <linearGradient id={id('ribbon')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5B8D8" />
                <stop offset="100%" stopColor="#C96499" />
              </linearGradient>
              <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF7CC" />
                <stop offset="55%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#BD7E2D" />
              </linearGradient>
            </defs>
            <ellipse cx="20.5" cy="36" rx="11.5" ry="2.4" fill="#0B0A1A" opacity="0.45" />
            {/* Bookmark ribbon tail */}
            <path d="M23.5 31h4.6v6.8l-2.3-1.8-2.3 1.8V31Z" fill={`url(#${id('ribbon')})`} />
            {/* Back cover & page stack */}
            <rect x="9.5" y="7.5" width="23" height="27" rx="4" fill="#322369" />
            <path d="M11.5 29.5h20a1.5 1.5 0 0 1 0 3h-19.5a2 2 0 0 1-.5-3Z" fill={`url(#${id('pages')})`} />
            <rect x="29.3" y="9" width="2.7" height="22" rx="1.2" fill={`url(#${id('pages')})`} />
            {/* Front 3D cover */}
            <rect x="8" y="5.5" width="22.5" height="26.5" rx="4" fill={`url(#${id('cover')})`} />
            {/* Rounded spine */}
            <path d="M8 9.5a4 4 0 0 1 4-4h2v26.5h-2a4 4 0 0 1-4-4V9.5Z" fill={`url(#${id('spine')})`} />
            {/* Specular gloss edge */}
            <path d="M15.5 7.4h11.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
            <path d="M10.4 9.5v18" stroke="#DDD6FE" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />
            {/* Golden embossed spark on cover */}
            <path
              d="M21.8 13.5c.4 3 1.7 4.3 4.7 4.7-3 .4-4.3 1.7-4.7 4.7-.4-3-1.7-4.3-4.7-4.7 3-.4 4.3-1.7 4.7-4.7Z"
              fill={`url(#${id('gold')})`}
            />
            {/* Gold side clasp */}
            <rect x="28.2" y="16.5" width="4.8" height="4.2" rx="1.8" fill={`url(#${id('gold')})`} />
          </>
        )

      case 'chat':
        return (
          <>
            <defs>
              <linearGradient id={id('teal')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A9F6F8" />
                <stop offset="48%" stopColor="#45B8BE" />
                <stop offset="100%" stopColor="#1D6472" />
              </linearGradient>
              <linearGradient id={id('lav')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#EFE8FF" />
                <stop offset="42%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#583CB3" />
              </linearGradient>
              <radialGradient id={id('dot')} cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DCD3FA" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="35.5" rx="12" ry="2.4" fill="#0B0A1A" opacity="0.42" />
            {/* Rear 3D teal bubble */}
            <path
              d="M15.5 7.5h13a6.5 6.5 0 0 1 6.5 6.5v3.2a6.5 6.5 0 0 1-5 6.3l1.3 3.7-4.8-2.8H15.5A6.5 6.5 0 0 1 9 17.9V14a6.5 6.5 0 0 1 6.5-6.5Z"
              fill={`url(#${id('teal')})`}
            />
            <path d="M16 9.8h11.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
            {/* Front 3D lavender bubble */}
            <path
              d="M11.8 14h13.7a6.8 6.8 0 0 1 6.8 6.8v2.6a6.8 6.8 0 0 1-6.8 6.8H14.2l-5.6 3.5 1.5-4.3A6.8 6.8 0 0 1 5 23.4v-2.6A6.8 6.8 0 0 1 11.8 14Z"
              fill={`url(#${id('lav')})`}
            />
            {/* Glossy top-left arc */}
            <path d="M9.6 17.6a3.8 3.8 0 0 1 3.5-1.9h11" stroke="#FFFFFF" strokeWidth="1.45" strokeLinecap="round" opacity="0.68" fill="none" />
            {/* Three plump 3D dots */}
            <circle cx="13.5" cy="22.4" r="2.1" fill={`url(#${id('dot')})`} />
            <circle cx="18.7" cy="22.4" r="2.1" fill={`url(#${id('dot')})`} />
            <circle cx="23.9" cy="22.4" r="2.1" fill={`url(#${id('dot')})`} />
          </>
        )

      case 'wellness':
        return (
          <>
            <defs>
              <linearGradient id={id('petalL')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FCE0F0" />
                <stop offset="50%" stopColor="#E8A5C7" />
                <stop offset="100%" stopColor="#944B85" />
              </linearGradient>
              <linearGradient id={id('petalR')} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EDE4FF" />
                <stop offset="50%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#563BA8" />
              </linearGradient>
              <linearGradient id={id('center')} x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#B8FAF7" />
                <stop offset="48%" stopColor="#45B8BE" />
                <stop offset="100%" stopColor="#1D6472" />
              </linearGradient>
              <radialGradient id={id('dew')} cx="0.35" cy="0.3" r="0.65">
                <stop offset="0%" stopColor="#FFFDF0" />
                <stop offset="55%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#C47E28" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="35.5" rx="12" ry="2.4" fill="#0B0A1A" opacity="0.42" />
            {/* Left blush petal */}
            <path d="M19.5 32.5c-8.5 0-14-4.6-14-12.2 0-1.6.3-3 .8-4.2 5.8 1.2 11.4 6.2 13.2 16.4Z" fill={`url(#${id('petalL')})`} />
            {/* Right lavender petal */}
            <path d="M20.5 32.5c8.5 0 14-4.6 14-12.2 0-1.6-.3-3-.8-4.2-5.8 1.2-11.4 6.2-13.2 16.4Z" fill={`url(#${id('petalR')})`} />
            {/* Front center sculpted teal lotus petal */}
            <path d="M20 11.2c5.4 5 7.6 10.6 7.6 15.2 0 4.2-3.4 7.1-7.6 7.1s-7.6-2.9-7.6-7.1c0-4.6 2.2-10.2 7.6-15.2Z" fill={`url(#${id('center')})`} />
            {/* Center petal sheen */}
            <path d="M19.5 14.5c-2.8 3.6-4.2 7.5-4.2 11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" fill="none" />
            <path d="M20 20v11" stroke="#D8FFFC" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />
            {/* Levitating golden dewdrop spark */}
            <circle cx="20" cy="7.2" r="2.7" fill={`url(#${id('dew')})`} />
            <circle cx="19.1" cy="6.3" r="0.8" fill="#FFFFFF" opacity="0.9" />
          </>
        )

      case 'kindreds':
        return (
          <>
            <defs>
              <linearGradient id={id('ring')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EFE9FF" />
                <stop offset="45%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#46318D" />
              </linearGradient>
              <radialGradient id={id('inner')} cx="0.35" cy="0.25" r="0.8">
                <stop offset="0%" stopColor="#4B3E8E" />
                <stop offset="100%" stopColor="#1B1836" />
              </radialGradient>
              <linearGradient id={id('bust')} x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#DDD6FE" />
                <stop offset="100%" stopColor="#896BE0" />
              </linearGradient>
              <radialGradient id={id('spark')} cx="0.3" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#FFF9D6" />
                <stop offset="100%" stopColor="#EAC477" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="11" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            <circle cx="20" cy="20" r="14.5" fill={`url(#${id('ring')})`} />
            <circle cx="20" cy="20" r="11.5" fill={`url(#${id('inner')})`} />
            <circle cx="20" cy="15.8" r="4.3" fill={`url(#${id('bust')})`} />
            <path d="M12.2 28.4a8.2 8.2 0 0 1 15.6 0 11.4 11.4 0 0 1-15.6 0Z" fill={`url(#${id('bust')})`} />
            <path d="M10 12.2a12.5 12.5 0 0 1 10-5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" fill="none" />
            <path d="M31 7.5c.3 2 1.1 2.8 3.1 3.1-2 .3-2.8 1.1-3.1 3.1-.3-2-1.1-2.8-3.1-3.1 2-.3 2.8-1.1 3.1-3.1Z" fill={`url(#${id('spark')})`} />
          </>
        )

      case 'creator':
        return (
          <>
            <defs>
              <linearGradient id={id('wand')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B89FFF" />
                <stop offset="50%" stopColor="#6D52C7" />
                <stop offset="100%" stopColor="#2D2063" />
              </linearGradient>
              <linearGradient id={id('star')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#FFF9D6" />
                <stop offset="48%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#C17926" />
              </linearGradient>
              <linearGradient id={id('teal')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#BDFBF8" />
                <stop offset="100%" stopColor="#45B8BE" />
              </linearGradient>
            </defs>
            <ellipse cx="19" cy="36" rx="11" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* 3D Wand shaft */}
            <path d="M8.5 32.5 23 18l3 3-14.5 14.5a2.1 2.1 0 0 1-3-3Z" fill={`url(#${id('wand')})`} />
            <path d="M10.2 31.8 21.5 20.5" stroke="#EFE8FF" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
            {/* Gold band */}
            <path d="M19.5 21.5 23 18l3 3-3.5 3.5-3-3Z" fill={`url(#${id('star')})`} />
            {/* Faceted 3D creation star */}
            <path
              d="M25.5 4.8c.9 5.5 3.5 8.1 9 9-5.5.9-8.1 3.5-9 9-.9-5.5-3.5-8.1-9-9 5.5-.9 8.1-3.5 9-9Z"
              fill={`url(#${id('star')})`}
            />
            <path d="M25.5 4.8v9h-9c5.5-.9 8.1-3.5 9-9Z" fill="#FFFCEE" opacity="0.65" />
            {/* Orbiting mini sparkles */}
            <circle cx="11.5" cy="12" r="2.3" fill={`url(#${id('teal')})`} />
            <circle cx="31.5" cy="27.5" r="2" fill="#E8A5C7" />
          </>
        )

      case 'worlds':
        return (
          <>
            <defs>
              <radialGradient id={id('ocean')} cx="0.32" cy="0.28" r="0.72">
                <stop offset="0%" stopColor="#B8FAF9" />
                <stop offset="45%" stopColor="#45B8BE" />
                <stop offset="100%" stopColor="#1B4666" />
              </radialGradient>
              <linearGradient id={id('land')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E6DCFF" />
                <stop offset="55%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#5C44AD" />
              </linearGradient>
              <linearGradient id={id('orbit')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF5C8" />
                <stop offset="100%" stopColor="#EAC477" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="11" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            <circle cx="20" cy="19.5" r="13.2" fill={`url(#${id('ocean')})`} />
            {/* Raised continents */}
            <path d="M12.5 13c2.5-1.5 5.8-.5 6.8 1.5s-1.2 4.2-3.5 5c-2.5.8-5.5-.5-5.8-3-.2-1.4.8-2.6 2.5-3.5Z" fill={`url(#${id('land')})`} />
            <path d="M22.5 18.5c2.6-1.4 6.5-.2 8 2.4 1.3 2.3.2 5.4-2.4 6.7-2.8 1.4-6.4.4-7.4-2.3-.9-2.4-.5-5.5 1.8-6.8Z" fill={`url(#${id('land')})`} />
            {/* Specular highlight */}
            <path d="M12 12.2a10.5 10.5 0 0 1 8.5-3.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" fill="none" />
            {/* Orbital golden ring */}
            <path d="M5.5 23.8c3.6 3.5 13.8 3.1 22.8-.9 4.5-2 7.3-4.6 7-6.6" stroke={`url(#${id('orbit')})`} strokeWidth="2.1" strokeLinecap="round" fill="none" />
            <circle cx="32.5" cy="11.5" r="2" fill={`url(#${id('orbit')})`} />
          </>
        )

      case 'passport':
        return (
          <>
            <defs>
              <linearGradient id={id('book')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#8E79E8" />
                <stop offset="50%" stopColor="#4B3996" />
                <stop offset="100%" stopColor="#23194F" />
              </linearGradient>
              <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF7CC" />
                <stop offset="55%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#BD7E2D" />
              </linearGradient>
              <linearGradient id={id('stamp')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFD8EB" />
                <stop offset="100%" stopColor="#E8A5C7" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36.2" rx="10.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Ticket peeking out top */}
            <rect x="14.5" y="4.5" width="12.5" height="7" rx="2" transform="rotate(-7 20 8)" fill={`url(#${id('stamp')})`} />
            {/* Page block */}
            <rect x="10.5" y="9" width="21" height="25.5" rx="3.8" fill="#E9E4FA" />
            {/* Front indigo cover */}
            <rect x="8.5" y="7.5" width="20.5" height="26.5" rx="3.8" fill={`url(#${id('book')})`} />
            <path d="M11.5 9.5h13" stroke="#DDD6FE" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
            {/* Embossed golden compass crest */}
            <circle cx="19" cy="19.5" r="5.6" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="1.7" />
            <path d="M19 14.5c.4 2.8 1.5 3.9 4.3 4.3-2.8.4-3.9 1.5-4.3 4.3-.4-2.8-1.5-3.9-4.3-4.3 2.8-.4 3.9-1.5 4.3-4.3Z" fill={`url(#${id('gold')})`} />
            <rect x="14" y="28.3" width="10" height="2" rx="1" fill={`url(#${id('gold')})`} />
          </>
        )

      case 'rewards':
        return (
          <>
            <defs>
              <linearGradient id={id('halo')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DDD6FE" />
                <stop offset="50%" stopColor="#8E6EE8" />
                <stop offset="100%" stopColor="#3F2B85" />
              </linearGradient>
              <linearGradient id={id('gold1')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFBE0" />
                <stop offset="45%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#B87020" />
              </linearGradient>
              <linearGradient id={id('gold2')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5D58E" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="10.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Back amethyst medallion */}
            <circle cx="20" cy="20" r="13.5" fill={`url(#${id('halo')})`} opacity="0.92" />
            <circle cx="20" cy="20" r="10.5" fill="#221C44" />
            {/* Faceted 3D Golden Spark Gem */}
            <path d="M20 5.5 24.4 15.6 34.5 20 24.4 24.4 20 34.5 15.6 24.4 5.5 20 15.6 15.6Z" fill={`url(#${id('gold1')})`} />
            <path d="M20 5.5V20H5.5l10.1-4.4Z" fill={`url(#${id('gold2')})`} opacity="0.82" />
            <path d="M20 34.5V20h14.5l-10.1 4.4Z" fill="#9A5B14" opacity="0.48" />
            <circle cx="20" cy="20" r="2.2" fill="#FFFDF0" opacity="0.85" />
          </>
        )

      case 'boutique':
        return (
          <>
            <defs>
              <linearGradient id={id('box')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FAD5E8" />
                <stop offset="50%" stopColor="#E8A5C7" />
                <stop offset="100%" stopColor="#A65588" />
              </linearGradient>
              <linearGradient id={id('lid')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF0F8" />
                <stop offset="45%" stopColor="#F0B5D3" />
                <stop offset="100%" stopColor="#BA6B9D" />
              </linearGradient>
              <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF9D6" />
                <stop offset="50%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#BD7828" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="11.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Bow loops */}
            <path d="M20 13.5c-4.5-6.5-10-4.2-8.2-.2 1 2.2 4.8 1.5 8.2.2Z" fill={`url(#${id('gold')})`} />
            <path d="M20 13.5c4.5-6.5 10-4.2 8.2-.2-1 2.2-4.8 1.5-8.2.2Z" fill={`url(#${id('gold')})`} />
            {/* Box body */}
            <rect x="8.5" y="18.5" width="23" height="16" rx="3.4" fill={`url(#${id('box')})`} />
            {/* Lid cast shadow */}
            <rect x="8.5" y="18.5" width="23" height="3" fill="#6D2F5A" opacity="0.32" />
            {/* Box lid */}
            <rect x="6.5" y="12.5" width="27" height="7" rx="2.8" fill={`url(#${id('lid')})`} />
            <path d="M9.5 14.3h21" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
            {/* Vertical golden ribbon */}
            <rect x="17.6" y="12.5" width="4.8" height="22" rx="1.2" fill={`url(#${id('gold')})`} />
            <circle cx="20" cy="13.2" r="2.2" fill="#FFF8D6" />
          </>
        )

      case 'notifications':
        return (
          <>
            <defs>
              <linearGradient id={id('bell')} x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#FFF7CF" />
                <stop offset="48%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#B86E22" />
              </linearGradient>
              <radialGradient id={id('ping')} cx="0.3" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#FFE0F0" />
                <stop offset="55%" stopColor="#E8A5C7" />
                <stop offset="100%" stopColor="#B94B8B" />
              </radialGradient>
            </defs>
            <ellipse cx="19.5" cy="36" rx="10.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Clapper */}
            <circle cx="19.5" cy="31.5" r="3.2" fill="#A78BFA" />
            {/* Bell body */}
            <path
              d="M19.5 6.8a2.2 2.2 0 0 1 2.2 2.2v.7c4.5 1 7.6 4.8 7.6 9.8v4.6l2.4 3.4c.7 1 0 2.3-1.2 2.3H8.5c-1.2 0-1.9-1.3-1.2-2.3l2.4-3.4v-4.6c0-5 3.1-8.8 7.6-9.8V9a2.2 2.2 0 0 1 2.2-2.2Z"
              fill={`url(#${id('bell')})`}
            />
            {/* Gloss sheen */}
            <path d="M13.8 18.8c0-3.5 1.8-6 4.2-7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.78" fill="none" />
            {/* Floating notification orb */}
            <circle cx="29.5" cy="10.5" r="4.8" fill={`url(#${id('ping')})`} />
            <circle cx="28" cy="9" r="1.3" fill="#FFFFFF" opacity="0.85" />
          </>
        )

      case 'subscription':
        return (
          <>
            <defs>
              <linearGradient id={id('crown')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF7CC" />
                <stop offset="48%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#B86F20" />
              </linearGradient>
              <linearGradient id={id('gem')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F0E7FF" />
                <stop offset="50%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#583CB3" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="35.5" rx="12" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            <path
              d="M6.8 14.5 13 20.5 20 10.5l7 10 6.2-6-2.4 15.5a3 3 0 0 1-3 2.5H12.2a3 3 0 0 1-3-2.5L6.8 14.5Z"
              fill={`url(#${id('crown')})`}
            />
            {/* Crown tips */}
            <circle cx="6.8" cy="13.5" r="2.3" fill="#FFF4C2" />
            <circle cx="20" cy="9.5" r="2.6" fill="#FFF9D6" />
            <circle cx="33.2" cy="13.5" r="2.3" fill="#EAC477" />
            {/* Center amethyst gem */}
            <path d="M20 20.5 23.2 25 20 29.5 16.8 25Z" fill={`url(#${id('gem')})`} />
            <path d="M12 29.5h16" stroke="#FFF6D1" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
          </>
        )

      case 'profile':
        return (
          <>
            <defs>
              <linearGradient id={id('card')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#94F1F4" />
                <stop offset="48%" stopColor="#45B8BE" />
                <stop offset="100%" stopColor="#264C78" />
              </linearGradient>
              <linearGradient id={id('pill')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DDD6FE" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="35.5" rx="12.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            <rect x="5.5" y="9.5" width="29" height="21.5" rx="5.5" fill={`url(#${id('card')})`} />
            <path d="M9.5 12h19" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
            {/* Avatar dot & shoulders */}
            <circle cx="14.5" cy="17.8" r="3.1" fill={`url(#${id('pill')})`} />
            <path d="M9.8 26.2a4.8 4.8 0 0 1 9.4 0" fill={`url(#${id('pill')})`} />
            {/* Frosted text bars */}
            <rect x="21.5" y="16.2" width="9.5" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.88" />
            <rect x="21.5" y="21.2" width="6.8" height="2.4" rx="1.2" fill="#DDD6FE" opacity="0.85" />
          </>
        )

      case 'settings':
        return (
          <>
            <defs>
              <linearGradient id={id('gear')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#F3EEFF" />
                <stop offset="48%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#4B3994" />
              </linearGradient>
              <linearGradient id={id('gearBack')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5D46B0" />
                <stop offset="100%" stopColor="#261B54" />
              </linearGradient>
              <radialGradient id={id('hub')} cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#B8FAF7" />
                <stop offset="55%" stopColor="#45B8BE" />
                <stop offset="100%" stopColor="#1B5666" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="10.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Extruded 3D rear bevel */}
            <g transform="translate(0.9 1.3)" fill={`url(#${id('gearBack')})`}>
              {[0, 45, 90, 135].map((deg) => (
                <rect key={deg} x="16.8" y="6.2" width="6.4" height="27.6" rx="2.6" transform={`rotate(${deg} 20 20)`} />
              ))}
              <circle cx="20" cy="20" r="10.8" />
            </g>
            {/* Sculpted 8-tooth 3D front wheel */}
            <g fill={`url(#${id('gear')})`}>
              {[0, 45, 90, 135].map((deg) => (
                <rect key={deg} x="16.8" y="6.2" width="6.4" height="27.6" rx="2.6" transform={`rotate(${deg} 20 20)`} />
              ))}
              <circle cx="20" cy="20" r="10.8" />
            </g>
            <path d="M13 13a10 10 0 0 1 11.5-2" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round" opacity="0.65" fill="none" />
            <circle cx="20" cy="20" r="6.2" fill="#221B48" />
            <circle cx="20" cy="20" r="4.4" fill={`url(#${id('hub')})`} />
            <circle cx="18.6" cy="18.5" r="1.2" fill="#FFFFFF" opacity="0.88" />
          </>
        )

      case 'help':
        return (
          <>
            <defs>
              <linearGradient id={id('heart')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#FFE6F3" />
                <stop offset="45%" stopColor="#E8A5C7" />
                <stop offset="100%" stopColor="#A64B84" />
              </linearGradient>
              <linearGradient id={id('halo')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#94F1F4" />
                <stop offset="100%" stopColor="#45B8BE" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="10.5" ry="2.2" fill="#0B0A1A" opacity="0.4" />
            {/* Protective translucent teal ring */}
            <circle cx="20" cy="20" r="13.8" fill={`url(#${id('halo')})`} opacity="0.28" />
            {/* Plump 3D heart */}
            <path
              d="M20 33.2S7.5 25.6 7.5 16.6a7 7 0 0 1 12.5-4.3 7 7 0 0 1 12.5 4.3c0 9-12.5 16.6-12.5 16.6Z"
              fill={`url(#${id('heart')})`}
            />
            {/* Specular pillow highlight */}
            <path d="M11.6 16.4a3.6 3.6 0 0 1 4.2-3.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.78" fill="none" />
            <circle cx="27.2" cy="11.5" r="1.8" fill="#FFF8D6" />
          </>
        )

      case 'theme-dark':
        return (
          <>
            <defs>
              <linearGradient id={id('moon')} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#FAF7FF" />
                <stop offset="48%" stopColor="#C4B0FF" />
                <stop offset="100%" stopColor="#6549BA" />
              </linearGradient>
              <linearGradient id={id('star')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF9D6" />
                <stop offset="100%" stopColor="#EAC477" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="10" ry="2" fill="#0B0A1A" opacity="0.4" />
            <path
              d="M28.8 25.2A12.2 12.2 0 0 1 14.8 7.5a12.8 12.8 0 1 0 17.6 17.3c-1.1.3-2.3.4-3.6.4Z"
              fill={`url(#${id('moon')})`}
            />
            <path d="M12.2 14.2a9 9 0 0 0 2.6 11.4" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" fill="none" />
            <path d="M27.8 8.2c.4 2.4 1.5 3.5 3.9 3.9-2.4.4-3.5 1.5-3.9 3.9-.4-2.4-1.5-3.5-3.9-3.9 2.4-.4 3.5-1.5 3.9-3.9Z" fill={`url(#${id('star')})`} />
          </>
        )

      case 'theme-light':
        return (
          <>
            <defs>
              <radialGradient id={id('sun')} cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#FFFDF0" />
                <stop offset="50%" stopColor="#EAC477" />
                <stop offset="100%" stopColor="#CC7A24" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="9.5" ry="2" fill="#0B0A1A" opacity="0.3" />
            <g stroke="#EAC477" strokeWidth="2.6" strokeLinecap="round">
              <line x1="20" y1="5.5" x2="20" y2="8.2" />
              <line x1="20" y1="31.8" x2="20" y2="34.5" />
              <line x1="5.5" y1="20" x2="8.2" y2="20" />
              <line x1="31.8" y1="20" x2="34.5" y2="20" />
              <line x1="9.8" y1="9.8" x2="11.8" y2="11.8" />
              <line x1="28.2" y1="28.2" x2="30.2" y2="30.2" />
              <line x1="30.2" y1="9.8" x2="28.2" y2="11.8" />
              <line x1="11.8" y1="28.2" x2="9.8" y2="30.2" />
            </g>
            <circle cx="20" cy="20" r="8.8" fill={`url(#${id('sun')})`} />
            <path d="M15.4 16.5a5.6 5.6 0 0 1 5.5-2.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" fill="none" />
          </>
        )

      case 'theme-system':
        return (
          <>
            <defs>
              <linearGradient id={id('day')} x1="0" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#FFF8D1" />
                <stop offset="100%" stopColor="#EAC477" />
              </linearGradient>
              <linearGradient id={id('night')} x1="0.5" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B89FFF" />
                <stop offset="100%" stopColor="#46318D" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="36" rx="10" ry="2" fill="#0B0A1A" opacity="0.35" />
            <circle cx="20" cy="20" r="13.2" fill={`url(#${id('night')})`} />
            <path d="M20 6.8a13.2 13.2 0 0 0 0 26.4V6.8Z" fill={`url(#${id('day')})`} />
            <circle cx="20" cy="20" r="13.2" fill="none" stroke="#EDE7FF" strokeWidth="1.6" opacity="0.65" />
            <circle cx="25.5" cy="15.5" r="1.6" fill="#FFF9D6" />
            <circle cx="27.2" cy="22.5" r="1.1" fill="#DDD6FE" />
          </>
        )
    }
  }

  return (
    <motion.span
      aria-hidden="true"
      key={name}
      initial={{ scale: 0.84, rotate: -10, opacity: 0.6 }}
      animate={active ? { y: -2, scale: 1.1, rotate: 0, opacity: 1 } : { y: 0, scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`relative inline-grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        className="overflow-visible drop-shadow-[0_4px_8px_rgba(12,10,30,0.45)]"
      >
        {renderGlyph()}
      </svg>
    </motion.span>
  )
}
