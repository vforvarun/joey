import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Joey } from '../components/Joey'
import { useStore } from '../lib/store'
import { say } from '../lib/voice'
import { SAY } from '../data/phrases'

const AVATARS = ['🦘', '🐨', '🦖', '🚀', '🦁', '🐼', '🦊', '🐸', '🐵', '🐰', '🦄', '🐙']

export function Welcome() {
  const nav = useNavigate()
  const { profile, setProfile } = useStore()
  const [step, setStep] = useState(0)
  const [name, setName] = useState(profile.name)
  const [avatar, setAvatar] = useState(profile.avatar)
  const [keyDate, setKeyDate] = useState(profile.keyDate)
  const [keyDateLabel, setKeyDateLabel] = useState(profile.keyDateLabel)
  const finish = () => {
    setProfile({ name: name.trim(), avatar, keyDate, keyDateLabel: keyDateLabel.trim() || 'School interview', setup: true })
    say(SAY.hello)
    nav('/')
  }
  return (
    <div className="kid-bg min-h-dvh px-4 py-8" style={{ ['--kid' as string]: '#ff8c42' }}>
      <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-[2rem] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8">
        <div className="flex items-center gap-4">
          <Joey size={90} mood={step === 2 ? 'happy' : 'idle'} />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-violet">For grown-ups · step {step + 1} of 3</div>
            <h1 className="text-3xl font-bold">{['Welcome to Joey!', 'About your child', 'Anything coming up?'][step]}</h1>
          </div>
        </div>

        {step === 0 && (
          <div className="mt-5 space-y-3 text-[1.05rem] leading-relaxed">
            <p>Joey is a free, playful helper for children getting ready for — and going through — their Foundation year at school in Victoria.</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><b>For your child:</b> short games with letters, sounds, words, stories, numbers, shapes and patterns. Everything is spoken, so no reading is needed. Games get a little harder as your child gets better.</li>
              <li><b>For you:</b> a guide to the first school meeting, a getting-ready checklist, a four-week plan, and a map of the Victorian Curriculum Foundation content your child is practising.</li>
            </ul>
            <div className="rounded-2xl bg-sun-soft p-4 text-sm">
              <b>Little and often:</b> 10–15 minutes a day, sitting beside your child and chatting about what you see, is plenty. Joey is a starting point for talk and play, not a test.
            </div>
            <div className="rounded-2xl bg-mint-soft p-4 text-sm">
              <b>Private by design:</b> no accounts, no ads, no tracking. Everything stays on this device.
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-5 space-y-5">
            <label className="block">
              <span className="font-semibold">Child’s first name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sam" className="mt-1.5 w-full rounded-2xl border-2 border-line px-4 py-3 text-lg font-semibold outline-none focus:border-violet" />
              <span className="mt-1 block text-sm text-ink-soft">Used for “Hi Sam!” and for name-tracing practice. Stays on this device.</span>
            </label>
            <div>
              <div className="font-semibold">Pick a buddy</div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {AVATARS.map((a) => (
                  <button key={a} onClick={() => setAvatar(a)} className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${avatar === a ? 'bg-sun ring-4 ring-sun/40' : 'bg-cream'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-5 space-y-4">
            <p>Is there a date you’re getting ready for, like a school interview, orientation day or the first day of school? Joey will show a countdown and a four-week plan in the grown-ups area. You can skip this.</p>
            <label className="block">
              <span className="font-semibold">What is it?</span>
              <input value={keyDateLabel} onChange={(e) => setKeyDateLabel(e.target.value)} className="mt-1.5 w-full rounded-2xl border-2 border-line px-4 py-3 font-semibold outline-none focus:border-violet" />
            </label>
            <label className="block">
              <span className="font-semibold">Date</span>
              <input type="date" value={keyDate} onChange={(e) => setKeyDate(e.target.value)} className="mt-1.5 w-full rounded-2xl border-2 border-line px-4 py-3 font-semibold outline-none focus:border-violet" />
            </label>
          </div>
        )}

        <div className="mt-8 flex justify-between gap-3">
          {step > 0 ? (
            <button onClick={() => setStep(step - 1)} className="rounded-2xl px-5 py-3 font-semibold text-ink-soft">
              ← Back
            </button>
          ) : (
            <span />
          )}
          {step < 2 ? (
            <button onClick={() => setStep(step + 1)} className="rounded-2xl bg-violet px-7 py-3 font-semibold text-white shadow-[0_5px_0_0_var(--color-violet-deep)]">
              Next →
            </button>
          ) : (
            <button onClick={finish} className="rounded-2xl bg-mint px-7 py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_var(--color-mint-deep)]">
              {keyDate ? 'Let’s play! 🎉' : 'Skip and play 🎉'}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
