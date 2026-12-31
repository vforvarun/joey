// Letters, in the order they are commonly taught in Victorian Foundation classrooms (systematic synthetic
// phonics): s a t p i n first, so children can read words like "sat", "pin" and "tap" early.

/** Letter groups: level 1 = group 1, level 2 adds group 2, and so on. */
export const LETTER_GROUPS: string[][] = [
  ['s', 'a', 't', 'p', 'i', 'n'],
  ['m', 'd', 'g', 'o', 'c', 'k'],
  ['e', 'u', 'r', 'h', 'b', 'f', 'l'],
  ['j', 'v', 'w', 'x', 'y', 'z', 'q'],
]
export const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('')
export const lettersUpTo = (level: number) => LETTER_GROUPS.slice(0, Math.max(1, Math.min(level, LETTER_GROUPS.length))).flat()

/** One key picture per letter: the word starts with the letter's most common sound (x is at the end of fox). */
export const KEY_WORD: Record<string, string> = {
  a: 'apple', b: 'ball', c: 'cat', d: 'dog', e: 'elephant', f: 'fish', g: 'goat', h: 'hat', i: 'igloo', j: 'jug', k: 'kite', l: 'lion', m: 'moon',
  n: 'nest', o: 'octopus', p: 'pig', q: 'queen', r: 'rabbit', s: 'sun', t: 'tiger', u: 'umbrella', v: 'van', w: 'web', x: 'fox', y: 'yoyo', z: 'zebra',
}

/** Words that start with each letter's sound (for "first sounds"). x has none: few words start with its sound.
 * Number words are left out: their pictures are numerals, which is confusing in a picture game. */
export const STARTS: Record<string, string[]> = {
  s: ['sun', 'sock', 'seal', 'sofa', 'saw'],
  a: ['apple', 'ant', 'alligator', 'astronaut'],
  t: ['tiger', 'teddy', 'tent', 'tap', 'tooth'],
  p: ['pig', 'pen', 'pear', 'panda', 'penguin', 'pizza'],
  i: ['igloo', 'insect'],
  n: ['nest', 'nose', 'net', 'nut'],
  m: ['moon', 'mouse', 'map', 'mop', 'monkey', 'milk'],
  d: ['dog', 'duck', 'door', 'drum', 'dinosaur', 'doll'],
  g: ['goat', 'girl', 'gift', 'guitar', 'gorilla'],
  o: ['octopus', 'orange', 'ostrich', 'otter'],
  c: ['cat', 'cup', 'car', 'cow', 'carrot', 'cake'],
  k: ['kite', 'key', 'kangaroo', 'koala'],
  e: ['elephant', 'elbow', 'envelope'],
  u: ['umbrella'],
  r: ['rabbit', 'rain', 'ring', 'rocket', 'rose', 'rainbow'],
  h: ['hat', 'horse', 'house', 'hand', 'heart', 'hen'],
  b: ['ball', 'bus', 'bed', 'bee', 'banana', 'boat'],
  f: ['fish', 'fan', 'frog', 'fox', 'feather'],
  l: ['lion', 'leg', 'leaf', 'lamp', 'lemon', 'ladder'],
  j: ['jug', 'jam', 'jet', 'juice', 'jeans'],
  v: ['van', 'vase', 'violin', 'volcano'],
  w: ['web', 'watch', 'window', 'worm', 'wheel', 'whale'],
  y: ['yoyo', 'yacht', 'yellow'],
  z: ['zebra', 'zip', 'zoo'],
  q: ['queen'],
}
/** c and k make the same sound, so "first sounds" never offers one as a wrong answer for the other. */
export const SAME_SOUND: Record<string, string> = { c: 'k', k: 'c' }

/** How each letter's name is written for the voice. A bare "A" is read as the word "a" ("uh"), so names are
 * spelled out the way they sound (Australian "zed"). The app shows the letter itself. */
export const LETTER_NAME: Record<string, string> = {
  a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'jee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'ell', m: 'em',
  n: 'en', o: 'oh', p: 'pee', q: 'cue', r: 'ar', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double you', x: 'ex', y: 'why', z: 'zed',
}
/** A letter's spoken name, for either case. */
export const letterName = (l: string) => LETTER_NAME[l.toLowerCase()] ?? l
