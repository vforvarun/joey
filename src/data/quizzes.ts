// Question makers for every "pick the answer" game. Each returns one random question for a level.
// The spoken lines are plain strings, so scripts can list every phrase for recording (see phrases.ts).
import { pick, sample, shuffle, between, nearby, rand } from '../lib/rand'
import { wordOf } from './words'
import { KEY_WORD, STARTS, SAME_SOUND, lettersUpTo, ALPHABET, letterName } from './letters'
import { RHYMES, CLAPS, BLENDS, CVC, CVC_WORDS, SIGHT } from './literacy'
import { numWord, COUNTABLES, countOf, SHAPES, SHAPE_THINGS, SHAPE_COLOURS, POSITIONS, POSITION_THINGS, COMPARE, TIMES, TIME_PIC, DAY_EVENTS, WEEKDAYS, SUM_STORIES, type Shape, type Position } from './numeracy'

export type View =
  | { kind: 'pic'; k: string }
  | { kind: 'letter'; text: string }
  | { kind: 'word'; text: string }
  | { kind: 'num'; n: number }
  | { kind: 'dots'; n: number; layout: 'dice' | 'scatter' }
  | { kind: 'shape'; shape: Shape; color: string }
  | { kind: 'claps'; n: number }
  | { kind: 'group'; k: string; n: number; small?: boolean }
  | { kind: 'pos'; k: string; pos: Position }
  | { kind: 'bar'; len: number; color: string }
  | { kind: 'tower'; n: number; color: string }
  | { kind: 'text'; text: string }

export type Show =
  | { kind: 'view'; view: View }
  | { kind: 'count'; k: string; n: number }
  | { kind: 'flash'; view: View; ms: number }
  | { kind: 'track'; nums: (number | null)[] }
  | { kind: 'frame'; size: 5 | 10; filled: number }
  | { kind: 'hide'; k: string; total: number; out: number }
  | { kind: 'sum'; k: string; a: number; b: number; op: '+' | '-'; coins?: boolean }
  | { kind: 'pattern'; items: View[] }

export interface Choice { id: string; view: View; say?: string }
export interface Question {
  ask: string[]
  show?: Show
  choices: Choice[]
  answer: string
  reveal: string[]
  /** Text shown on screen instead of the last spoken line (when that would give the answer away). */
  caption?: string
  /** Big choices in a row (2–3) or a grid (4+). */
  wide?: boolean
}

