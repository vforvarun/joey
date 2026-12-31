import { Link } from 'react-router-dom'
import { Page, PageHeader, Card } from '../../components/ui'
import { SCHOOL_MEETING } from '../../data/grownups'
import { CHAT } from '../../data/chat'

function List({ title, items, emoji }: { title: string; items: string[]; emoji: string }) {
  return (
    <Card className="mt-4 p-5">
      <h2 className="text-lg font-bold">
        {emoji} {title}
      </h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Card>
  )
}

export function MeetingPage() {
  return (
    <Page className="max-w-3xl">
      <PageHeader title="The first school meeting" back="/grown" emoji="🏫" subtitle="A chat, not a test" />
      <Card className="p-5 leading-relaxed">{SCHOOL_MEETING.intro}</Card>
      <List title="What often happens" emoji="👀" items={SCHOOL_MEETING.whatHappens} />
      <List title="What helps" emoji="💛" items={SCHOOL_MEETING.helps} />
      <List title="Best to avoid" emoji="🙅" items={SCHOOL_MEETING.avoid} />
      <Card className="mt-4 bg-mint-soft p-5 leading-relaxed">
        <h2 className="text-lg font-bold">🌏 More than one language at home?</h2>
        <p className="mt-1">{SCHOOL_MEETING.languages}</p>
      </Card>
      <Card className="mt-4 p-5">
        <h2 className="text-lg font-bold">💬 Questions to chat about</h2>
        <p className="text-sm text-ink-soft">
          These are in <Link to="/chat" className="font-semibold text-violet">Chat time</Link>. Use them as conversation starters over a few days, not a script.
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {CHAT.map((c) => (
            <li key={c.id} className="rounded-2xl bg-cream p-3 text-sm">
              <div className="font-semibold">{c.ask}</div>
              <div className="text-ink-soft">{c.tip}</div>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="mt-4 p-5">
        <h2 className="text-lg font-bold">📝 Questions you might ask the school</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>What does a normal day look like in Foundation? When are lunch and play times?</li>
          <li>How do you help children settle in during the first weeks?</li>
          <li>How do you support children who speak another language at home?</li>
          <li>How can I share information about my child, and how will you keep me updated?</li>
          <li>What should we label and pack? Is there a uniform and hat policy?</li>
        </ul>
      </Card>
    </Page>
  )
}
