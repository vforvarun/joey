// Finger tracing: a big grey letter (or the child's name) to trace. Joey checks that most of the grey
// line has been covered without scribbling everywhere, then cheers.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Eraser } from 'lucide-react'
import { KidShell, BigBtn } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { LETTER_GROUPS, KEY_WORD } from '../../data/letters'
import { numWord } from '../../data/numeracy'
import { Dots } from '../../components/views'
import { SAY, letterLine, numberLine } from '../../data/phrases'
import { activity } from '../../data/activities'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx, celebrate } from '../../lib/fx'

// Three sets to trace: little letters (in teaching order), capital letters, and numbers 0–20.
type TraceSet = 'letters' | 'capitals' | 'numbers'
const LITTLE = LETTER_GROUPS.flat()
const SETS: Record<TraceSet, { label: string; items: string[] }> = {
  letters: { label: 'abc', items: LITTLE },
  capitals: { label: 'ABC', items: LITTLE.map((l) => l.toUpperCase()) },
  numbers: { label: '123', items: Array.from({ length: 21 }, (_, i) => String(i)) },
}
const setOf = (what: string): TraceSet | 'name' => (what === 'name' ? 'name' : /^\d+$/.test(what) ? 'numbers' : what === what.toUpperCase() ? 'capitals' : 'letters')
const isSet = (x: string | null): x is TraceSet => x === 'letters' || x === 'capitals' || x === 'numbers'
const homeOf = (set: TraceSet) => (set === 'letters' ? '/write' : `/write?set=${set}`)

