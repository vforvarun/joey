// Drawing every kind of question picture and answer card.
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Eye } from 'lucide-react'
import { Picto } from './Picto'
import type { View, Show } from '../data/quizzes'
import type { Shape, Position } from '../data/numeracy'
import { numWord } from '../data/numeracy'
import { say } from '../lib/voice'
import { sfx } from '../lib/fx'

// ---------------------------------------------------------------- small drawings
export function ShapeSvg({ shape, color, size = 96 }: { shape: Shape; color: string; size?: number }) {
  const s = size
  const common = { fill: color, stroke: 'rgba(0,0,0,0.18)', strokeWidth: 3 }
  return (
    <svg viewBox="0 0 100 100" width={s} height={s} aria-label={shape}>
      {shape === 'circle' && <circle cx={50} cy={50} r={40} {...common} />}
      {shape === 'square' && <rect x={12} y={12} width={76} height={76} rx={4} {...common} />}
      {shape === 'triangle' && <polygon points="50,10 92,88 8,88" strokeLinejoin="round" {...common} />}
      {shape === 'rectangle' && <rect x={4} y={26} width={92} height={48} rx={4} {...common} />}
      {shape === 'oval' && <ellipse cx={50} cy={50} rx={44} ry={28} {...common} />}
      {shape === 'star' && <polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" strokeLinejoin="round" {...common} />}
    </svg>
  )
}

const DICE: Record<number, [number, number][]> = {
  1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]],
}
/** Dots: a dice pattern up to 6, a mixed-up scatter, or (6–10) a full five plus some more. */
export function Dots({ n, layout, size = 160 }: { n: number; layout: 'dice' | 'scatter'; size?: number }) {
  let pts: [number, number][]
  if (n > 6) {
    // two rows: five on top, the rest below
    pts = [...Array.from({ length: 5 }, (_, i) => [12 + i * 19, 34] as [number, number]), ...Array.from({ length: n - 5 }, (_, i) => [12 + i * 19, 68] as [number, number])]
  } else if (layout === 'scatter') {
    const spots: [number, number][] = [[22, 30], [70, 20], [46, 52], [80, 66], [24, 78], [58, 84]]
    const seed = (n * 7) % 6
    pts = Array.from({ length: n }, (_, i) => spots[(i + seed) % 6])
  } else pts = DICE[n] ?? []
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${n} dots`}>
      <rect x={2} y={2} width={96} height={96} rx={16} fill="white" stroke="#e9e6f5" strokeWidth={3} />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={n > 6 ? 7.5 : 9.5} fill="#1d1b3a" />
      ))}
    </svg>
  )
}

/** A wiggly snake of a given length (1–7), for comparing length. */
function Snake({ len, color }: { len: number; color: string }) {
  const w = 30 + len * 34
  return (
    <svg viewBox={`0 0 ${w + 20} 50`} width={(w + 20) * 0.9} height={45}>
      <rect x={6} y={12} width={w} height={26} rx={13} fill={color} />
      <circle cx={w - 4} cy={22} r={4} fill="white" />
      <circle cx={w - 3} cy={22} r={2} fill="#1d1b3a" />
      <path d={`M${w + 6} 25 l10 -3 m-10 3 l10 3`} stroke="#e04848" strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}
function Tower({ n, color }: { n: number; color: string }) {
  return (
    <div className="flex flex-col-reverse items-center">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="h-7 w-14 rounded-md border-2 border-black/15" style={{ background: color, opacity: 0.75 + (i % 2) * 0.25 }} />
      ))}
    </div>
  )
}

/** A box with a picture on / under / in / next to / behind / in front of it. */
/** A toy box on legs, with a thing on, under, in, next to, behind or in front of it. */
function PositionScene({ k, pos, size = 150 }: { k: string; pos: Position; size?: number }) {
  const wood = '#c8915a'
  const edge = '#8a5a2b'
  const place: Record<Position, string> = {
    on: 'left-[29%] top-[0%] h-[34%] w-[42%]',
    under: 'left-[33%] top-[63%] h-[33%] w-[34%]',
    in: 'left-[30%] top-[6%] h-[40%] w-[40%]',
    'next to': 'left-[73%] top-[56%] h-[40%] w-[27%]',
    behind: 'left-[56%] top-[4%] h-[50%] w-[44%]',
    'in front of': 'left-[24%] top-[26%] h-[58%] w-[52%]',
  }
  const z = pos === 'behind' || pos === 'in' ? 1 : 5
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div className="absolute bottom-[2%] left-[2%] h-[2.5%] w-[96%] rounded-full bg-black/15" />
      {/* inside back wall (only seen above the front) */}
      <div className="absolute left-[20%] top-[30%] h-[8%] w-[60%] rounded-t-md" style={{ background: '#a8743f', zIndex: 0 }} />
      {/* legs */}
      <div className="absolute left-[23%] top-[62%] h-[34%] w-[5%] rounded-b" style={{ background: edge, zIndex: 2 }} />
      <div className="absolute right-[23%] top-[62%] h-[34%] w-[5%] rounded-b" style={{ background: edge, zIndex: 2 }} />
      <div className={`absolute ${place[pos]}`} style={{ zIndex: z }}>
        <Picto k={k} />
      </div>
      {/* front of the box */}
      <div className="absolute left-[18%] top-[36%] h-[27%] w-[64%] rounded-md border-4" style={{ background: wood, borderColor: edge, zIndex: 3 }} />
    </div>
  )
}

export function Coin({ size = 48 }: { size?: number }) {
  return (
    <svg viewBox="0 0 50 50" width={size} height={size} aria-label="one dollar coin">
      <circle cx={25} cy={25} r={23} fill="#f2c14e" stroke="#b8860b" strokeWidth={3} />
      <circle cx={25} cy={25} r={17} fill="none" stroke="#d4a017" strokeWidth={1.5} />
      <text x={25} y={31} textAnchor="middle" fontSize={16} fontWeight={700} fill="#7a5600">$1</text>
    </svg>
  )
}

function Hands({ n }: { n: number }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="block h-11 w-11">
          <Picto k="tile:clap" />
        </span>
      ))}
    </div>
  )
}

/** A collection of n pictures, laid out in a loose grid. */
function Group({ k, n, small, max = 20 }: { k: string; n: number; small?: boolean; max?: number }) {
  const cols = n <= 4 ? 2 : n <= 9 ? 3 : n <= 16 ? 4 : 5
  const cell = small ? 'h-8 w-8' : n <= 4 ? 'h-14 w-14' : n <= 9 ? 'h-11 w-11' : 'h-9 w-9'
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.min(cols, max)}, minmax(0, 1fr))` }}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={`block ${cell}`}>
          <Picto k={k} />
        </span>
      ))}
    </div>
  )
}

