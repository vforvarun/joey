// npm run check: sanity-checks all content before a build.
// - every picture key has a picture
// - every question maker gives sensible questions at every level
// - every curriculum code used by an activity exists
// - no meat, fish or egg foods (kid apps here stay vegetarian)
import pictos from '../src/data/pictos.json'
import { allPictureKeys } from '../src/data/pictureKeys'
import { QUIZZES, type View } from '../src/data/quizzes'
import { ACTIVITIES } from '../src/data/activities'
import { CURRICULUM } from '../src/data/curriculum'
import { STORIES } from '../src/data/stories'
import { CVC_WORDS } from '../src/data/literacy'
import { CHECK_GROUPS, WEEK_PLAN } from '../src/data/grownups'
import { allPhrases } from '../src/data/phrases'

const IDS = pictos as Record<string, number>
const errors: string[] = []
const err = (s: string) => void (errors.includes(s) || errors.push(s))

// pictures
const keys = new Set(allPictureKeys())
for (const k of keys) if (!IDS[k]) err(`no picture for "${k}"`)

// question makers
const picKeys = (v: View): string[] => (v.kind === 'pic' || v.kind === 'group' || v.kind === 'pos' ? [v.k] : [])
for (const [id, q] of Object.entries(QUIZZES)) {
  if (!ACTIVITIES.find((a) => a.id === id)) err(`quiz ${id} has no activity`)
  for (let level = 1; level <= q.levels.length; level++) {
    for (let i = 0; i < 1500; i++) {
      let x
      try {
        x = q.make(level)
      } catch (e) {
        err(`${id} level ${level} threw: ${(e as Error).message}`)
        break
      }
      const ids = x.choices.map((c) => c.id)
      if (x.choices.length < 2) err(`${id} L${level}: fewer than 2 choices`)
      if (new Set(ids).size !== ids.length) err(`${id} L${level}: duplicate choices ${ids.join(',')}`)
      if (!ids.includes(x.answer)) err(`${id} L${level}: answer ${x.answer} not in choices ${ids.join(',')}`)
      if (!x.ask.length || x.ask.some((a) => !a?.trim())) err(`${id} L${level}: empty ask`)
      if (!x.reveal.length) err(`${id} L${level}: no reveal line`)
      for (const c of x.choices) for (const k of picKeys(c.view)) if (!IDS[k]) err(`${id}: no picture for choice "${k}"`)
      const s = x.show
      if (s && (s.kind === 'count' || s.kind === 'hide' || (s.kind === 'sum' && !s.coins)) && !IDS[s.k]) err(`${id}: no picture for "${s.k}"`)
      if (s && (s.kind === 'view' || s.kind === 'flash')) for (const k of picKeys(s.view)) if (!IDS[k]) err(`${id}: no picture for "${k}"`)
      if (errors.length > 40) break
    }
  }
}

// curriculum
const codes = new Set(CURRICULUM.map((d) => d.code))
if (codes.size !== CURRICULUM.length) err('duplicate curriculum codes')
for (const a of ACTIVITIES) for (const c of a.codes) if (!codes.has(c)) err(`${a.id}: unknown code ${c}`)
for (const g of CHECK_GROUPS) for (const i of g.items) if (i.activity && !ACTIVITIES.find((a) => a.id === i.activity)) err(`checklist ${i.id}: unknown activity ${i.activity}`)
for (const w of WEEK_PLAN) for (const a of w.activities) if (!ACTIVITIES.find((x) => x.id === a)) err(`week plan: unknown activity ${a}`)

// stories
for (const s of STORIES) {
  for (const q of s.quiz) if (!q.choices.includes(q.answer)) err(`${s.id}: quiz answer ${q.answer} missing`)
  if (s.order.length !== 3 || s.order.some((i) => i < 0 || i >= s.pages.length)) err(`${s.id}: bad order`)
}

// words
for (const w of CVC_WORDS) if (!/^[a-z]{3}$/.test(w)) err(`CVC word "${w}" is not three letters`)
const NOT_VEG = /\b(meat|beef|pork|ham|bacon|sausages?|chicken nuggets?|steak|burger|egg|eggs|jelly|tuna|salmon|prawns?|fish fingers?|mince|lamb chops?)\b/i
const all = [...keys, ...allPhrases()]
for (const t of all) if (NOT_VEG.test(t)) err(`not vegetarian: "${t}"`)

const phrases = allPhrases()
if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'))
  console.error(`\n✗ ${errors.length} problem(s)`)
  process.exit(1)
}
console.log(`✓ ${keys.size} picture keys, ${Object.keys(QUIZZES).length} quizzes, ${ACTIVITIES.length} activities, ${CURRICULUM.length} curriculum codes, ${phrases.length} phrases (${phrases.join(' ').length} characters)`)