export function WriteHome() {
  const nav = useNavigate()
  const [params, setParams] = useSearchParams()
  const set: TraceSet = isSet(params.get('set')) ? (params.get('set') as TraceSet) : 'letters'
  const act = activity(set === 'numbers' ? 'tracenum' : 'write')
  const { profile, traced } = useStore()
  useEffect(() => {
    say(set === 'numbers' ? SAY.pickNumber : SAY.pickLetter)
  }, [set])
  return (
    <KidShell title={act.title} color={act.color} back={set === 'numbers' ? '/numbers' : '/letters'}>
      <div className="mb-5 flex justify-center gap-3">
        {(Object.keys(SETS) as TraceSet[]).map((k) => (
          <motion.button key={k} whileTap={{ scale: 0.92 }} onClick={() => (sfx.tap(), setParams(k === 'letters' ? {} : { set: k }, { replace: true }))} className={`font-read rounded-full px-6 py-3 text-3xl font-bold shadow-[0_5px_0_0_rgba(0,0,0,0.12)] ${set === k ? 'text-white' : 'bg-white text-ink/70'}`} style={set === k ? { background: act.color } : {}}>
            {SETS[k].label}
          </motion.button>
        ))}
      </div>
      {profile.name && set !== 'numbers' && (
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => nav('/write/name')} className="mb-5 flex w-full items-center justify-center gap-4 rounded-[2rem] bg-white px-6 py-4 shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
          <span className="h-16 w-16">
            <Picto k="tile:write" />
          </span>
          <span className="font-read text-5xl font-bold" style={{ color: act.color }}>
            {nameText(profile.name)}
          </span>
          {traced.name ? <span className="text-3xl">⭐</span> : null}
        </motion.button>
      )}
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-7 lg:grid-cols-9">
        {SETS[set].items.map((l) => (
          <motion.button key={l} whileTap={{ scale: 0.88 }} onClick={() => nav('/write/' + l)} className={`font-read relative grid aspect-square place-items-center rounded-[1.4rem] bg-white font-bold shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${l.length > 1 ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl'}`} style={{ color: act.color }}>
            {l}
            {traced[l] ? <span className="absolute right-1 top-0 text-base">⭐</span> : null}
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">
        Grown-up tip:{' '}
        {set === 'numbers'
          ? 'count out loud as your child traces, then find that many things around the house. Most numerals start at the top.'
          : set === 'capitals'
            ? 'children mostly write little letters at school; capitals are for the start of their name and sentences.'
            : 'letters are in the order many Victorian schools teach them. Say the sound as your child traces.'}
      </p>
    </KidShell>
  )
}

const nameText = (n: string) => {
  const t = n.trim().split(/\s+/)[0] ?? ''
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()
}

/** Sample points (in CSS pixels) of a drawn shape. */
function samples(draw: (c: CanvasRenderingContext2D) => void, w: number, h: number, step: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d', { willReadFrequently: true })!
  draw(x)
  const d = x.getImageData(0, 0, w, h).data
  const pts: number[] = []
  for (let y = 0; y < h; y += step) for (let xx = 0; xx < w; xx += step) if (d[(y * w + xx) * 4 + 3] > 40) pts.push(y * w + xx)
  return pts
}

export function WriteLetter() {
  const { what = 'a' } = useParams()
  const nav = useNavigate()
  const kind = setOf(what)
  const isName = kind === 'name'
  const isNum = kind === 'numbers'
  const act = activity(isNum ? 'tracenum' : 'write')
  const { profile, trace, earnSticker, logPlay, score } = useStore()
  const text = isName ? nameText(profile.name) || 'Joey' : what
  const lower = what.toLowerCase()
  const spoken = isName ? SAY.traceName : isNum ? [numberLine(+what), SAY.traceNumber] : kind === 'capitals' ? [letterLine(lower), SAY.traceBig] : [letterLine(lower), SAY.traceIt]
  const wrap = useRef<HTMLDivElement>(null)
  const guide = useRef<HTMLCanvasElement>(null)
  const ink = useRef<HTMLCanvasElement>(null)
  const geo = useRef({ w: 0, h: 0, font: 0, line: 0, pts: [] as number[], near: new Set<number>() })
  const drawing = useRef(false)
  const last = useRef<[number, number] | null>(null)
  const [state, setState] = useState<'go' | 'done'>('go')
  const [ready, setReady] = useState(false)
  const done = useRef(0)

  const layout = useCallback(async () => {
    const el = wrap.current
    if (!el || !guide.current || !ink.current) return
    await document.fonts.load('700 200px Andika').catch(() => {})
    const w = Math.floor(el.clientWidth)
    const h = Math.min(420, Math.max(260, Math.floor(window.innerHeight * 0.45)))
    const dpr = window.devicePixelRatio || 1
    for (const c of [guide.current, ink.current]) {
      c.width = w * dpr
      c.height = h * dpr
      c.style.width = w + 'px'
      c.style.height = h + 'px'
      c.getContext('2d')!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    // biggest font whose actual letter shapes fit the box, centred on their outline
    const m = guide.current.getContext('2d')!
    const fit = (size: number) => {
      m.font = `700 ${size}px Andika, sans-serif`
      const t = m.measureText(text)
      return { w: t.actualBoundingBoxLeft + t.actualBoundingBoxRight, up: t.actualBoundingBoxAscent, down: t.actualBoundingBoxDescent, left: t.actualBoundingBoxLeft }
    }
    let font = 100
    const b100 = fit(font)
    font = Math.min((h * 0.8 * 100) / (b100.up + b100.down), (w * 0.88 * 100) / b100.w)
    const bb = fit(font)
    const x0 = (w - bb.w) / 2 + bb.left
    const y0 = (h - (bb.up + bb.down)) / 2 + bb.up
    const line = Math.max(14, Math.min(font * 0.11, 40))
    const paint = (c: CanvasRenderingContext2D, extra = 0) => {
      c.font = `700 ${font}px Andika, sans-serif`
      c.textAlign = 'left'
      c.textBaseline = 'alphabetic'
      c.fillStyle = '#000'
      c.fillText(text, x0, y0)
      if (extra) {
        c.lineWidth = extra
        c.lineJoin = 'round'
        c.strokeStyle = '#000'
        c.strokeText(text, x0, y0)
      }
    }
    // visible guide
    m.clearRect(0, 0, w, h)
    m.save()
    m.font = `700 ${font}px Andika, sans-serif`
    m.textAlign = 'left'
    m.fillStyle = '#e4e1f2'
    m.fillText(text, x0, y0)
    m.setLineDash([6, 8])
    m.lineWidth = 2
    m.strokeStyle = '#b9b4d6'
    m.strokeText(text, x0, y0)
    m.restore()
    const step = 6
    geo.current = { w, h, font, line, pts: samples((c) => paint(c), w, h, step), near: new Set(samples((c) => paint(c, line * 2.4), w, h, step)) }
    ink.current.getContext('2d')!.clearRect(0, 0, w, h)
    setReady(true)
  }, [text])

  useEffect(() => {
    setState('go')
    layout()
    say(spoken)
    const r = () => layout()
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [layout, what]) // eslint-disable-line react-hooks/exhaustive-deps

  const pos = (e: React.PointerEvent): [number, number] => {
    const r = ink.current!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }
  const down = (e: React.PointerEvent) => {
    if (state === 'done') return
    ;(e.target as Element).setPointerCapture(e.pointerId)
    drawing.current = true
    last.current = pos(e)
    move(e)
  }
  const move = (e: React.PointerEvent) => {
    if (!drawing.current || !last.current) return
    const c = ink.current!.getContext('2d')!
    const p = pos(e)
    c.strokeStyle = act.color
    c.lineWidth = geo.current.line
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.beginPath()
    c.moveTo(...last.current)
    c.lineTo(...p)
    c.stroke()
    last.current = p
  }
  const up = () => {
    if (!drawing.current) return
    drawing.current = false
    check()
  }
  const check = () => {
    const { w, h, pts, near } = geo.current
    if (!pts.length) return
    const dpr = window.devicePixelRatio || 1
    const W = ink.current!.width
    const d = ink.current!.getContext('2d')!.getImageData(0, 0, W, ink.current!.height).data
    const at = (i: number) => {
      const x = i % w
      const y = Math.floor(i / w)
      return d[(Math.floor(y * dpr) * W + Math.floor(x * dpr)) * 4 + 3] > 40
    }
    const covered = pts.filter(at).length / pts.length
    let inked = 0
    let outside = 0
    for (let y = 0; y < h; y += 6)
      for (let x = 0; x < w; x += 6) {
        const i = y * w + x
        if (at(i)) {
          inked++
          if (!near.has(i)) outside++
        }
      }
    // lots of ink off the letter = scribbling; small slips are fine
    if (inked && outside / inked > 0.3 && outside > pts.length * 0.4) {
      sfx.wrong()
      say(SAY.traceMore)
      clear()
      return
    }
    if (covered >= (isName ? 0.72 : 0.8)) win()
  }
  const win = () => {
    setState('done')
    sfx.right()
    celebrate()
    trace(isName ? 'name' : what)
    score(act.id, act.codes, true)
    say([SAY.traceGreat, pickOne(SAY.great)])
    done.current++
    if (isName || done.current % 3 === 0) {
      logPlay(act.id)
      setTimeout(() => earnSticker(), 1800)
    }
  }
  const clear = () => {
    const { w, h } = geo.current
    ink.current?.getContext('2d')!.clearRect(0, 0, w, h)
    setState('go')
  }
  const nextLetter = () => {
    const items = SETS[kind as TraceSet].items
    nav('/write/' + items[(items.indexOf(what) + 1) % items.length], { replace: true })
  }

  // switch between little and capital letter
  const right =
    kind === 'letters' || kind === 'capitals' ? (
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => nav('/write/' + (kind === 'letters' ? what.toUpperCase() : lower), { replace: true })} className="font-read shrink-0 rounded-full bg-white px-5 py-2.5 text-2xl font-bold text-ink shadow-[0_4px_0_0_rgba(0,0,0,0.1)]" aria-label="Capital or little letter">
        {kind === 'letters' ? 'A' : 'a'}
      </motion.button>
    ) : undefined
  const back = isName ? '/write' : homeOf(kind as TraceSet)

  return (
    <KidShell title={isName ? 'My name' : act.title} color={act.color} back={back} right={right} mood={state === 'done' ? 'happy' : 'idle'}>
      <div className="flex flex-col items-center gap-4">
        {(kind === 'letters' || kind === 'capitals') && (
          <button onClick={() => say(letterLine(lower))} className="flex items-center gap-3 rounded-full bg-white px-5 py-2 shadow-sm">
            <span className="h-12 w-12">
              <Picto k={KEY_WORD[lower]} />
            </span>
            <span className="font-display text-xl font-bold text-ink/70">{KEY_WORD[lower]}</span>
          </button>
        )}
        {isNum && (
          <button onClick={() => say(numberLine(+what))} className="flex items-center gap-3 rounded-full bg-white px-5 py-2 shadow-sm">
            {+what >= 1 && +what <= 10 && <Dots n={+what} layout="dice" size={52} />}
            <span className="font-display text-xl font-bold text-ink/70">{numWord(+what)}</span>
          </button>
        )}
        <div ref={wrap} className="relative w-full overflow-hidden rounded-[2.5rem] bg-white shadow-[0_8px_0_0_rgba(0,0,0,0.08)]" style={{ touchAction: 'none' }}>
          <canvas ref={guide} className="block" />
          <canvas ref={ink} className={`absolute inset-0 ${ready ? '' : 'opacity-0'}`} style={{ touchAction: 'none' }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <BigBtn color="#9b5de5" onClick={clear}>
            <span className="inline-flex items-center gap-2">
              <Eraser /> {state === 'done' ? 'Again' : 'Clear'}
            </span>
          </BigBtn>
          {state === 'done' && !isName && <BigBtn onClick={nextLetter}>{isNum ? 'Next number →' : 'Next letter →'}</BigBtn>}
          {state === 'done' && isName && <BigBtn onClick={() => nav('/write')}>More letters</BigBtn>}
        </div>
        <p className="max-w-xl text-center text-sm text-ink/60">Grown-up tip: {isName ? 'start with a capital letter, then little letters. Any letters from their name are a great start.' : isNum ? 'start at the top and say the number as your child traces. Then count out that many fingers or toys.' : 'start at the top. Say the sound as your child traces, and make it big — arms, sand and paint count too!'}</p>
      </div>
    </KidShell>
  )
}
