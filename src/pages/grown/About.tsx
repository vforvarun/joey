import { Page, PageHeader, Card } from '../../components/ui'
import { SOURCES } from '../../data/grownups'

export function AboutPage() {
  return (
    <Page className="max-w-3xl">
      <PageHeader title="About Joey" back="/grown" emoji="🦘" />
      <Card className="space-y-3 p-6 leading-relaxed">
        <p>
          <b>Joey</b> is a free app to help children get ready for, and enjoy, their Foundation year at school in Victoria, Australia. It covers early literacy and numeracy from the Victorian Curriculum F–10 Version 2.0, plus the everyday skills that make starting school easier.
        </p>
        <p>
          <b>Our approach.</b> Young children learn best through short, playful, back-and-forth activities with a grown-up beside them. Every game is spoken, uses real pictures, and gives a friendly second try when an answer is wrong. Games start easy and move up a level after two strong goes in a row.
        </p>
        <p>
          <b>Letters and sounds.</b> Letters come in the order many Victorian schools teach them for systematic synthetic phonics (s a t p i n first). Because computer voices can’t say letter sounds reliably on their own, each sound is always heard inside a key word (“s is for sun”), and blending uses stretchy sounds (“sss… un”).
        </p>
        <p>
          <b>Not a test.</b> Joey is not an assessment and doesn’t predict how your child will go at school. Teachers start from where each child is. If you have concerns about your child’s development, talk to your Maternal and Child Health nurse, GP or the school.
        </p>
        <p>
          <b>Privacy.</b> Joey has no accounts, no ads and no tracking. Everything stays on this device.
        </p>
      </Card>
      <Card className="mt-4 p-6">
        <h2 className="font-bold">Sources</h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          {SOURCES.map(([t, u]) => (
            <li key={u}>
              <a href={u} target="_blank" rel="noreferrer" className="text-violet underline">
                {t}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-soft">
          Joey is an independent project and is not affiliated with or endorsed by the VCAA or the Victorian Department of Education. Victorian Curriculum content codes © VCAA; summaries are our own wording. Pictures: the pictographic symbols used are the property of the Government of Aragón and have been created by Sergio Palao for{' '}
          <a className="underline" href="https://arasaac.org" target="_blank" rel="noreferrer">
            ARASAAC
          </a>
          , which distributes them under a{' '}
          <a className="underline" href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
            Creative Commons BY-NC-SA licence
          </a>
          . Fonts: Andika (SIL), Fredoka and Lexend, under the SIL Open Font License.
        </p>
      </Card>
    </Page>
  )
}
