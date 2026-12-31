// Sort it: one question ("Is it an animal?"), eight pictures. Tap yes or no; the pictures pile up into
// two columns, a simple picture graph. Then: which group has more?
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { KidShell, Stars, AllDone, useRounds, SpeakBtn } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { SORTS } from '../../data/numeracy'
import { SAY, sortCount } from '../../data/phrases'
import { activity } from '../../data/activities'
import { wordOf } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { between, pick, shuffle } from '../../lib/rand'

const ITEMS = 8
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function makeGame() {
  const s = pick(SORTS)
  let ny = between(2, 6)
  if (Math.random() < 0.2) ny = 4 // sometimes the same
  ny = Math.min(ny, s.yes.length)
  const nn = Math.min(ITEMS - ny, s.no.length)
  ny = ITEMS - nn
  const items = shuffle([...shuffle(s.yes).slice(0, ny).map((w) => ({ w, yes: true })), ...shuffle(s.no).slice(0, nn).map((w) => ({ w, yes: false }))])
  return { q: s.q, items }
}

export function Sort() {
  const act = activity('sort')
  const score = useStore((s) => s.score)
  const { round, stars, finished, next, restart } = useRounds(ITEMS + 1, 'sort')
  const [game, setGame] = useState(makeGame)
  const [wrong, setWrong] = useState<string | null>(null)
  const [missed, setMissed] = useState(false)
  const [busy, setBusy] = useState(false)
  const sorted = game.items.slice(0, Math.min(round, ITEMS))
  const yes = sorted.filter((x) => x.yes)
  const no = sorted.filter((x) => !x.yes)
  const item = round < ITEMS ? game.items[round] : null
  const more = useMemo(() => {
    const y = game.items.filter((x) => x.yes).length
    return y > ITEMS - y ? 'yes' : y < ITEMS - y ? 'no' : 'same'
  }, [game])

  useEffect(() => {
    if (finished) return
    setWrong(null)
    setMissed(false)
    const t = setTimeout(() => {
      if (round === 0) say([SAY.sortIntro, game.q, cap(wordOf(game.items[0].w)) + '?'], 300)
      else if (item) say([game.q, cap(wordOf(item.w)) + '?'], 200)
      else say(SAY.sortWhichMore)
    }, 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, finished, game])

  const sortTap = async (ans: boolean) => {
    if (!item || busy) return
    if (ans === item.yes) {
      setBusy(true)
      sfx.right()
      score('sort', act.codes, !missed)
      await say(ans ? SAY.yes : SAY.no)
      setBusy(false)
      next(!missed)
    } else {
      sfx.wrong()
      setWrong(ans ? 'yes' : 'no')
      setMissed(true)
      say([pickOne(SAY.tryAgain), game.q])
    }
  }
  const moreTap = async (ans: string) => {
    if (item || busy) return
    if (ans === more) {
      setBusy(true)
      sfx.right()
      score('sort', act.codes, !missed)
      const ny = game.items.filter((x) => x.yes).length
      await say([sortCount(ny, ITEMS - ny), more === 'same' ? SAY.same : pickOne(SAY.great)], 250)
      setBusy(false)
      next(!missed)
    } else {
      sfx.wrong()
      setMissed(true)
      setWrong(ans)
      say([SAY.lookAgain, SAY.sortWhichMore])
    }
  }

  if (finished)
    return (
      <KidShell title={act.title} color={act.color} back="/numbers">
        <AllDone color={act.color} onAgain={() => (setGame(makeGame()), restart())} back="/numbers" />
      </KidShell>
    )

  const column = (label: string, list: { w: string }[], color: string, icon: React.ReactNode) => (
    <div className="flex flex-col items-center gap-2">
      <div className="flex min-h-[22rem] w-28 flex-col-reverse items-center gap-1 rounded-[1.6rem] bg-white/70 p-2 sm:w-36">
        {list.map((x) => (
          <motion.span key={x.w} initial={{ scale: 0, y: -60 }} animate={{ scale: 1, y: 0 }} className="h-10 w-10 sm:h-11 sm:w-11">
            <Picto k={x.w} />
          </motion.span>
        ))}
      </div>
      <span className="flex items-center gap-1 rounded-full px-4 py-1.5 font-display text-xl font-bold text-white" style={{ background: color }}>
        {icon} {label} {round >= ITEMS ? `· ${list.length}` : ''}
      </span>
    </div>
  )

  return (
    <KidShell title={act.title} color={act.color} back="/numbers">
      <div className="flex flex-col items-center gap-4">
        <Stars total={ITEMS + 1} done={stars} />
        <div className="flex items-center gap-3">
          <SpeakBtn text={item ? [game.q, cap(wordOf(item.w)) + '?'] : SAY.sortWhichMore} />
          <span className="font-display text-2xl font-bold text-ink/80 sm:text-3xl">{item ? game.q : SAY.sortWhichMore}</span>
        </div>
        <div className="flex items-end justify-center gap-4 sm:gap-8">
          {column('Yes', yes, '#2ec4b6', <Check size={22} />)}
          <div className="flex flex-col items-center gap-4 self-center">
            {item ? (
              <>
                <motion.button key={item.w} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={() => say(cap(wordOf(item.w)) + '?')} className="grid h-36 w-36 place-items-center rounded-[2rem] bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] sm:h-44 sm:w-44">
                  <Picto k={item.w} />
                </motion.button>
                <div className="flex gap-3">
                  <motion.button whileTap={{ scale: 0.9 }} animate={wrong === 'yes' ? { x: [0, -8, 8, -4, 0] } : {}} onClick={() => sortTap(true)} className="grid h-20 w-20 place-items-center rounded-full bg-mint text-white shadow-[0_6px_0_0_var(--color-mint-deep)]" aria-label="Yes">
                    <Check size={44} strokeWidth={3} />
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.9 }} animate={wrong === 'no' ? { x: [0, -8, 8, -4, 0] } : {}} onClick={() => sortTap(false)} className="grid h-20 w-20 place-items-center rounded-full bg-coral text-white shadow-[0_6px_0_0_var(--color-coral-deep)]" aria-label="No">
                    <X size={44} strokeWidth={3} />
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                {[
                  ['yes', 'Yes', '#2ec4b6'],
                  ['no', 'No', '#ff6b6b'],
                  ['same', 'Same', '#9b5de5'],
                ].map(([id, l, c]) => (
                  <motion.button key={id} whileTap={{ scale: 0.92 }} animate={wrong === id ? { x: [0, -8, 8, -4, 0], opacity: 0.5 } : {}} onClick={() => moreTap(id)} className="rounded-full px-8 py-4 font-display text-2xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.18)]" style={{ background: c }}>
                    {l}
                  </motion.button>
                ))}
              </div>
            )}
          </div>
          {column('No', no, '#ff6b6b', <X size={22} />)}
        </div>
      </div>
    </KidShell>
  )
}