export interface QuizDef {
  id: string
  levels: string[]
  make: (level: number) => Question
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const art = (w: string) => (/^[aeiou]/.test(w) ? 'an' : 'a')
const named = (k: string) => wordOf(k)
const picChoice = (k: string): Choice => ({ id: k, view: { kind: 'pic', k }, say: named(k) })
const numChoice = (n: number): Choice => ({ id: String(n), view: { kind: 'num', n }, say: numWord(n) })
const letterSay = (l: string) => letterName(l)

// ---------------------------------------------------------------- literacy
const abc: QuizDef = {
  id: 'abc',
  levels: ['s a t p i n', '+ m d g o c k', '+ e u r h b f l', 'all the letters'],
  make(level) {
    const pool = lettersUpTo(level)
    const l = pick(pool)
    const others = sample(pool.filter((x) => x !== l && SAME_SOUND[l] !== x), 2)
    const w = KEY_WORD[l]
    const ask = l === 'x' ? [`Which letter is at the end of ${w}?`] : [`Which letter does ${w} start with?`]
    return {
      ask,
      show: { kind: 'view', view: { kind: 'pic', k: w } },
      choices: shuffle([l, ...others]).map((x) => ({ id: x, view: { kind: 'letter', text: x }, say: capital(letterSay(x)) })),
      answer: l,
      reveal: [`${capital(letterSay(l))}. ${capital(letterSay(l))} is for ${w}.`],
    }
  },
}

const bigsmall: QuizDef = {
  id: 'bigsmall',
  levels: ['s a t p i n', '+ m d g o c k', '+ e u r h b f l', 'all the letters'],
  make(level) {
    const pool = lettersUpTo(level)
    const l = pick(pool)
    const toSmall = Math.random() < 0.6
    const others = sample(ALPHABET.filter((x) => x !== l && (level >= 3 || pool.includes(x))), 2)
    const target = toSmall ? l : l.toUpperCase()
    return {
      ask: [toSmall ? `This is big ${letterSay(l)}. Find little ${letterSay(l)}.` : `This is little ${letterSay(l)}. Find big ${letterSay(l)}.`],
      show: { kind: 'view', view: { kind: 'letter', text: toSmall ? l.toUpperCase() : l } },
      choices: shuffle([l, ...others]).map((x) => ({ id: toSmall ? x : x.toUpperCase(), view: { kind: 'letter', text: toSmall ? x : x.toUpperCase() }, say: capital(letterSay(x)) })),
      answer: target,
      reveal: [toSmall ? `Big ${letterSay(l)}, little ${letterSay(l)}.` : `Little ${letterSay(l)}, big ${letterSay(l)}.`],
    }
  },
}

const first: QuizDef = {
  id: 'first',
  levels: ['s a t p i n', '+ m d g o c k', '+ e u r h b f l', 'all the letters'],
  make(level) {
    const pool = lettersUpTo(level).filter((l) => (STARTS[l]?.length ?? 0) >= 2)
    const l = pick(pool)
    const [model, right] = sample(STARTS[l], 2)
    const wrongLetters = sample(pool.filter((x) => x !== l && SAME_SOUND[l] !== x), 2)
    const wrongs = wrongLetters.map((x) => pick(STARTS[x]))
    return {
      ask: [`Which one starts like ${model}?`],
      show: { kind: 'view', view: { kind: 'pic', k: model } },
      choices: shuffle([right, ...wrongs]).map(picChoice),
      answer: right,
      reveal: [`${capital(model)}, ${right}. They both start with ${letterSay(l)}.`],
    }
  },
}

const rhyme: QuizDef = {
  id: 'rhyme',
  levels: ['two to pick from', 'three to pick from', 'which one doesn’t rhyme?'],
  make(level) {
    const set = pick(RHYMES)
    const [model, right] = sample(set, 2)
    const others = sample(RHYMES.filter((r) => r !== set), level === 1 ? 1 : 2).map((r) => pick(r))
    if (level >= 3) {
      // odd one out: two rhyming words and one that isn't
      const odd = others[0]
      return {
        ask: ['Which one does not rhyme?'],
        choices: shuffle([model, right, odd]).map(picChoice),
        answer: odd,
        reveal: [`${capital(model)}, ${right} rhyme. ${capital(odd)} doesn’t rhyme.`],
        wide: true,
      }
    }
    return {
      ask: [`Which one rhymes with ${model}?`],
      show: { kind: 'view', view: { kind: 'pic', k: model } },
      choices: shuffle([right, ...others]).map(picChoice),
      answer: right,
      reveal: [`${capital(model)}, ${right}. They rhyme!`],
    }
  },
}

const clap: QuizDef = {
  id: 'clap',
  levels: ['1 or 2 claps', 'up to 3 claps', 'up to 4 claps'],
  make(level) {
    const max = level + 1
    const [w, parts] = pick(CLAPS.filter(([, p]) => p.length <= max))
    const opts = Array.from({ length: Math.max(2, max) }, (_, i) => i + 1)
    return {
      ask: [`${capital(w)}. How many claps?`],
      show: { kind: 'view', view: { kind: 'pic', k: w } },
      choices: opts.map((n) => ({ id: String(n), view: { kind: 'claps', n }, say: numWord(n) })),
      answer: String(parts.length),
      reveal: [`${parts.map(capital).join('… ')}. ${capital(numWord(parts.length))} ${parts.length === 1 ? 'clap' : 'claps'}.`],
    }
  },
}

const blend: QuizDef = {
  id: 'blend',
  levels: ['two to pick from', 'three to pick from', 'tricky ones that sound alike'],
  make(level) {
    const b = pick(BLENDS)
    let others: string[]
    if (level >= 3) {
      const same = BLENDS.filter((x) => x.word !== b.word && x.robot.slice(0, 2) === b.robot.slice(0, 2)).map((x) => x.word)
      others = [...sample(same, 2), ...sample(BLENDS.filter((x) => x.word !== b.word).map((x) => x.word), 2)].filter((v, i, a) => a.indexOf(v) === i).slice(0, 2)
    } else others = sample(BLENDS.filter((x) => x.word !== b.word).map((x) => x.word), level === 1 ? 1 : 2)
    return {
      ask: ['Robot talk! What am I saying?', b.robot],
      caption: 'Robot talk! What am I saying?',
      choices: shuffle([b.word, ...others]).map(picChoice),
      answer: b.word,
      reveal: [`${b.robot} ${capital(b.word)}!`],
    }
  },
}

const read: QuizDef = {
  id: 'read',
  levels: ['two pictures', 'three pictures', 'words that look alike', 'four pictures'],
  make(level) {
    const w = pick(CVC_WORDS)
    let others: string[]
    if (level === 3) {
      const fam = CVC.find((f) => f.includes(w))!.filter((x) => x !== w)
      others = [...sample(fam, 2), ...sample(CVC_WORDS.filter((x) => x !== w && !fam.includes(x)), 2)].slice(0, 2)
    } else others = sample(CVC_WORDS.filter((x) => x !== w), level === 1 ? 1 : level === 2 ? 2 : 3)
    return {
      ask: ['Can you read this word? Find the picture.'],
      show: { kind: 'view', view: { kind: 'word', text: w } },
      choices: shuffle([w, ...others]).map((k) => ({ ...picChoice(k), say: undefined })),
      answer: w,
      reveal: [`${capital(w.split('').map(letterSay).join(', '))}. ${capital(w)}!`],
      wide: level === 4,
    }
  },
}

const sight: QuizDef = {
  id: 'sight',
  levels: SIGHT.map((s) => s.slice(0, 5).join(' ')),
  make(level) {
    const pool = SIGHT.slice(0, level).flat()
    const fresh = SIGHT[level - 1]
    const w = Math.random() < 0.65 ? pick(fresh) : pick(pool)
    const others = sample(pool.filter((x) => x !== w), 2)
    return {
      ask: [`Find the word: ${w}.`],
      caption: 'Listen, then find the word.',
      choices: shuffle([w, ...others]).map((x) => ({ id: x, view: { kind: 'word', text: x } })),
      answer: w,
      reveal: [`${capital(w)}. You found ${w}!`],
    }
  },
}

// ---------------------------------------------------------------- numeracy
const count: QuizDef = {
  id: 'count',
  levels: ['up to 5', 'up to 10', 'up to 15', 'up to 20'],
  make(level) {
    const max = [5, 10, 15, 20][level - 1]
    const n = between(level === 1 ? 1 : Math.ceil(max / 2) - 2, max)
    const thing = pick(COUNTABLES)
    return {
      ask: [`How many ${thing.many}? Tap each one to count.`],
      show: { kind: 'count', k: thing.word, n },
      choices: shuffle([n, ...nearby(n, 1, max + 1, 2)]).map(numChoice),
      answer: String(n),
      reveal: [`${capital(countOf(n, thing.word))}!`],
    }
  },
}

const quick: QuizDef = {
  id: 'quick',
  levels: ['dice 1 to 3', 'dice 1 to 5', 'mixed-up dots to 5', 'up to 10 (five and some more)'],
  make(level) {
    const max = level === 1 ? 3 : level === 4 ? 10 : 5
    const n = between(level === 4 ? 5 : 1, max)
    const layout = level === 3 ? 'scatter' : 'dice'
    return {
      ask: ['Quick look! How many dots?'],
      show: { kind: 'flash', view: { kind: 'dots', n, layout }, ms: level === 1 ? 2000 : 1500 },
      choices: shuffle([n, ...nearby(n, 1, max, 2)]).map(numChoice),
      answer: String(n),
      reveal: [`${capital(numWord(n))}!`],
    }
  },
}

const numbers: QuizDef = {
  id: 'numbers',
  levels: ['0 to 5', '0 to 10', '0 to 20', 'teen numbers (11 to 19)'],
  make(level) {
    const [lo, hi] = [[0, 5], [0, 10], [0, 20], [11, 19]][level - 1]
    const n = between(lo, hi)
    const k = level >= 3 ? 3 : 2
    let others = nearby(n, lo, hi, k)
    if (level === 4) others = [...new Set([...(n % 10 && n < 20 ? [(n % 10) * 10] : []).filter((x) => x <= 90 && x !== n), ...others])].slice(0, k)
    return {
      ask: [`Find the number ${numWord(n)}.`],
      choices: shuffle([n, ...others]).map((x) => ({ id: String(x), view: { kind: 'num', n: x } })),
      answer: String(n),
      reveal: [`${capital(numWord(n))}!`],
      wide: k >= 3,
    }
  },
}

const nextnum: QuizDef = {
  id: 'next',
  levels: ['counting on to 5', 'counting on to 10', 'counting on to 20', 'before and in-between'],
  make(level) {
    const max = [5, 10, 20, 20][level - 1]
    if (level === 4 && Math.random() < 0.6) {
      const n = between(1, 19)
      const before = Math.random() < 0.5
      const ans = before ? n - 1 : n + 1
      return {
        ask: [before ? `What number comes before ${numWord(n)}?` : `What number comes after ${numWord(n)}?`],
        show: { kind: 'track', nums: before ? [null, n] : [n, null] },
        choices: shuffle([ans, ...nearby(ans, 0, 20, 2).filter((x) => x !== n)]).slice(0, 3).map(numChoice),
        answer: String(ans),
        reveal: [before ? `${capital(numWord(ans))} comes before ${numWord(n)}.` : `${capital(numWord(ans))} comes after ${numWord(n)}.`],
      }
    }
    const start = between(level === 1 ? 1 : level === 2 ? 1 : 5, max - 3)
    const seq = [start, start + 1, start + 2]
    const ans = start + 3
    return {
      ask: [`${seq.map((x) => capital(numWord(x))).join(', ')}… what comes next?`],
      show: { kind: 'track', nums: [...seq, null] },
      choices: shuffle([ans, ...nearby(ans, 0, max + 1, 2).filter((x) => !seq.includes(x)).concat([start]).slice(0, 2)]).map(numChoice),
      answer: String(ans),
      reveal: [`${[...seq, ans].map((x) => capital(numWord(x))).join(', ')}!`],
    }
  },
}

const more: QuizDef = {
  id: 'more',
  levels: ['up to 5', 'up to 10', 'up to 20 (watch out for big pictures!)', 'which has fewer?'],
  make(level) {
    const max = [5, 10, 20, 10][level - 1]
    const a = between(1, max - 1)
    let b = between(1, max)
    while (b === a || (level === 1 && Math.abs(a - b) < 2)) b = between(1, max)
    const thing = pick(COUNTABLES)
    const fewer = level === 4
    const bigger = fewer ? Math.min(a, b) : Math.max(a, b)
    // level 3: draw the smaller group with bigger pictures, so size can't give the answer away
    const choices: Choice[] = [a, b].map((n) => ({ id: String(n), view: { kind: 'group', k: thing.word, n, small: level === 3 ? n === Math.max(a, b) : false } }))
    return {
      ask: [fewer ? `Which one has fewer ${thing.many}?` : `Which one has more ${thing.many}?`],
      choices,
      answer: String(bigger),
      reveal: [fewer ? `${capital(countOf(bigger, thing.word))}. That’s fewer!` : `${capital(countOf(bigger, thing.word))}. That’s more!`],
    }
  },
}

const frame: QuizDef = {
  id: 'frame',
  levels: ['make 5', 'make 10', 'hidden bears (up to 10)'],
  make(level) {
    if (level === 3) {
      const total = between(3, 10)
      const out = between(1, total - 1)
      const hid = total - out
      return {
        ask: [`There are ${numWord(total)} bears. ${capital(numWord(out))} are outside the cave. How many are hiding?`],
        show: { kind: 'hide', k: 'bear', total, out },
        choices: shuffle([hid, ...nearby(hid, 0, total, 2)]).map(numChoice),
        answer: String(hid),
        reveal: [`${capital(numWord(out))} and ${numWord(hid)} make ${numWord(total)}.`],
      }
    }
    const size = level === 1 ? 5 : 10
    const filled = between(1, size - 1)
    const need = size - filled
    return {
      ask: [`How many more to make ${numWord(size)}?`],
      show: { kind: 'frame', size, filled },
      choices: shuffle([need, ...nearby(need, 0, size, 2)]).map(numChoice),
      answer: String(need),
      reveal: [`${capital(numWord(filled))} and ${numWord(need)} make ${numWord(size)}.`],
    }
  },
}

const sums: QuizDef = {
  id: 'sums',
  levels: ['adding, up to 5', 'taking away, up to 5', 'adding and taking away, up to 10', 'money: $1 coins'],
  make(level) {
    const max = level <= 2 ? 5 : 10
    const op: '+' | '-' = level === 1 ? '+' : level === 2 ? '-' : Math.random() < 0.5 ? '+' : '-'
    let a: number, b: number
    if (op === '+') {
      a = between(1, max - 1)
      b = between(1, max - a)
    } else {
      a = between(2, max)
      b = between(1, a - 1)
    }
    const ans = op === '+' ? a + b : a - b
    const choices = shuffle([ans, ...nearby(ans, 0, max, 2)]).map(numChoice)
    if (level === 4) {
      const buy = pick(['apple', 'ball', 'book', 'kite', 'teddy'])
      const ask = op === '+' ? [`Joey has ${numWord(a)} ${a === 1 ? 'coin' : 'coins'}. Mum gives him ${numWord(b)} more. How many coins now?`] : [`Joey has ${numWord(a)} coins. He buys ${art(buy)} ${buy} for ${numWord(b)} ${b === 1 ? 'coin' : 'coins'}. How many coins are left?`]
      return { ask, show: { kind: 'sum', k: op === '+' ? 'coin' : buy, a, b, op, coins: true }, choices, answer: String(ans), reveal: [`${capital(numWord(ans))} ${ans === 1 ? 'coin' : 'coins'}!`] }
    }
    const st = pick(SUM_STORIES)
    const some = `${capital(numWord(a))} ${a === 1 ? st.word : st.many}`
    const ask = op === '+' ? [`${some} ${a === 1 ? 'is' : 'are'} ${st.place}. ${capital(numWord(b))} more ${st.come}. How many now?`] : [`${some} ${a === 1 ? 'is' : 'are'} ${st.place}. ${capital(numWord(b))} ${st.go}. How many are left?`]
    return {
      ask,
      show: { kind: 'sum', k: st.word, a, b, op },
      choices,
      answer: String(ans),
      reveal: [op === '+' ? `${capital(numWord(a))} and ${numWord(b)} more make ${numWord(ans)}.` : `${capital(numWord(a))} take away ${numWord(b)} leaves ${numWord(ans)}.`],
    }
  },
}

const PATTERN_PICS = ['apple', 'banana', 'star', 'ball', 'flower', 'car', 'duck', 'leaf']
const pattern: QuizDef = {
  id: 'pattern',
  levels: ['red, blue, red, blue', 'two the same, then one different', 'three things in turn', 'picture patterns'],
  make(level) {
    const unit = level === 1 ? 'AB' : level === 2 ? pick(['AAB', 'ABB']) : level === 3 ? 'ABC' : pick(['AB', 'AAB', 'ABC', 'ABB'])
    const letters = [...new Set(unit.split(''))]
    let views: View[]
    if (level === 4) views = sample(PATTERN_PICS, letters.length).map((k) => ({ kind: 'pic', k }))
    else {
      const shapes = sample(SHAPES.filter((s) => s !== 'oval'), letters.length)
      const cols = sample(SHAPE_COLOURS, letters.length)
      views = letters.map((_, i) => ({ kind: 'shape', shape: level === 1 ? 'circle' : shapes[i], color: cols[i] }))
      if (level === 1) views = views.map((v, i) => ({ ...(v as Extract<View, { kind: 'shape' }>), shape: i === 0 ? 'circle' : 'square' }))
    }
    const of = (ch: string) => views[letters.indexOf(ch)]
    const len = unit.length * 2 + (level >= 3 ? 1 : 0)
    const seq = Array.from({ length: len + 1 }, (_, i) => unit[i % unit.length])
    const ans = seq[len]
    const items = seq.slice(0, len).map(of)
    const opts = letters.length >= 3 ? letters : [...letters, 'X']
    const extra: View = level === 4 ? { kind: 'pic', k: pick(PATTERN_PICS.filter((k) => !views.some((v) => v.kind === 'pic' && v.k === k))) } : { kind: 'shape', shape: 'triangle', color: SHAPE_COLOURS.find((c) => !views.some((v) => v.kind === 'shape' && v.color === c))! }
    return {
      ask: ['What comes next in the pattern?'],
      show: { kind: 'pattern', items },
      choices: shuffle(opts).map((ch) => ({ id: ch, view: ch === 'X' ? extra : of(ch) })),
      answer: ans,
      reveal: ['Yes! The pattern keeps going.'],
    }
  },
}

const shapes: QuizDef = {
  id: 'shapes',
  levels: ['circle, square, triangle', '+ rectangle, oval, star', 'shapes all around us'],
  make(level) {
    if (level === 3) {
      const t = pick(SHAPE_THINGS)
      const others = sample(SHAPES.filter((s) => s !== t.shape), 2)
      return {
        ask: [`What shape can you see in the ${named(t.word)}?`],
        show: { kind: 'view', view: { kind: 'pic', k: t.word } },
        choices: shuffle([t.shape, ...others]).map((s) => ({ id: s, view: { kind: 'shape', shape: s, color: pick(SHAPE_COLOURS) }, say: s })),
        answer: t.shape,
        reveal: [`The ${named(t.word)} is like ${art(t.shape)} ${t.shape}.`],
      }
    }
    const pool: Shape[] = level === 1 ? ['circle', 'square', 'triangle'] : [...SHAPES]
    const s = pick(pool)
    const others = sample(pool.filter((x) => x !== s), level === 1 ? 2 : 3)
    return {
      ask: [`Find the ${s}.`],
      choices: shuffle([s, ...others]).map((x) => ({ id: x, view: { kind: 'shape', shape: x, color: pick(SHAPE_COLOURS) }, say: x })),
      answer: s,
      reveal: [`That’s ${art(s)} ${s}!`],
      wide: level > 1,
    }
  },
}

const where: QuizDef = {
  id: 'where',
  levels: ['on, under, in', '+ next to', '+ behind, in front of'],
  make(level) {
    const pool: Position[] = level === 1 ? ['on', 'under', 'in'] : level === 2 ? ['on', 'under', 'in', 'next to'] : [...POSITIONS]
    const p = pick(pool)
    const others = sample(pool.filter((x) => x !== p), 2)
    const k = pick(POSITION_THINGS)
    return {
      ask: [`Find the ${k} ${p} the box.`],
      choices: shuffle([p, ...others]).map((x) => ({ id: x, view: { kind: 'pos', k, pos: x } })),
      answer: p,
      reveal: [`The ${k} is ${p} the box.`],
    }
  },
}

const LONG_COLOURS = ['#ff6b6b', '#3a86ff', '#2ec4b6', '#9b5de5', '#ff9f1c']
const compare: QuizDef = {
  id: 'compare',
  levels: ['longer and taller', 'heavier and holds more', 'shorter, lighter, takes longer'],
  make(level) {
    if (level === 1 || (level === 3 && Math.random() < 0.3)) {
      const tower = Math.random() < 0.5
      const [x, y] = sample([2, 3, 4, 5, 6, 7], 2)
      const want = level === 3 ? 'small' : 'big'
      const ans = want === 'big' ? Math.max(x, y) : Math.min(x, y)
      const [c1, c2] = sample(LONG_COLOURS, 2)
      const word = tower ? (want === 'big' ? 'taller' : 'shorter') : want === 'big' ? 'longer' : 'shorter'
      return {
        ask: [tower ? `Which tower is ${word}?` : `Which snake is ${word}?`],
        choices: [x, y].map((n, i) => ({ id: String(n), view: tower ? { kind: 'tower', n, color: i ? c2 : c1 } : { kind: 'bar', len: n, color: i ? c2 : c1 } })),
        answer: String(ans),
        reveal: [`That one is ${word}!`],
      }
    }
    const kinds = level === 2 ? COMPARE.filter((c) => c.kind !== 'long') : COMPARE
    const c = pick(kinds)
    const flip = level === 3 && c.kind !== 'long' && Math.random() < 0.5
    const q = c.kind === 'heavy' ? (flip ? 'lighter' : 'heavier') : c.kind === 'holds' ? (flip ? 'holds less' : 'holds more') : 'takes longer'
    const ans = flip ? c.small : c.big
    const ask = c.kind === 'long' ? 'Which takes longer?' : c.kind === 'heavy' ? `Which is ${q}?` : `Which one ${q}?`
    return {
      ask: [ask],
      choices: shuffle([c.big, c.small]).map(picChoice),
      answer: ans,
      reveal: [c.kind === 'long' ? `${capital(named(c.big))} takes longer than ${named(c.small)}.` : `The ${named(ans)} ${c.kind === 'heavy' ? 'is' : ''} ${q}.`.replace('  ', ' ')],
    }
  },
}

const myday: QuizDef = {
  id: 'myday',
  levels: ['morning and night', 'morning, lunchtime, afternoon, night', 'days of the week'],
  make(level) {
    if (level === 3) {
      const i = rand(6)
      const ans = WEEKDAYS[i + 1]
      const others = sample(WEEKDAYS.filter((d) => d !== ans && d !== WEEKDAYS[i]), 2)
      return {
        ask: [`What day comes after ${WEEKDAYS[i]}?`],
        show: { kind: 'view', view: { kind: 'text', text: WEEKDAYS[i] } },
        choices: shuffle([ans, ...others]).map((d) => ({ id: d, view: { kind: 'text', text: d }, say: d })),
        answer: ans,
        reveal: [`${WEEKDAYS[i]}, then ${ans}.`],
      }
    }
    const times = level === 1 ? (['morning', 'night'] as const) : TIMES
    const ev = pick(DAY_EVENTS.filter((e) => (times as readonly string[]).includes(e.time)))
    const others = sample(times.filter((t) => t !== ev.time), Math.min(2, times.length - 1))
    return {
      ask: [`When do we ${ev.says}?`],
      show: { kind: 'view', view: { kind: 'pic', k: ev.word } },
      choices: shuffle([ev.time, ...others]).map((t) => ({ id: t, view: { kind: 'pic', k: TIME_PIC[t] }, say: t === 'lunchtime' ? 'at lunchtime' : t === 'night' ? 'at night' : `in the ${t}` })),
      answer: ev.time,
      reveal: [`We ${ev.says} ${ev.time === 'lunchtime' ? 'at lunchtime' : ev.time === 'night' ? 'at night' : `in the ${ev.time}`}.`],
    }
  },
}

export const QUIZZES: Record<string, QuizDef> = Object.fromEntries([abc, bigsmall, first, rhyme, clap, blend, read, sight, count, quick, numbers, nextnum, more, frame, sums, pattern, shapes, where, compare, myday].map((q) => [q.id, q]))
