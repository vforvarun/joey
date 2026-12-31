// Count up, count down: saying the number sequence forwards and backwards. First Joey counts and the
// child joins in; then it's the child's turn: say the next number out loud, then tap to check.
// Nothing listens to or marks the child's voice — the grown-up does the listening.
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, BigBtn, AllDone } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { SAY, numberLine, countFrom } from '../../data/phrases'
import { activity } from '../../data/activities'
import { say, stopSay } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx, celebrate } from '../../lib/fx'
import { between } from '../../lib/rand'

interface Mode {
  id: string
  title: string
  sample: string
  down: boolean
  make: () => number[]
}
const range = (a: number, b: number) => (a <= b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : Array.from({ length: a - b + 1 }, (_, i) => a - i))
export const COUNT_MODES: Mode[] = [
  { id: 'up10', title: 'Count up to 10', sample: '1 2 3', down: false, make: () => range(1, 10) },
  { id: 'up20', title: 'Count up to 20', sample: '11 12 13', down: false, make: () => range(1, 20) },
  { id: 'on', title: 'Count on', sample: '6 7 8', down: false, make: () => { const s = between(3, 12); return range(s, s + 7) } },
  { id: 'down5', title: 'Count down from 5', sample: '5 4 3', down: true, make: () => range(5, 0) },
  { id: 'down10', title: 'Count down from 10', sample: '10 9 8', down: true, make: () => range(10, 0) },
  { id: 'down20', title: 'Count down from 20', sample: '20 19 18', down: true, make: () => range(20, 0) },
]