/** One question picture or answer card. */
export function ViewBox({ view, big }: { view: View; big?: boolean }) {
  switch (view.kind) {
    case 'pic':
      return <Picto k={view.k} className={big ? 'h-44 w-44 sm:h-56 sm:w-56' : 'h-24 w-24 sm:h-28 sm:w-28'} />
    case 'letter':
      return <span className={`font-read font-bold leading-none text-ink ${big ? 'text-[9rem] sm:text-[11rem]' : 'text-7xl sm:text-8xl'}`}>{view.text}</span>
    case 'word':
      return <span className={`font-read font-bold leading-none text-ink ${big ? 'text-8xl sm:text-9xl' : 'text-5xl sm:text-6xl'}`}>{view.text}</span>
    case 'num':
      return <span className={`font-display font-bold leading-none text-ink ${big ? 'text-[8rem]' : 'text-6xl sm:text-7xl'}`}>{view.n}</span>
    case 'dots':
      return <Dots n={view.n} layout={view.layout} size={big ? 190 : 110} />
    case 'shape':
      return <ShapeSvg shape={view.shape} color={view.color} size={big ? 170 : 100} />
    case 'claps':
      return <Hands n={view.n} />
    case 'group':
      return <Group k={view.k} n={view.n} small={view.small} />
    case 'pos':
      return <PositionScene k={view.k} pos={view.pos} size={big ? 220 : 180} />
    case 'bar':
      return <Snake len={view.len} color={view.color} />
    case 'tower':
      return <Tower n={view.n} color={view.color} />
    case 'text':
      return <span className={`font-read font-bold text-ink ${big ? 'text-5xl' : 'text-2xl sm:text-3xl'}`}>{view.text}</span>
  }
}

