// One screen for every "pick the answer" game: Joey asks, the child taps an answer.
// Right: cheer and a model sentence. Wrong: a friendly second go. Wrong again: Joey shows the answer.
import { useEffect, useMemo, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, SpeakBtn, Stars, AllDone, useRounds } from '../../components/kid'
import { ShowArea, ViewBox } from '../../components/views'
import { QUIZZES, type Question } from '../../data/quizzes'
import { activity } from '../../data/activities'
import { SAY } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'

const TOTAL = 8

export function Quiz() {
  const { id = '' } = useParams()
  const def = QUIZZES[id]
  if (!def) return <Navigate to="/" replace />
  return <QuizGame key={id} id={id} />
}

function QuizGame({ id }: { id: string }) {
  const def = QUIZZES[id]
  const act = activity(id)
  const level = useStore((s) => Math.min(s.levels[id] ?? 1, def.levels.length))
  const score = useStore((s) => s.score)
  const { round, stars, finished, next, restart } = useRounds(TOTAL, id, def.levels.length)
  const [prevAnswer, setPrevAnswer] = useState('')
  const q: Question = useMemo(() => {
    // avoid asking the same thing twice in a row
    for (let i = 0; i < 8; i++) {
      const x = def.make(level)
      if (x.answer !== prevAnswer || i === 7) return x
    }
    return def.make(level)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, level, id])
  const [wrong, setWrong] = useState<string[]>([])
  const [done, setDone] = useState<string | null>(null) // the answer, once shown
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (finished) return
    setWrong([])
    setDone(null)
    setPrevAnswer(q.answer)
    const t = setTimeout(() => say(q.ask, 350), 450)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, finished])

  const tap = async (cid: string) => {
    if (busy || done || wrong.includes(cid)) return
    setBusy(true)
    sfx.tap()
    const ok = cid === q.answer
    if (ok) {
      sfx.right()
      setDone(cid)
      if (!wrong.length) score(id, act.codes, true)
      await say([...q.reveal, pickOne(SAY.great)], 250)
      next(!wrong.length)
    } else if (!wrong.length) {
      sfx.wrong()
      setWrong([cid])
      const choice = q.choices.find((c) => c.id === cid)
      await say([...(choice?.say ? [choice.say + '?'] : []), pickOne(SAY.tryAgain), ...q.ask.slice(-1)], 250)
    } else {
      sfx.wrong()
      setWrong((w) => [...w, cid])
      setDone(q.answer)
      score(id, act.codes, false)
      await say([SAY.itWas, ...q.reveal], 300)
      next(false)
    }
    setBusy(false)
  }

  const levelChip = (
    <span className="hidden shrink-0 rounded-full bg-white px-4 py-2 font-display text-lg font-bold text-ink/70 shadow-[0_4px_0_0_rgba(0,0,0,0.1)] sm:block">
      Level {level}
    </span>
  )

  if (finished)
    return (
      <KidShell title={act.title} color={act.color} back={'/' + act.world}>
        <AllDone color={act.color} onAgain={restart} back={'/' + act.world} />
      </KidShell>
    )

  const n = q.choices.length
  const grid = q.wide || n >= 4 ? 'grid grid-cols-2 sm:grid-cols-4' : 'flex flex-wrap justify-center'
  return (
    <KidShell title={act.title} color={act.color} back={'/' + act.world} right={levelChip}>
      <div className="flex flex-col items-center gap-5">
        <Stars total={TOTAL} done={stars} />
        <div className="flex items-center gap-3">
          <SpeakBtn text={q.ask} />
          <span className="max-w-xl text-center font-display text-2xl font-bold text-ink/80 sm:text-3xl">{q.caption ?? q.ask[q.ask.length - 1]}</span>
        </div>
        {q.show && (
          <motion.div key={round} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <ShowArea show={q.show} />
          </motion.div>
        )}
        <div className={`${grid} gap-4 sm:gap-5`}>
          {q.choices.map((c) => {
            const isWrong = wrong.includes(c.id)
            const isRight = done === c.id
            return (
              <motion.button
                key={c.id + round}
                initial={{ y: 20, opacity: 0 }}
                animate={isRight ? { scale: [1, 1.12, 1], rotate: [0, -3, 3, 0], y: 0, opacity: 1 } : isWrong ? { x: [0, -8, 8, -5, 0], y: 0, opacity: 0.45 } : { y: 0, opacity: 1 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => tap(c.id)}
                disabled={busy && !isRight}
                aria-label={c.say ?? c.id}
                className={`grid min-h-32 min-w-32 place-items-center rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] sm:min-h-36 sm:min-w-36 ${isRight ? 'ring-8 ring-mint' : isWrong ? 'ring-4 ring-coral/50' : ''}`}
              >
                <ViewBox view={c.view} />
              </motion.button>
            )
          })}
        </div>
      </div>
    </KidShell>
  )
}
