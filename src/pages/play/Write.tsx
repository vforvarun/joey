// Finger tracing of letters, capitals, numbers and the child's name: Joey shows how (start dot, arrows,
// a demo), the line fills with colour as the child follows it, and a big "Well done!" shows at the end.
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Eraser, Play } from 'lucide-react'
import { Tracer, type TracerHandle } from '../../components/Tracer'
import { Handwriting } from '../../components/Handwriting'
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
  const { profile, traced, setProfile } = useStore()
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
      <div className="mb-5 flex items-center justify-center gap-2 text-sm font-semibold text-ink/60">
        Writing style
        <div className="flex rounded-full bg-white p-1 shadow-sm">
          {(
            [
              ['print', 'Print'],
              ['vmc', 'Vic Modern Cursive'],
            ] as const
          ).map(([v, label]) => (
            <button key={v} onClick={() => (sfx.tap(), setProfile({ hand: v }))} className={`rounded-full px-4 py-1.5 ${profile.hand === v ? 'text-white' : 'text-ink/60'}`} style={profile.hand === v ? { background: act.color } : {}} aria-pressed={profile.hand === v}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {profile.name && set !== 'numbers' && (
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => nav('/write/name')} className="mb-5 flex w-full items-center justify-center gap-4 rounded-[2rem] bg-white px-6 py-4 shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
          <span className="h-16 w-16">
            <Picto k="tile:write" />
          </span>
          <span className="font-read text-5xl font-bold" style={{ color: act.color }}>
            {profile.hand === 'vmc' ? <Handwriting text={nameText(profile.name)} hand="vmc" height={72} /> : nameText(profile.name)}
          </span>
          {traced.name ? <span className="text-3xl">⭐</span> : null}
        </motion.button>
      )}
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-7 lg:grid-cols-9">
        {SETS[set].items.map((l) => (
          <motion.button key={l} whileTap={{ scale: 0.88 }} onClick={() => nav('/write/' + l)} className={`font-read relative grid aspect-square place-items-center rounded-[1.4rem] bg-white font-bold shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${l.length > 1 ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl'}`} style={{ color: act.color }}>
            {profile.hand === 'vmc' ? <Handwriting text={l} hand="vmc" height={l.length > 1 ? 64 : 86} /> : l}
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
  const tracer = useRef<TracerHandle>(null)
  const [done, setDone] = useState(false)
  const [round, setRound] = useState(0)
  const count = useRef(0)
  const lastHint = useRef(0)
  const [h, setH] = useState(360)

  useEffect(() => {
    const r = () => setH(Math.min(440, Math.max(240, Math.floor(window.innerHeight * 0.46))))
    r()
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [])
  // say the letter, then show how to write it
  useEffect(() => {
    setDone(false)
    let cancel = false
    ;(async () => {
      await say([...(Array.isArray(spoken) ? spoken : [spoken]), SAY.watchMe], 200)
      if (!cancel) tracer.current?.demo()
    })()
    return () => {
      cancel = true
    }
  }, [what]) // eslint-disable-line react-hooks/exhaustive-deps

  const win = () => {
    setDone(true)
    sfx.right()
    celebrate()
    trace(isName ? 'name' : what)
    score(act.id, act.codes, true)
    say([SAY.traceGreat, pickOne(SAY.great)])
    count.current++
    if (isName || count.current % 3 === 0) {
      logPlay(act.id)
      setTimeout(() => earnSticker(), 2200)
    }
  }
  const again = () => {
    sfx.tap()
    tracer.current?.reset()
    setRound((r) => r + 1)
    setDone(false)
  }
  const next = () => {
    const items = SETS[kind as TraceSet].items
    nav('/write/' + items[(items.indexOf(what) + 1) % items.length], { replace: true })
  }
  const offStart = () => {
    if (Date.now() - lastHint.current < 5000) return
    lastHint.current = Date.now()
    say(SAY.traceStart)
  }

  // switch between little and capital letter
  const right =
    kind === 'letters' || kind === 'capitals' ? (
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => nav('/write/' + (kind === 'letters' ? what.toUpperCase() : lower), { replace: true })} className="font-read shrink-0 rounded-full bg-white px-5 py-2.5 text-2xl font-bold text-ink shadow-[0_4px_0_0_rgba(0,0,0,0.1)]" aria-label="Capital or little letter">
        {profile.hand === 'vmc' ? <Handwriting text={kind === 'letters' ? 'A' : 'a'} hand="vmc" height={40} weight={10} /> : kind === 'letters' ? 'A' : 'a'}
      </motion.button>
    ) : undefined
  const back = isName ? '/write' : homeOf(kind as TraceSet)

  return (
    <KidShell title={isName ? 'My name' : act.title} color={act.color} back={back} right={right} mood={done ? 'happy' : 'idle'}>
      <div className="flex select-none flex-col items-center gap-4">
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
        <div className="relative w-full overflow-hidden rounded-[2.5rem] bg-white px-2 shadow-[0_8px_0_0_rgba(0,0,0,0.08)]">
          <Tracer key={what + round + profile.hand} ref={tracer} hand={profile.hand} text={text} color={act.color} height={h} onDone={win} onStroke={() => sfx.tap()} onOffStart={offStart} />
          <AnimatePresence>
            {done && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center bg-white/60 backdrop-blur-[1px]">
                <motion.div initial={{ scale: 0.5, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5 }} className="flex flex-col items-center gap-3 rounded-[2rem] bg-white px-8 py-6 shadow-[var(--shadow-lift)]">
                  <div className="text-5xl">⭐⭐⭐</div>
                  <div className="font-display text-4xl font-bold" style={{ color: act.color }}>
                    Well done!
                  </div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <BigBtn color="#9b5de5" onClick={again}>
                      Again
                    </BigBtn>
                    {isName ? <BigBtn onClick={() => nav('/write')}>More letters</BigBtn> : <BigBtn onClick={next}>{isNum ? 'Next number →' : 'Next letter →'}</BigBtn>}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {!done && (
          <div className="flex flex-wrap justify-center gap-4">
            <BigBtn color="#9b5de5" onClick={() => (sfx.tap(), say(SAY.watchMe), tracer.current?.demo())}>
              <span className="inline-flex items-center gap-2">
                <Play /> Show me
              </span>
            </BigBtn>
            <BigBtn color="#ff6b6b" onClick={again}>
              <span className="inline-flex items-center gap-2">
                <Eraser /> Start again
              </span>
            </BigBtn>
          </div>
        )}
        <p className="max-w-xl text-center text-sm text-ink/60">Grown-up tip: start at the green dot and follow the arrows — the line fills with colour as your child goes. {isName ? 'Capital letter first, then little letters.' : isNum ? 'Say the number as your child traces, then count out that many fingers or toys.' : 'Say the sound as your child traces. Big movements in the air, sand or paint help too!'}</p>
      </div>
    </KidShell>
  )
}