// ---------------------------------------------------------------- question areas
function CountUp({ k, n }: { k: string; n: number }) {
  const [counted, setCounted] = useState<number[]>([])
  const tap = (i: number) => {
    if (counted.includes(i)) return
    const c = [...counted, i]
    setCounted(c)
    sfx.pop()
    say(numWord(c.length).replace(/^\w/, (x) => x.toUpperCase()))
  }
  const cols = n <= 5 ? n : n <= 10 ? 5 : n <= 15 ? 5 : 5
  return (
    <div className="grid gap-2 rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {Array.from({ length: n }, (_, i) => {
        const at = counted.indexOf(i)
        return (
          <motion.button key={i} whileTap={{ scale: 0.85 }} onClick={() => tap(i)} className={`relative grid h-14 w-14 place-items-center rounded-2xl sm:h-16 sm:w-16 ${at >= 0 ? 'bg-mint-soft' : ''}`}>
            <Picto k={k} className={`h-full w-full transition-opacity ${at >= 0 ? 'opacity-50' : ''}`} />
            {at >= 0 && <span className="absolute inset-0 grid place-items-center font-display text-3xl font-bold text-mint-deep drop-shadow">{at + 1}</span>}
          </motion.button>
        )
      })}
    </div>
  )
}

function Flash({ view, ms }: { view: View; ms: number }) {
  const [shown, setShown] = useState(true)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    setShown(true)
    const t = setTimeout(() => setShown(false), ms + 600)
    return () => clearTimeout(t)
  }, [ms, tries, view])
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid h-[200px] w-[200px] place-items-center">
        <AnimatePresence mode="wait">
          {shown ? (
            <motion.div key="v" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
              <ViewBox view={view} big />
            </motion.div>
          ) : (
            <motion.div key="q" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grid h-[190px] w-[190px] place-items-center rounded-[1.6rem] bg-violet-soft font-display text-8xl font-bold text-violet">
              ?
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!shown && (
        <button onClick={() => setTries((t) => t + 1)} className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-xl font-bold text-violet shadow-[0_4px_0_0_rgba(0,0,0,0.1)]">
          <Eye size={24} /> Look again
        </button>
      )}
    </div>
  )
}

function Track({ nums }: { nums: (number | null)[] }) {
  return (
    <div className="flex items-center gap-2 rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
      {nums.map((n, i) => (
        <motion.div key={i} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.25 }} className={`grid h-20 w-20 place-items-center rounded-2xl border-4 font-display text-5xl font-bold sm:h-24 sm:w-24 ${n === null ? 'border-dashed border-violet bg-violet-soft text-violet' : 'border-line bg-cream text-ink'}`}>
          {n === null ? '?' : n}
        </motion.div>
      ))}
    </div>
  )
}

function Frame({ size, filled }: { size: 5 | 10; filled: number }) {
  return (
    <div className="grid gap-1.5 rounded-[1.5rem] border-4 border-ink/70 bg-white p-2" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
      {Array.from({ length: size }, (_, i) => (
        <div key={i} className="grid h-16 w-16 place-items-center rounded-xl border-2 border-ink/30 sm:h-20 sm:w-20">
          {i < filled && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.12 }} className="h-11 w-11 rounded-full bg-coral sm:h-14 sm:w-14" />}
        </div>
      ))}
    </div>
  )
}

