// Alphabet board: tap a letter to hear its name and a word that starts with its sound.
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell } from '../../components/kid'
import { Picto } from '../../components/Picto'
import { ALPHABET, KEY_WORD } from '../../data/letters'
import { SAY, letterLine } from '../../data/phrases'
import { activity } from '../../data/activities'
import { say } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'

const COLOURS = ['#ff6b6b', '#ff9f1c', '#ffbe0b', '#7cb518', '#2ec4b6', '#00bbf9', '#3a86ff', '#9b5de5', '#f15bb5']

export function Alphabet() {
  const act = activity('alphabet')
  const logPlay = useStore((s) => s.logPlay)
  const [cur, setCur] = useState<string | null>(null)
  const [caps, setCaps] = useState(false)
  const taps = useRef(0)
  useEffect(() => {
    say(SAY.tapLetter)
  }, [])
  const tap = (l: string) => {
    sfx.tap()
    setCur(l)
    say(letterLine(l))
    if (++taps.current === 6) logPlay('alphabet')
  }
  const toggle = (
    <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCaps(!caps)} className="font-read shrink-0 rounded-full bg-white px-5 py-2.5 text-2xl font-bold text-ink shadow-[0_4px_0_0_rgba(0,0,0,0.1)]" aria-label="Capital or little letters">
      {caps ? 'Aa' : 'aA'}
    </motion.button>
  )
  return (
    <KidShell title={act.title} color={act.color} back="/letters" right={toggle}>
      <AnimatePresence mode="wait">
        {cur && (
          <motion.button key={cur} onClick={() => say(letterLine(cur))} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="mx-auto mb-5 flex items-center justify-center gap-5 rounded-[2.5rem] bg-white px-8 py-5 shadow-[0_8px_0_0_rgba(0,0,0,0.08)]">
            <span className="font-read text-[7rem] font-bold leading-none sm:text-[9rem]" style={{ color: COLOURS[ALPHABET.indexOf(cur) % COLOURS.length] }}>
              {cur.toUpperCase()}
              {cur}
            </span>
            <span className="flex flex-col items-center">
              <span className="block h-32 w-32 sm:h-40 sm:w-40">
                <Picto k={KEY_WORD[cur]} />
              </span>
              <span className="font-display text-2xl font-bold text-ink/80">{KEY_WORD[cur]}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-7 lg:grid-cols-9">
        {ALPHABET.map((l, i) => (
          <motion.button key={l} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.015 }} whileTap={{ scale: 0.88 }} onClick={() => tap(l)} className={`font-read grid aspect-square place-items-center rounded-[1.4rem] text-5xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.15)] sm:text-6xl ${cur === l ? 'ring-8 ring-white' : ''}`} style={{ background: COLOURS[i % COLOURS.length] }}>
            {caps ? l.toUpperCase() : l}
          </motion.button>
        ))}
      </div>
    </KidShell>
  )
}
