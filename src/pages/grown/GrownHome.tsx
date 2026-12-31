import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Page, Card } from '../../components/ui'
import { useStore, streak, todayKey, daysUntil } from '../../lib/store'
import { WEEK_PLAN } from '../../data/grownups'
import { activity } from '../../data/activities'
import { CHECK_GROUPS } from '../../data/grownups'

const LINKS = [
  { to: '/grown/meeting', emoji: '🏫', title: 'The first school meeting', sub: 'What to expect and how to help', color: '#fff3cc' },
  { to: '/grown/checklist', emoji: '✅', title: 'Getting-ready checklist', sub: 'Talking, letters, numbers, independence', color: '#d9f6f3' },
  { to: '/grown/curriculum', emoji: '🧭', title: 'Victorian Curriculum map', sub: 'Foundation English and Maths, and what Joey covers', color: '#e1ecff' },
  { to: '/grown/progress', emoji: '📈', title: 'Progress, levels and notes', sub: 'What your child has practised', color: '#fde4f3' },
  { to: '/grown/settings', emoji: '⚙️', title: 'Settings', sub: 'Name, date, voice, backup', color: '#ece8ff' },
  { to: '/grown/about', emoji: 'ℹ️', title: 'About Joey', sub: 'Approach, privacy, sources', color: '#f3f1fa' },
]

/** Which week of the four-week plan we're in: 0–3, or null if the date is far off, -1 once it has passed. */
function planWeek(days: number | null) {
  if (days === null) return null
  if (days < 0) return -1
  if (days > 28) return null
  return Math.min(3, Math.max(0, 3 - Math.floor((days - 1) / 7)))
}

export function GrownHome() {
  const nav = useNavigate()
  const s = useStore()
  const p = s.profile
  const days = daysUntil(p.keyDate)
  const wk = planWeek(days)
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { label: d.toLocaleDateString('en-AU', { weekday: 'narrow' }), n: s.days[todayKey(d)]?.plays ?? 0 }
  })
  const max = Math.max(1, ...week.map((w) => w.n))
  const allChecks = CHECK_GROUPS.flatMap((g) => g.items)
  const ticked = allChecks.filter((c) => s.checks[c.id]).length
  const plan = WEEK_PLAN[wk !== null && wk >= 0 ? wk : 0]
  const dateText = p.keyDate ? new Date(p.keyDate + 'T00:00').toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' }) : ''
  return (
    <Page>
      <div className="mb-5 flex items-center justify-between">
        <button onClick={() => nav('/')} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 font-semibold shadow-[var(--shadow-card)]">
          <ArrowLeft size={18} /> Back to playing
        </button>
      </div>
      <h1 className="text-3xl font-bold">
        Hello! Here’s how {p.name || 'your child'} is going {p.avatar}
      </h1>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <div className="text-sm font-semibold text-ink-soft">This week</div>
          <div className="mt-3 flex h-24 items-end gap-2">
            {week.map((w, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t-lg bg-mint" style={{ height: `${(w.n / max) * 72 + (w.n ? 6 : 2)}px`, opacity: w.n ? 1 : 0.25 }} />
                <span className="text-xs text-ink-soft">{w.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-sm">🔥 {streak(s.days)}-day streak · ⭐ {s.stickers.length} stickers</div>
          <div className="mt-1 text-sm">✅ {ticked} of {allChecks.length} checklist items</div>
        </Card>
        <Card className="p-5 md:col-span-2">
          {days !== null && days >= 0 ? (
            <>
              <div className="text-xs font-bold uppercase tracking-wider text-violet">{p.keyDateLabel}</div>
              <div className="mt-1 text-2xl font-bold">{days === 0 ? 'It’s today! Good luck — have fun 🎉' : days === 1 ? 'Tomorrow!' : `${days} days to go`}</div>
              <div className="text-sm text-ink-soft">{dateText}</div>
            </>
          ) : days !== null ? (
            <>
              <div className="text-xs font-bold uppercase tracking-wider text-violet">{p.keyDateLabel} · done</div>
              <div className="mt-1 text-2xl font-bold">Keep playing through Foundation 🎒</div>
              <p className="text-sm text-ink-soft">Games level up on their own as your child gets better. The curriculum map shows what the year covers.</p>
            </>
          ) : (
            <>
              <div className="text-xs font-bold uppercase tracking-wider text-violet">Getting ready</div>
              <div className="mt-1 text-2xl font-bold">Add a date to get a countdown</div>
              <p className="text-sm text-ink-soft">
                An interview, orientation day or first day of school — set it in <Link to="/grown/settings" className="font-semibold text-violet">Settings</Link>.
              </p>
            </>
          )}
          {wk !== -1 && (
            <div className="mt-4 rounded-2xl bg-cream p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-ink-soft">{wk === null ? 'A four-week plan — start with week 1' : `This week: week ${wk + 1} of 4`}</div>
              <div className="mt-1 text-lg font-bold">
                {plan.emoji} {plan.title}
              </div>
              <p className="text-sm text-ink-soft">{plan.focus}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {plan.activities.map((a) => (
                  <Link key={a} to={activity(a).route} className="rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: activity(a).color }}>
                    {activity(a).title}
                  </Link>
                ))}
              </div>
              <p className="mt-2 text-sm">
                <b>Off screen:</b> {plan.offScreen}
              </p>
            </div>
          )}
        </Card>
      </div>
      {wk !== -1 && (
        <Card className="mt-4 p-5">
          <div className="font-semibold">The four-week plan</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WEEK_PLAN.map((w, i) => (
              <div key={w.title} className={`rounded-2xl p-3 ${i === wk ? 'bg-violet-soft ring-2 ring-violet' : 'bg-cream'}`}>
                <div className="text-xs font-bold text-ink-soft">Week {i + 1}</div>
                <div className="font-bold">
                  {w.emoji} {w.title}
                </div>
                <div className="text-sm text-ink-soft">{w.focus}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Card className="mt-4 p-5">
        <div className="font-semibold">A good daily routine (10–15 minutes)</div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-soft">
          <li>
            <b className="text-ink">One letters game and one numbers game</b>, sitting beside your child. Talk about the pictures. Stop while it’s still fun.
          </li>
          <li>
            <b className="text-ink">Read a story</b> together — in Joey or a real book — and ask “What happened?”
          </li>
          <li>
            <b className="text-ink">Use it in real life:</b> count the stairs, spot letters on signs, share snacks fairly, talk about the day.
          </li>
        </ol>
      </Card>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} className="card lift flex items-center gap-4 p-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl" style={{ background: l.color }}>
              {l.emoji}
            </span>
            <span>
              <span className="block font-semibold">{l.title}</span>
              <span className="text-sm text-ink-soft">{l.sub}</span>
            </span>
          </Link>
        ))}
      </div>
    </Page>
  )
}