function Hide({ k, total, out }: { k: string; total: number; out: number }) {
  return (
    <div className="flex flex-wrap items-end justify-center gap-4">
      <div className="relative">
        <Picto k="cave" className="h-44 w-44 sm:h-52 sm:w-52" />
        <span className="absolute inset-0 grid place-items-center font-display text-7xl font-bold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.5)]">?</span>
      </div>
      <div className="max-w-xs">
        <Group k={k} n={out} />
      </div>
      <div className="w-full text-center font-display text-2xl font-bold text-ink/70">{total} bears altogether</div>
    </div>
  )
}

function Sum({ k, a, b, op, coins }: { k: string; a: number; b: number; op: '+' | '-'; coins?: boolean }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    setStep(0)
    const t = setTimeout(() => setStep(1), 1800)
    return () => clearTimeout(t)
  }, [k, a, b, op])
  const item = (key: string, i: number, extra = '') => (
    <motion.span key={key} layout initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }} className={`block h-12 w-12 sm:h-14 sm:w-14 ${extra}`}>
      {coins ? <Coin size={52} /> : <Picto k={k} />}
    </motion.span>
  )
  if (op === '+') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
        <div className="flex max-w-xs flex-wrap justify-center gap-1">{Array.from({ length: a }, (_, i) => item('a' + i, i))}</div>
        {step >= 1 && (
          <>
            <span className="font-display text-5xl font-bold text-mint">+</span>
            <motion.div initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex max-w-xs flex-wrap justify-center gap-1 rounded-2xl bg-mint-soft p-1">
              {Array.from({ length: b }, (_, i) => item('b' + i, i))}
            </motion.div>
          </>
        )}
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center gap-2 rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
      {coins && (
        <div className="flex items-center gap-2 font-display text-xl font-bold text-ink/70">
          <Picto k={k} className="h-14 w-14" /> costs {b}
          <Coin size={30} />
        </div>
      )}
      <div className="flex max-w-md flex-wrap justify-center gap-1">
        {Array.from({ length: a }, (_, i) => {
          const goes = i >= a - b
          return (
            <motion.span key={i} animate={step >= 1 && goes ? { y: -30, opacity: 0.18, scale: 0.8 } : { y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: goes ? (i - (a - b)) * 0.2 : 0 }} className="block h-12 w-12 sm:h-14 sm:w-14">
              {coins ? <Coin size={52} /> : <Picto k={k} />}
            </motion.span>
          )
        })}
      </div>
    </div>
  )
}

function Pattern({ items }: { items: View[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
      {items.map((v, i) => (
        <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.12 }} className="grid h-16 w-16 place-items-center sm:h-20 sm:w-20 [&_img]:h-full [&_img]:w-full [&_svg]:h-full [&_svg]:w-full">
          <ViewBox view={v} />
        </motion.span>
      ))}
      <span className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-dashed border-violet bg-violet-soft font-display text-4xl font-bold text-violet sm:h-20 sm:w-20">?</span>
    </div>
  )
}

/** The question area of a quiz. */
export function ShowArea({ show }: { show: Show }) {
  switch (show.kind) {
    case 'view':
      return (
        <div className="grid min-h-48 min-w-48 place-items-center rounded-[2.5rem] bg-white px-8 py-5 shadow-[0_8px_0_0_rgba(0,0,0,0.1)]">
          <ViewBox view={show.view} big />
        </div>
      )
    case 'count':
      return <CountUp key={show.k + show.n} k={show.k} n={show.n} />
    case 'flash':
      return <Flash view={show.view} ms={show.ms} />
    case 'track':
      return <Track nums={show.nums} />
    case 'frame':
      return <Frame size={show.size} filled={show.filled} />
    case 'hide':
      return <Hide k={show.k} total={show.total} out={show.out} />
    case 'sum':
      return <Sum k={show.k} a={show.a} b={show.b} op={show.op} coins={show.coins} />
    case 'pattern':
      return <Pattern items={show.items} />
  }
}
