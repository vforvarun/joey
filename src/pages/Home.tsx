import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Lock } from 'lucide-react'
import { Joey } from '../components/Joey'
import { Picto } from '../components/Picto'
import { say } from '../lib/voice'
import { useStore } from '../lib/store'
import { SAY } from '../data/phrases'
import { WORLDS } from '../data/activities'
import { sfx } from '../lib/fx'

const WORLD_SAY = { letters: SAY.lettersWorld, numbers: SAY.numbersWorld, me: SAY.meWorld }
const WORLD_PIC = { letters: 'tile:letters', numbers: 'tile:numbers', me: 'tile:chat' }

export function Home() {
  const nav = useNavigate()
  const { profile, stickers } = useStore()
  return (
    <div className="kid-bg min-h-dvh" style={{ ['--kid' as string]: '#ff8c42' }}>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-4">
        <div className="flex items-center justify-between gap-3">
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => nav('/stickers')} className="flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-2xl font-bold shadow-[0_5px_0_0_rgba(0,0,0,0.1)]">
            ⭐ {stickers.length}
          </motion.button>
          <button onClick={() => nav('/gate')} className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2.5 text-sm font-semibold text-ink-soft shadow-sm">
            <Lock size={16} /> Grown-ups
          </button>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2 sm:gap-6">
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => say([SAY.hello, SAY.pick])} aria-label="Say hello to Joey">
            <Joey size={160} mood="happy" />
          </motion.button>
          <div className="relative rounded-[2rem] bg-white px-6 py-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
            <div className="font-display text-3xl font-bold sm:text-4xl">
              Hi{profile.name ? ` ${profile.name}` : ''}! {profile.avatar}
            </div>
            <div className="font-display text-xl text-ink-soft">What shall we play?</div>
            <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rotate-45 bg-white" />
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {WORLDS.map((w, i) => (
            <motion.button
              key={w.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -4 }}
              onClick={() => {
                sfx.tap()
                say(WORLD_SAY[w.id])
                nav('/' + w.id)
              }}
              className="flex flex-col items-center justify-center gap-3 rounded-[2.5rem] p-6 text-white shadow-[0_10px_0_0_rgba(0,0,0,0.15)]"
              style={{ background: w.color }}
            >
              <span className="grid h-36 w-36 place-items-center rounded-[1.8rem] bg-white p-3 shadow-inner sm:h-40 sm:w-40">
                <Picto k={WORLD_PIC[w.id]} />
              </span>
              <span className="font-display text-3xl font-bold leading-tight drop-shadow-sm">{w.title}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
