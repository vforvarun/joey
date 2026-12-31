import { useState } from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Page, PageHeader, Card, Button } from '../../components/ui'
import { useStore } from '../../lib/store'
import { ACTIVITIES, WORLDS } from '../../data/activities'
import { ALPHABET } from '../../data/letters'

export function ProgressPage() {
  const s = useStore()
  const [note, setNote] = useState('')
  const plays = (id: string) => Object.values(s.days).reduce((n, d) => n + (d.activities[id] ?? 0), 0)
  return (
    <Page className="max-w-4xl">
      <PageHeader title="Progress, levels and notes" back="/grown" emoji="📈" />
      <p className="-mt-3 mb-4 text-sm text-ink-soft">Games move up a level on their own after two strong goes in a row (7 or more of 8 right first time). You can also change the level here — go back down if a game feels frustrating.</p>
      {WORLDS.map((w) => (
        <Card key={w.id} className="mt-4 p-5">
          <h2 className="text-lg font-bold" style={{ color: w.color }}>
            {w.title}
          </h2>
          <ul className="mt-2 divide-y divide-line">
            {ACTIVITIES.filter((a) => a.world === w.id).map((a) => {
              const t = s.games[a.id]
              const n = t ? t.right + t.wrong : 0
              const lv = Math.min(s.levels[a.id] ?? 1, a.levels?.length ?? 1)
              return (
                <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: a.color }} />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm text-ink-soft">{a.about}</div>
                    <div className="mt-0.5 text-xs font-semibold text-ink-soft">
                      {plays(a.id)} goes{n > 0 ? ` · ${Math.round((t.right / n) * 100)}% right first time` : ''}
                    </div>
                  </div>
                  {a.levels && a.levels.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button aria-label="Easier" disabled={lv <= 1} onClick={() => s.setLevel(a.id, lv - 1)} className="grid h-8 w-8 place-items-center rounded-xl bg-cream disabled:opacity-30">
                        <Minus size={16} />
                      </button>
                      <div className="w-40 text-center text-sm">
                        <div className="font-bold">
                          Level {lv} of {a.levels.length}
                        </div>
                        <div className="text-xs text-ink-soft">{a.levels[lv - 1]}</div>
                      </div>
                      <button aria-label="Harder" disabled={lv >= a.levels.length} onClick={() => s.setLevel(a.id, lv + 1)} className="grid h-8 w-8 place-items-center rounded-xl bg-cream disabled:opacity-30">
                        <Plus size={16} />
                      </button>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Card>
      ))}
      <Card className="mt-4 p-5">
        <h2 className="text-lg font-bold">✍️ Traced</h2>
        {[ALPHABET, ALPHABET.map((l) => l.toUpperCase()), Array.from({ length: 21 }, (_, i) => String(i))].map((row, r) => (
          <div key={r} className="mt-2 flex flex-wrap gap-1.5">
            {row.map((l) => (
              <span key={l} className={`font-read grid h-10 min-w-10 place-items-center rounded-xl px-1 text-xl font-bold ${s.traced[l] ? 'bg-mint text-white' : 'bg-cream text-ink-soft'}`}>
                {l}
              </span>
            ))}
          </div>
        ))}
        <div className="mt-2">
          <span className={`inline-grid h-10 place-items-center rounded-xl px-3 text-sm font-bold ${s.traced.name ? 'bg-mint text-white' : 'bg-cream text-ink-soft'}`}>name ×{s.traced.name ?? 0}</span>
        </div>
      </Card>
      <Card className="mt-4 p-5">
        <h2 className="text-lg font-bold">📝 Notes</h2>
        <p className="text-sm text-ink-soft">Jot down things you notice, or questions for the teacher. Saved on this device only.</p>
        <div className="mt-3 flex gap-2">
          <input value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && note.trim() && (s.addNote(note.trim()), setNote(''))} placeholder="e.g. Counted to 15 on the stairs!" className="flex-1 rounded-xl border-2 border-line px-3 py-2 outline-none focus:border-violet" />
          <Button onClick={() => note.trim() && (s.addNote(note.trim()), setNote(''))}>Add</Button>
        </div>
        <ul className="mt-3 divide-y divide-line">
          {s.notes.map((n) => (
            <li key={n.at} className="flex items-start gap-3 py-2">
              <span className="w-24 shrink-0 text-xs text-ink-soft">{new Date(n.at).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}</span>
              <span className="flex-1">{n.text}</span>
              <button aria-label="Delete note" onClick={() => s.removeNote(n.at)} className="text-ink-soft hover:text-coral">
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  )
}
