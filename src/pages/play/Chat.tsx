// Chat time: Joey asks friendly questions like a teacher might at a first meeting. The child answers out
// loud to their grown-up; nothing is recorded or marked. Six cards a go, always starting with "Hello!".
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, SpeakBtn, BigBtn, AllDone } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { CHAT, type ChatCard } from '../../data/chat'
import { SAY } from '../../data/phrases'
import { activity } from '../../data/activities'
import { say } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { shuffle } from '../../lib/rand'

const PER_GO = 6
const deal = (): ChatCard[] => [CHAT[0], ...shuffle(CHAT.slice(1)).slice(0, PER_GO - 1)]

export function Chat() {
  const act = activity('chat')
  const { logPlay, earnSticker } = useStore()
  const [cards, setCards] = useState(deal)
  const [n, setN] = useState(0)
  const card = cards[n]
  useEffect(() => {
    if (!card) return
    const t = setTimeout(() => say(n === 0 ? [SAY.chatIntro, card.ask] : card.ask, 400), 350)
    return () => clearTimeout(t)
  }, [n, card])
  const next = () => {
    sfx.tap()
    if (n + 1 < cards.length) {
      say(SAY.chatNext)
      setN(n + 1)
    } else {
      setN(n + 1)
      say(SAY.chatDone)
      logPlay('chat')
      setTimeout(() => earnSticker(), 2200)
    }
  }
  if (!card)
    return (
      <KidShell title={act.title} color={act.color} back="/me">
        <AllDone color={act.color} onAgain={() => (setCards(deal()), setN(0))} back="/me" />
      </KidShell>
    )
  return (
    <KidShell title={act.title} color={act.color} back="/me" mood="happy">
      <div className="flex flex-col items-center gap-5">
        <div className="flex gap-2">
          {cards.map((_, k) => (
            <span key={k} className={`h-3 w-3 rounded-full ${k <= n ? 'bg-ink/70' : 'bg-ink/20'}`} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={card.id} initial={{ x: 80, opacity: 0, rotate: 3 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: -80, opacity: 0, rotate: -3 }} className="flex w-full max-w-2xl flex-col items-center gap-4 rounded-[2.5rem] bg-white p-6 shadow-[0_10px_0_0_rgba(0,0,0,0.08)]">
            {card.kind === 'do' && <span className="rounded-full bg-sun px-4 py-1 font-display text-lg font-bold">Let’s do it!</span>}
            <span className="grid h-44 w-44 place-items-center sm:h-52 sm:w-52">{card.pic.startsWith('num:') ? <span className="font-read text-[8rem] font-bold leading-none text-sky">{card.pic.slice(4)}</span> : <Picto k={card.pic} />}</span>
            <div className="text-center font-display text-3xl font-bold leading-snug">{card.ask}</div>
            <SpeakBtn text={card.ask} />
          </motion.div>
        </AnimatePresence>
        <BigBtn color={act.color} onClick={next}>
          {n + 1 < cards.length ? 'Next →' : 'Finished!'}
        </BigBtn>
        <div className="mx-auto max-w-2xl rounded-2xl bg-white/70 px-4 py-2 text-center text-sm text-ink/70">Grown-up: {card.tip} Any answer is a good answer, in any language.</div>
      </div>
    </KidShell>
  )
}
