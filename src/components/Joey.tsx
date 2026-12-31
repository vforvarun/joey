import { motion } from 'motion/react'
import { useSpeaking } from '../lib/voice'

export type Mood = 'idle' | 'happy' | 'think'

/** Joey the kangaroo — blinks, talks while audio plays, hops when happy. */
export function Joey({ size = 120, mood = 'idle', talking, className = '' }: { size?: number; mood?: Mood; talking?: boolean; className?: string }) {
  const speaking = useSpeaking((s) => s.speaking)
  const talk = talking ?? speaking
  return (
    <motion.svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      animate={mood === 'happy' ? { y: [0, -16, 0, -9, 0] } : { y: [0, -3, 0] }}
      transition={mood === 'happy' ? { duration: 0.9 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden
    >
      {/* tail */}
      <path d="M86 98 q22 4 30 -10 q-6 18 -30 18 z" fill="#c8733a" />
      {/* feet */}
      <ellipse cx={44} cy={110} rx={14} ry={5} fill="#a85a2a" />
      <ellipse cx={76} cy={110} rx={14} ry={5} fill="#a85a2a" />
      {/* ears */}
      <motion.g animate={mood === 'think' ? { rotate: -10 } : { rotate: [0, 0, -6, 0] }} transition={{ duration: 3, repeat: mood === 'think' ? 0 : Infinity }} style={{ originX: '42px', originY: '30px' }}>
        <ellipse cx={38} cy={16} rx={8} ry={17} fill="#d98446" transform="rotate(-14 38 16)" />
        <ellipse cx={38} cy={17} rx={4} ry={11} fill="#ffc9a8" transform="rotate(-14 38 17)" />
      </motion.g>
      <motion.g animate={{ rotate: [0, 0, 6, 0] }} transition={{ duration: 3.4, repeat: Infinity }} style={{ originX: '78px', originY: '30px' }}>
        <ellipse cx={82} cy={16} rx={8} ry={17} fill="#d98446" transform="rotate(14 82 16)" />
        <ellipse cx={82} cy={17} rx={4} ry={11} fill="#ffc9a8" transform="rotate(14 82 17)" />
      </motion.g>
      {/* body */}
      <ellipse cx={60} cy={82} rx={30} ry={28} fill="#d98446" />
      <ellipse cx={60} cy={88} rx={18} ry={17} fill="#f6c193" />
      {/* pouch */}
      <path d="M46 92 q14 10 28 0" stroke="#c8733a" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* arms */}
      <motion.ellipse cx={34} cy={76} rx={6} ry={11} fill="#c8733a" animate={mood === 'happy' ? { rotate: [0, -50, 0, -50, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }} style={{ originX: '36px', originY: '68px' }} />
      <motion.ellipse cx={86} cy={76} rx={6} ry={11} fill="#c8733a" animate={mood === 'happy' ? { rotate: [0, 50, 0, 50, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }} style={{ originX: '84px', originY: '68px' }} />
      {/* head */}
      <circle cx={60} cy={44} r={27} fill="#d98446" />
      <ellipse cx={60} cy={54} rx={15} ry={11} fill="#f6c193" />
      {/* cheeks */}
      <circle cx={39} cy={52} r={5} fill="#ff8fab" opacity={0.6} />
      <circle cx={81} cy={52} r={5} fill="#ff8fab" opacity={0.6} />
      {/* eyes */}
      {[49, 71].map((x) => (
        <g key={x}>
          <circle cx={x} cy={40} r={8} fill="white" />
          <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity }} style={{ originX: `${x}px`, originY: '40px' }}>
            <circle cx={x + (mood === 'think' ? 2 : 1)} cy={mood === 'think' ? 37 : 41} r={4.5} fill="#1d1b3a" />
            <circle cx={x + 2.5} cy={39} r={1.5} fill="white" />
          </motion.g>
        </g>
      ))}
      {/* nose */}
      <ellipse cx={60} cy={50} rx={5} ry={3.5} fill="#3b2314" />
      {/* mouth */}
      <motion.path d="M53 57 q7 7 14 0" stroke="#3b2314" strokeWidth={2.5} fill={talk ? '#9e2a2b' : 'none'} strokeLinecap="round" animate={talk ? { scaleY: [1, 1.8, 1, 1.5, 1] } : { scaleY: 1 }} transition={talk ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }} style={{ originX: '60px', originY: '57px' }} />
    </motion.svg>
  )
}
