import { Link } from 'react-router-dom'
import { Page, PageHeader, Card } from '../../components/ui'
import { useStore } from '../../lib/store'
import { CURRICULUM, CURRICULUM_URL, type Descriptor } from '../../data/curriculum'
import { ACTIVITIES } from '../../data/activities'

function Row({ d }: { d: Descriptor }) {
  const t = useStore((s) => s.codes[d.code])
  const acts = ACTIVITIES.filter((a) => a.codes.includes(d.code))
  const n = t ? t.right + t.wrong : 0
  return (
    <li className="border-b border-line py-3 last:border-0">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <code className="rounded-lg bg-cream px-2 py-0.5 text-xs font-bold text-ink-soft">{d.code}</code>
        <span className="flex-1 font-semibold">{d.summary}</span>
        {n > 0 && (
          <span className="text-xs font-semibold text-mint-deep">
            {t.right}/{n} right first time
          </span>
        )}
      </div>
      <div className="mt-1 text-sm text-ink-soft">
        <b className="text-ink">At home:</b> {d.home}
      </div>
      {acts.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {acts.map((a) => (
            <Link key={a.id} to={a.route} className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: a.color }}>
              {a.title}
            </Link>
          ))}
        </div>
      )}
    </li>
  )
}

export function CurriculumPage() {
  const subjects = ['English', 'Mathematics'] as const
  const covered = CURRICULUM.filter((d) => ACTIVITIES.some((a) => a.codes.includes(d.code))).length
  return (
    <Page className="max-w-4xl">
      <PageHeader title="Victorian Curriculum: Foundation" back="/grown" emoji="🧭" subtitle="English and Mathematics content descriptions (Version 2.0), in plain words" />
      <Card className="p-5 text-sm leading-relaxed">
        <p>
          This is what Foundation children learn across the school year in Victoria. Your child isn’t expected to know any of it before they start! Joey’s games practise {covered} of the {CURRICULUM.length} descriptions; the rest are best done off screen, with ideas below.
        </p>
        <p className="mt-2 text-ink-soft">
          Codes are from the Victorian Curriculum and Assessment Authority (VCAA); summaries are our own wording. Read the official text at{' '}
          <a href={CURRICULUM_URL} target="_blank" rel="noreferrer" className="font-semibold text-violet">
            f10.vcaa.vic.edu.au
          </a>
          .
        </p>
      </Card>
      {subjects.map((sub) => {
        const strands = [...new Set(CURRICULUM.filter((d) => d.subject === sub).map((d) => d.strand))]
        return (
          <div key={sub}>
            <h2 className="mt-6 text-2xl font-bold">{sub === 'English' ? '🔤 English' : '🔢 Mathematics'}</h2>
            {strands.map((st) => (
              <Card key={st} className="mt-3 px-5 py-3">
                <h3 className="pt-1 text-sm font-bold uppercase tracking-wider text-violet">{st}</h3>
                <ul>
                  {CURRICULUM.filter((d) => d.subject === sub && d.strand === st).map((d) => (
                    <Row key={d.code} d={d} />
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        )
      })}
    </Page>
  )
}
