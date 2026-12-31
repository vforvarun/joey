// Fair share: tap a friend to give them one thing from the pile. When the pile is empty, Joey asks if
// it's fair; tap a thing on a plate to put it back. Then: how many does each friend get?
import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, Stars, AllDone, useRounds, SpeakBtn } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { SHARE_FRIENDS, SHARE_THINGS } from '../../data/numeracy'
import { SAY, shareAsk, shareEach, shareGot } from '../../data/phrases'
import { activity } from '../../data/activities'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { between, pick, shuffle } from '../../lib/rand'

const TOTAL = 5
const FRIENDS_BY_ROUND = [2, 2, 3, 3, 4]

export function Share() {
  const act = activity('share')
  const score = useStore((s) => s.score)
  const { round, stars, finished, next, restart } = useRounds(TOTAL, 'share')
  const setup = useMemo(() => {
    const f = FRIENDS_BY_ROUND[Math.min(round, TOTAL - 1)]
    const each = between(1, f === 4 ? 2 : 3)
    return { friends: shuffle(SHARE_FRIENDS).slice(0, f), thing: pick(SHARE_THINGS), n: f * each, each }
  }, [round])
  const [plates, setPlates] = useState<number[]>([])
  const [stage, setStage] = useState<'deal' | 'ask' | 'done'>('deal')
  const [wrongs, setWrongs] = useState<number[]>([])
  const [missed, setMissed] = useState(false)
  useEffect(() => {
    if (finished) return
    setPlates(setup.friends.map(() => 0))
    setStage('deal')
    setWrongs([])
    setMissed(false)
    const t = setTimeout(() => say([shareAsk(setup.n, setup.thing, setup.friends.length), SAY.shareTap], 300), 400)
    return () => clearTimeout(t)
  }, [setup, finished])

  const pile = setup.n - plates.reduce((a, b) => a + b, 0)
  const give = (i: number) => {
    if (stage !== 'deal' || pile <= 0) return
    sfx.tap()
    const p = plates.map((x, k) => (k === i ? x + 1 : x))
    setPlates(p)
    if (pile - 1 === 0) {
      const fair = p.every((x) => x === p[0])
      if (fair) {
        setStage('ask')
        setTimeout(() => say([SAY.same, shareEach(setup.each, setup.thing)], 250), 300)
      } else {
        setMissed(true)
        setTimeout(() => say(SAY.shareFair), 300)
      }
    }
  }
  const takeBack = (i: number) => {
    if (stage !== 'deal' || plates[i] === 0) return
    sfx.tap()
    setPlates(plates.map((x, k) => (k === i ? x - 1 : x)))
  }
  const answer = async (n: number) => {
    if (stage !== 'ask' || wrongs.includes(n)) return
    if (n === setup.each) {
      sfx.right()
      setStage('done')
      const ok = !missed && !wrongs.length
      score('share', act.codes, ok)
      await say([shareGot(setup.each, setup.thing), pickOne(SAY.great)], 250)
      next(ok)
    } else {
      sfx.wrong()
      setWrongs([...wrongs, n])
      say([pickOne(SAY.tryAgain), shareEach(setup.each, setup.thing)])
    }
  }

  if (finished)
    return (
      <KidShell title={act.title} color={act.color} back="/numbers">
        <AllDone color={act.color} onAgain={restart} back="/numbers" />
      </KidShell>
    )
  const prompt = [shareAsk(setup.n, setup.thing, setup.friends.length), SAY.shareTap]
  return (
    <KidShell title={act.title} color={act.color} back="/numbers">
      <div className="flex flex-col items-center gap-5">
        <Stars total={TOTAL} done={stars} />
        <div className="flex items-center gap-3">
          <SpeakBtn text={stage === 'ask' ? shareEach(setup.each, setup.thing) : prompt} />
          <span className="max-w-xl text-center font-display text-2xl font-bold text-ink/80 sm:text-3xl">{stage === 'ask' ? shareEach(setup.each, setup.thing) : shareAsk(setup.n, setup.thing, setup.friends.length)}</span>
        </div>
        {/* the pile */}
        <div className="flex min-h-24 flex-wrap justify-center gap-2 rounded-[2rem] bg-white/60 px-4 py-3">
          <AnimatePresence>
            {Array.from({ length: pile }, (_, k) => (
              <motion.span key={k} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, y: 40 }} className="h-16 w-16 sm:h-20 sm:w-20">
                <Picto k={setup.thing} />
              </motion.span>
            ))}
          </AnimatePresence>
          {pile === 0 && <span className="self-center font-display text-xl font-bold text-ink/40">All shared out!</span>}
        </div>
        {/* friends */}
        <div className={`grid w-full gap-3 ${setup.friends.length === 2 ? 'grid-cols-2' : setup.friends.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
          {setup.friends.map((f, i) => (
            <motion.div key={f} whileTap={{ scale: 0.96 }} onClick={() => give(i)} className={`flex cursor-pointer flex-col items-center gap-2 rounded-[2rem] bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)]`}>
              <span className="h-20 w-20 sm:h-24 sm:w-24">
                <Picto k={f} />
              </span>
              <div className="flex min-h-20 w-full flex-wrap content-start justify-center gap-1 rounded-2xl bg-cream p-2">
                {Array.from({ length: plates[i] ?? 0 }, (_, k) => (
                  <motion.button
                    key={k}
                    initial={{ scale: 0, y: -40 }}
                    animate={{ scale: 1, y: 0 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      takeBack(i)
                    }}
                    className="h-10 w-10 sm:h-12 sm:w-12"
                    aria-label="Put it back"
                  >
                    <Picto k={setup.thing} />
                  </motion.button>
                ))}
              </div>
              <span className="font-display text-2xl font-bold text-ink/70">{plates[i] ?? 0}</span>
            </motion.div>
          ))}
        </div>
        {missed && stage === 'deal' && pile === 0 && <div className="rounded-full bg-white px-5 py-2 text-center font-display text-xl font-bold text-coral">Not fair yet! Tap a {setup.thing} to put it back.</div>}
        {stage !== 'deal' && (
          <div className="flex flex-wrap justify-center gap-4">
            {[1, 2, 3].map((n) => (
              <motion.button key={n} whileTap={{ scale: 0.9 }} onClick={() => answer(n)} animate={stage === 'done' && n === setup.each ? { scale: [1, 1.15, 1] } : wrongs.includes(n) ? { opacity: 0.4 } : {}} className={`grid h-28 w-28 place-items-center rounded-[2rem] bg-white font-read text-6xl font-bold shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${stage === 'done' && n === setup.each ? 'ring-8 ring-mint' : ''}`}>
                {n}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </KidShell>
  )
}
