import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell } from '../components/kid'
import { Picto } from '../components/Picto'
import { say } from '../lib/voice'
import { useStore } from '../lib/store'
import { ACTIVITIES, WORLDS, type World as W } from '../data/activities'
import { sfx } from '../lib/fx'

// Extra shortcuts for "All about me": things to practise before meeting the teacher.
const EXTRA: Record<W, { id: string; title: string; color: string; route: string; pic: string }[]> = {
  letters: [],
  numbers: [],
  me: [
    { id: 'myname', title: 'Write my name', color: '#00bbf9', route: '/write/name', pic: 'tile:write' },
    { id: 'schoolstory', title: 'Joey Goes to School', color: '#7cb518', route: '/stories/school', pic: 'school' },
    { id: 'stickers', title: 'My stickers', color: '#ffbe0b', route: '/stickers', pic: 'tile:stickers' },
  ],
}

export function World({ id }: { id: W }) {
  const nav = useNavigate()
  const levels = useStore((s) => s.levels)
  const w = WORLDS.find((x) => x.id === id)!
  const acts = [...ACTIVITIES.filter((a) => a.world === id).map((a) => ({ ...a, pic: 'tile:' + a.id })), ...EXTRA[id].map((e) => ({ ...e, levels: undefined }))]
  return (
    <KidShell title={w.title} color={w.color}>
      <div className={`grid gap-4 ${'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
        {acts.map((a, i) => {
          const lv = a.levels ? Math.min(levels[a.id] ?? 1, a.levels.length) : 0
          return (
            <motion.button
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              whileTap={{ scale: 0.93 }}
              whileHover={{ y: -4 }}
              onClick={() => {
                sfx.tap()
                say(a.title)
                nav(a.route)
              }}
              className="relative flex aspect-square flex-col items-center justify-center gap-1.5 rounded-[2rem] p-3 text-white shadow-[0_8px_0_0_rgba(0,0,0,0.15)]"
              style={{ background: a.color }}
            >
              <span className="grid aspect-square w-[62%] place-items-center rounded-[1.4rem] bg-white p-2 shadow-inner">
                <Picto k={a.pic} />
              </span>
              <span className="text-center font-display text-xl font-bold leading-tight drop-shadow-sm sm:text-2xl">{a.title}</span>
              {lv > 0 && a.levels!.length > 1 && (
                <span className="absolute right-3 top-3 flex gap-0.5" aria-label={`Level ${lv}`}>
                  {a.levels!.map((_, k) => (
                    <span key={k} className={`h-2.5 w-2.5 rounded-full ${k < lv ? 'bg-white' : 'bg-white/35'}`} />
                  ))}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </KidShell>
  )
}
