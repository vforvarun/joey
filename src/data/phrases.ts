// Everything Joey says. allPhrases() lists every line so each can get a natural recorded clip;
// anything without a clip falls back to the device voice.
import { QUIZZES } from './quizzes'
import { ACTIVITIES } from './activities'
import { ALPHABET, KEY_WORD, letterName } from './letters'
import { STORIES } from './stories'
import { CHAT } from './chat'
import { SORTS, SHARE_THINGS, SHARE_FRIENDS, numWord, manyOf } from './numeracy'
import { wordOf } from './words'

export const SAY = {
  hello: 'G’day! I’m Joey. Let’s play and learn!',
  pick: 'What shall we play today?',
  great: ['Yay!', 'Great job!', 'You did it!', 'Super!', 'Well done!', 'Brilliant!', 'High five!', 'Hooray!'],
  tryAgain: ['Nice try! Have another go.', 'Ooh, so close! Try again.'],
  itWas: 'Here it is!',
  sticker: 'You earned a sticker!',
  allDone: 'All done! Great learning!',
  levelUp: 'Level up! Next time will be a bit trickier.',
  lettersWorld: 'Letters and words!',
  numbersWorld: 'Numbers!',
  meWorld: 'All about me!',
  tapLetter: 'Tap a letter to hear it.',
  traceIt: 'Trace the letter with your finger.',
  traceBig: 'Trace the capital letter with your finger.',
  traceNumber: 'Trace the number with your finger.',
  pickNumber: 'Which number shall we write?',
  traceName: 'Let’s write your name!',
  traceGreat: 'Beautiful writing!',
  traceStart: 'Start at the green dot.',
  watchMe: 'Watch me first!',
  pickLetter: 'Which letter shall we write?',
  pickStory: 'Which story shall we read?',
  theEnd: 'The end!',
  storyQuiz: 'Let’s see what you remember!',
  firstNextLast: 'What happened first? Put the pictures in order.',
  first: 'First',
  next: 'Next',
  last: 'Last',
  chatIntro: 'Let’s have a chat! Tell your grown-up your answer.',
  chatNext: 'Great talking!',
  chatDone: 'What a great chat! You are ready for school!',
  shareTap: 'Tap to share them out, one at a time.',
  shareFair: 'Is it fair? Does everyone have the same?',
  sortIntro: 'Let’s sort! Tap yes or no.',
  sortWhichMore: 'Which group has more?',
  yes: 'Yes',
  no: 'No',
  same: 'They’re the same!',
  lookAgain: 'Look again!',
  stickersIntro: 'Look at all your stickers!',
  countPick: 'Shall we count up, or count down?',
  countUpIntro: 'Let’s count up! Count with me.',
  countDownIntro: 'Let’s count down, like a rocket! Count with me.',
  countWithMe: 'Count with me.',
  countYourTurn: 'Your turn! Say the next number, then tap to check.',
  countDone: 'Great counting!',
  blastOff: 'Blast off!',
}

/** Words Joey says for the alphabet board: "S. S is for sun." */
export const letterLine = (l: string) => {
  const n = capitalise(letterName(l))
  return l === 'x' ? `${n}. Fox ends with ${letterName(l)}.` : `${n}. ${n} is for ${KEY_WORD[l]}.`
}
/** "Let's count on from six." */
export const countFrom = (n: number) => `Let’s count on from ${numWord(n)}.`
/** "Five." — said before tracing a number, and when counting. */
export const numberLine = (n: number) => `${capitalise(numWord(n))}.`
export const shareAsk = (n: number, thing: string, friends: number) => `Share ${numWord(n)} ${n === 1 ? thing : manyOf(thing)} between ${numWord(friends)} friends.`
export const shareEach = (each: number, thing: string) => `How many ${manyOf(thing)} does each friend get?`
export const shareGot = (each: number, thing: string) => `Each friend gets ${numWord(each)}. That’s fair!`
export const sortCount = (yes: number, no: number) => `${capitalise(numWord(yes))} yes and ${numWord(no)} no.`
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Every phrase the app can say (for recording). Quiz lines are collected by running each question maker many times. */
export function allPhrases(): string[] {
  const out = new Set<string>()
  const add = (s?: string) => s && out.add(s)
  Object.values(SAY).forEach((v) => (Array.isArray(v) ? v.forEach(add) : add(v)))
  ACTIVITIES.forEach((a) => add(a.title))
  for (const q of Object.values(QUIZZES)) {
    for (let level = 1; level <= q.levels.length; level++) {
      for (let i = 0; i < 4000; i++) {
        const x = q.make(level)
        x.ask.forEach(add)
        x.reveal.forEach(add)
        x.choices.forEach((c) => add(c.say))
      }
    }
  }
  ALPHABET.forEach((l) => add(letterLine(l)))
  for (let n = 0; n <= 20; n++) add(numberLine(n))
  for (let n = 3; n <= 12; n++) add(countFrom(n))
  STORIES.forEach((s) => {
    add(s.title)
    s.pages.forEach((p) => (add(p.text), add(p.ask)))
    s.quiz.forEach((q) => {
      add(q.ask)
      q.choices.forEach((c) => {
        const w = capitalise(c.startsWith('num:') ? numWord(+c.slice(4)) : wordOf(c))
        add(w + '!')
        add(w + '.')
      })
    })
  })
  CHAT.forEach((c) => add(c.ask))
  for (const t of SHARE_THINGS) for (const f of [2, 3, 4]) for (const each of [1, 2, 3, 4, 5]) {
    add(shareAsk(f * each, t, f))
    add(shareEach(each, t))
    add(shareGot(each, t))
  }
  for (let n = 0; n <= 20; n++) add(capitalise(numWord(n)))
  SHARE_FRIENDS.forEach((f) => add(wordOf(f)))
  SORTS.forEach((s) => {
    add(s.q)
    ;[...s.yes, ...s.no].forEach((w) => add(capitalise(wordOf(w)) + '?'))
    for (let y = 0; y <= 8; y++) for (let n = 0; n <= 8; n++) if (y + n === 8) add(sortCount(y, n))
  })
  return [...out]
}
