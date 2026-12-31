// Every picture key the app can show, gathered from the content. scripts/pictos.ts finds an ARASAAC
// picture for each, and npm run check makes sure none is missing.
import { KEY_WORD, STARTS } from './letters'
import { RHYMES, CLAPS, BLENDS, CVC_WORDS } from './literacy'
import { COUNTABLES, SHAPE_THINGS, POSITION_THINGS, COMPARE, TIME_PIC, DAY_EVENTS, SORTS, SHARE_FRIENDS, SHARE_THINGS, SUM_STORIES } from './numeracy'
import { STORIES } from './stories'
import { CHAT } from './chat'
import { ACTIVITIES } from './activities'

/** Picture keys used in code rather than content. */
export const CODE_KEYS = ['bear', 'cave', 'apple', 'ball', 'book', 'kite', 'teddy', 'banana', 'star', 'flower', 'car', 'duck', 'leaf', 'lunchbox', 'school', 'teacher', 'rocket']

export function allPictureKeys(): string[] {
  const keys = new Set<string>([
    ...Object.values(KEY_WORD),
    ...Object.values(STARTS).flat(),
    ...RHYMES.flat(),
    ...CLAPS.map(([w]) => w),
    ...BLENDS.map((b) => b.word),
    ...CVC_WORDS,
    ...COUNTABLES.map((c) => c.word),
    ...SHAPE_THINGS.map((s) => s.word),
    ...POSITION_THINGS,
    ...COMPARE.flatMap((c) => [c.big, c.small]),
    ...Object.values(TIME_PIC),
    ...DAY_EVENTS.map((e) => e.word),
    ...SORTS.flatMap((s) => [...s.yes, ...s.no]),
    ...SHARE_FRIENDS,
    ...SHARE_THINGS,
    ...SUM_STORIES.map((s) => s.word),
    ...STORIES.flatMap((s) => [s.cover, ...s.pages.flatMap((p) => p.scene), ...s.quiz.flatMap((q) => q.choices.filter((c) => !c.startsWith('num:')))]),
    ...CHAT.map((c) => c.pic).filter((p) => !p.startsWith('num:')),
    ...ACTIVITIES.map((a) => 'tile:' + a.id),
    'tile:letters', 'tile:numbers', 'tile:stickers',
    ...CODE_KEYS,
  ])
  return [...keys].sort()
}
