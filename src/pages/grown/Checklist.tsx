import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Page, PageHeader, Card, Progress } from '../../components/ui'
import { useStore } from '../../lib/store'
import { CHECK_GROUPS } from '../../data/grownups'
import { activity } from '../../data/activities'

export function ChecklistPage() {
  const { checks, toggleCheck } = useStore()
  const all = CHECK_GROUPS.flatMap((g) => g.items)
  const done = all.filter((i) => checks[i.id]).length
  return (
    <Page className="max-w-3xl">
      <PageHeader title="Getting-ready checklist" back="/grown" emoji="✅" subtitle="Things that help a smooth start. Nobody ticks everything — teachers start from where each child is." />
      <Card className="p-5">
        <div className="flex justify-between text-sm font-semibold">
          <span>Ticked</span>
          <span>
            {done} of {all.length}
          </span>
        </div>
        <Progress value={done / all.length} className="mt-2" color="bg-mint" />
      </Card>
      {CHECK_GROUPS.map((g) => (
        <Card key={g.id} className="mt-4 p-5">
          <h2 className="text-lg font-bold">
            {g.emoji} {g.title}
          </h2>
          <ul className="mt-2 divide-y divide-line">
            {g.items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-2.5">
                <button onClick={() => toggleCheck(i.id)} aria-label={checks[i.id] ? 'Untick' : 'Tick'} className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border-2 ${checks[i.id] ? 'border-mint bg-mint text-white' : 'border-line'}`}>
                  {checks[i.id] && <Check size={18} strokeWidth={3} />}
                </button>
                <span className={`flex-1 ${checks[i.id] ? 'text-ink-soft line-through' : ''}`}>{i.text}</span>
                {i.activity && (
                  <Link to={activity(i.activity).route} className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: activity(i.activity).color }}>
                    {activity(i.activity).title} →
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </Page>
  )
}