export function CountingHome() {
  const nav = useNavigate()
  const act = activity('counting')
  useEffect(() => {
    say(SAY.countPick)
  }, [])
  return (
    <KidShell title={act.title} color={act.color} back="/numbers">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {COUNT_MODES.map((m) => (
          <motion.button key={m.id} whileTap={{ scale: 0.94 }} onClick={() => (sfx.tap(), say(m.title), nav('/counting/' + m.id))} className="flex flex-col items-center gap-2 rounded-[2rem] p-5 text-white shadow-[0_8px_0_0_rgba(0,0,0,0.15)]" style={{ background: m.down ? '#9b5de5' : act.color }}>
            <span className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-read text-3xl font-bold text-ink sm:text-4xl">
              {m.sample} <span className="text-2xl">{m.down ? '🚀' : '➜'}</span>
            </span>
            <span className="text-center font-display text-xl font-bold leading-tight drop-shadow-sm sm:text-2xl">{m.title}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: count together first. On “your turn”, let your child say the number out loud before tapping — the tap shows if they were right. Counting down is harder than counting up; start with “down from 5”. Counting in your home language is great practice too.</p>
    </KidShell>
  )
}

export function CountingGame() {
  const { mode = '' } = useParams()
  const m = COUNT_MODES.find((x) => x.id === mode)
  if (!m) return <Navigate to="/counting" replace />
  return <Game key={m.id} m={m} />
}

function Game({ m }: { m: Mode }) {
  const act = activity('counting')
  const { logPlay, earnSticker } = useStore()
  const [nums, setNums] = useState(m.make)
  const [stage, setStage] = useState<'listen' | 'turn' | 'blast' | 'done'>('listen')
  const [lit, setLit] = useState(-1) // tile Joey is saying (listen) or last revealed (turn)
  const [shown, setShown] = useState(1) // your turn: how many tiles are uncovered
  const alive = useRef(true)
  const run = useRef(0) // each count-along gets an id, so "My turn" can stop it
  useEffect(() => () => void (alive.current = false), [])

  // Joey counts, lighting each tile
  const listen = async (seq = nums) => {
    const id = ++run.current
    const live = () => alive.current && run.current === id
    setStage('listen')
    setLit(-1)
    await say(m.id === 'on' ? [countFrom(seq[0]), SAY.countWithMe] : m.down ? SAY.countDownIntro : SAY.countUpIntro, 200)
    for (let i = 0; i < seq.length && live(); i++) {
      setLit(i)
      sfx.tap()
      await say(numberLine(seq[i]))
      await wait(m.down ? 450 : 300)
    }
    if (!live()) return
    if (m.down) await say(SAY.blastOff)
    await wait(400)
    if (live()) startTurn(seq)
  }
  const startTurn = (seq = nums) => {
    run.current++
    stopSay()
    setStage('turn')
    setShown(1)
    setLit(0)
    say(SAY.countYourTurn)
  }
  useEffect(() => {
    const t = setTimeout(() => listen(), 500)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const reveal = async (i: number) => {
    if (stage !== 'turn' || i !== shown) return
    sfx.right()
    setShown(i + 1)
    setLit(i)
    await say(numberLine(nums[i]))
    if (i + 1 === nums.length) {
      celebrate()
      logPlay('counting')
      if (m.down) {
        setStage('blast')
        await say(SAY.blastOff)
        await wait(1600)
      } else await say(SAY.countDone)
      if (!alive.current) return
      setStage('done')
      setTimeout(() => earnSticker(), 600)
    }
  }

  if (stage === 'done')
    return (
      <KidShell title={m.title} color={act.color} back="/counting">
        <AllDone color={act.color} onAgain={() => { const n = m.make(); setNums(n); setTimeout(() => listen(n), 300) }} back="/counting" />
      </KidShell>
    )

  return (
    <KidShell title={m.title} color={act.color} back="/counting" mood={stage === 'blast' ? 'happy' : 'idle'}>
      <div className="flex flex-col items-center gap-6">
        <div className="rounded-full bg-white px-6 py-2 font-display text-2xl font-bold text-ink/80 shadow-sm">
          {stage === 'listen' ? '👂 Count with Joey!' : stage === 'turn' ? '🗣️ Your turn: say it, then tap!' : '🚀 Blast off!'}
        </div>
        <div className="relative flex w-full flex-wrap justify-center gap-3">
          {nums.map((n, i) => {
            const hidden = stage === 'turn' && i >= shown
            const next = stage === 'turn' && i === shown
            const on = i === lit
            return (
              <motion.button
                key={i}
                onClick={() => reveal(i)}
                animate={on ? { scale: [1, 1.2, 1.08], y: -6 } : next ? { scale: [1, 1.08, 1] } : { scale: 1, y: 0 }}
                transition={next ? { duration: 1, repeat: Infinity } : { duration: 0.35 }}
                className={`font-read grid h-20 w-20 place-items-center rounded-[1.4rem] text-4xl font-bold shadow-[0_6px_0_0_rgba(0,0,0,0.12)] sm:h-24 sm:w-24 sm:text-5xl ${hidden ? (next ? 'bg-sun text-ink/50 ring-4 ring-white' : 'bg-white/60 text-ink/25') : on ? 'text-white' : 'bg-white text-ink'}`}
                style={on && !hidden ? { background: m.down ? '#9b5de5' : act.color } : {}}
                aria-label={hidden ? 'Hidden number' : String(n)}
              >
                {hidden ? '?' : n}
              </motion.button>
            )
          })}
        </div>
        {m.down && (
          <AnimatePresence>
            <motion.div key="rocket" className="h-28 w-28" animate={stage === 'blast' ? { y: -900, rotate: [0, -3, 3, 0] } : { y: [0, -4, 0] }} transition={stage === 'blast' ? { duration: 1.6, ease: 'easeIn' } : { duration: 1.2, repeat: Infinity }}>
              <Picto k="rocket" />
            </motion.div>
          </AnimatePresence>
        )}
        {stage === 'listen' && (
          <BigBtn color="#9b5de5" onClick={() => startTurn()}>
            My turn →
          </BigBtn>
        )}
        {stage === 'turn' && shown > 1 && <p className="text-center text-sm text-ink/60">Grown-up: listen for the number before the tap. Stuck? Count back up from the start together.</p>}
      </div>
    </KidShell>
  )
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
