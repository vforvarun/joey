// Material for the number games. Every picture word needs an ARASAAC picture (npm run check).

export const NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
export const numWord = (n: number) => NUM_WORDS[n] ?? String(n)

/** Things to count, with their plural. */
export const COUNTABLES: { word: string; many: string }[] = [
  { word: 'apple', many: 'apples' }, { word: 'ball', many: 'balls' }, { word: 'duck', many: 'ducks' }, { word: 'star', many: 'stars' },
  { word: 'car', many: 'cars' }, { word: 'fish', many: 'fish' }, { word: 'teddy', many: 'teddies' }, { word: 'flower', many: 'flowers' },
  { word: 'butterfly', many: 'butterflies' }, { word: 'banana', many: 'bananas' }, { word: 'bee', many: 'bees' }, { word: 'frog', many: 'frogs' },
  { word: 'strawberry', many: 'strawberries' }, { word: 'balloon', many: 'balloons' }, { word: 'shell', many: 'shells' }, { word: 'leaf', many: 'leaves' },
]
export const manyOf = (word: string) => COUNTABLES.find((c) => c.word === word)?.many ?? word + 's'
export const countOf = (n: number, word: string) => `${numWord(n)} ${n === 1 ? word : manyOf(word)}`

/** Familiar 2D shapes (drawn by the app). */
export const SHAPES = ['circle', 'square', 'triangle', 'rectangle', 'oval', 'star'] as const
export type Shape = (typeof SHAPES)[number]
/** Everyday things and the shape you can see in them. */
export const SHAPE_THINGS: { word: string; shape: Shape }[] = [
  { word: 'clock', shape: 'circle' }, { word: 'wheel', shape: 'circle' }, { word: 'plate', shape: 'circle' }, { word: 'sun', shape: 'circle' },
  { word: 'door', shape: 'rectangle' }, { word: 'book', shape: 'rectangle' }, { word: 'bed', shape: 'rectangle' },
  { word: 'window', shape: 'square' }, { word: 'present', shape: 'square' },
  { word: 'pizza', shape: 'triangle' }, { word: 'tent', shape: 'triangle' }, { word: 'sail', shape: 'triangle' },
  { word: 'football', shape: 'oval' }, { word: 'mirror', shape: 'oval' },
  { word: 'starfish', shape: 'star' },
]
export const SHAPE_COLOURS = ['#ff6b6b', '#3a86ff', '#2ec4b6', '#ffbe0b', '#9b5de5', '#f15bb5']

/** Position words, drawn as a box and a teddy. */
export const POSITIONS = ['on', 'under', 'in', 'next to', 'behind', 'in front of'] as const
export type Position = (typeof POSITIONS)[number]
export const POSITION_THINGS = ['teddy', 'ball', 'koala', 'duck']

/** Pairs for "which is heavier / holds more / takes longer": the first is the bigger one. */
export const COMPARE: { kind: 'heavy' | 'holds' | 'long'; big: string; small: string }[] = [
  { kind: 'heavy', big: 'elephant', small: 'mouse' }, { kind: 'heavy', big: 'watermelon', small: 'grapes' }, { kind: 'heavy', big: 'truck', small: 'feather' },
  { kind: 'heavy', big: 'rock', small: 'leaf' }, { kind: 'heavy', big: 'horse', small: 'cat' }, { kind: 'heavy', big: 'car', small: 'bike' },
  { kind: 'holds', big: 'bath', small: 'cup' }, { kind: 'holds', big: 'bucket', small: 'spoon' }, { kind: 'holds', big: 'swimming pool', small: 'bowl' },
  { kind: 'holds', big: 'jug', small: 'cup' }, { kind: 'holds', big: 'suitcase', small: 'purse' },
  { kind: 'long', big: 'sleep', small: 'act:clapping' }, { kind: 'long', big: 'birthday party', small: 'act:sneezing' }, { kind: 'long', big: 'movie', small: 'act:brushing' },
]

/** Times of the day, and things we usually do then. */
export const TIMES = ['morning', 'lunchtime', 'afternoon', 'night'] as const
export type TimeOfDay = (typeof TIMES)[number]
export const TIME_PIC: Record<TimeOfDay, string> = { morning: 'time:morning', lunchtime: 'time:lunchtime', afternoon: 'time:afternoon', night: 'time:night' }
export const DAY_EVENTS: { word: string; time: TimeOfDay; says: string }[] = [
  { word: 'act:waking up', time: 'morning', says: 'wake up' },
  { word: 'breakfast', time: 'morning', says: 'eat breakfast' },
  { word: 'lunch', time: 'lunchtime', says: 'eat lunch' },
  { word: 'place:park', time: 'afternoon', says: 'play at the park' },
  { word: 'sleep', time: 'night', says: 'go to sleep' },
  { word: 'moon', time: 'night', says: 'see the moon' },
]
export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** Sorting questions with two outcomes (yes / no). */
export const SORTS: { q: string; yes: string[]; no: string[] }[] = [
  { q: 'Is it an animal?', yes: ['dog', 'cat', 'cow', 'duck', 'lion', 'frog', 'horse', 'koala'], no: ['ball', 'car', 'shoe', 'apple', 'chair', 'book', 'hat', 'cup'] },
  { q: 'Can it fly?', yes: ['bird', 'plane', 'butterfly', 'bee', 'helicopter', 'kite'], no: ['dog', 'car', 'fish', 'tree', 'chair', 'cow'] },
  { q: 'Is it food?', yes: ['apple', 'banana', 'bread', 'carrot', 'cheese', 'grapes', 'corn'], no: ['ball', 'shoe', 'car', 'book', 'sock', 'key'] },
  { q: 'Does it have wheels?', yes: ['car', 'bus', 'bike', 'train', 'truck', 'pram'], no: ['boat', 'horse', 'chair', 'tree', 'kite', 'bed'] },
  { q: 'Do we wear it?', yes: ['hat', 'shoe', 'sock', 'shirt', 'jeans', 'coat'], no: ['apple', 'ball', 'dog', 'cup', 'tree', 'bus'] },
]

/** People to share with (fair sharing). */
export const SHARE_FRIENDS = ['boy', 'girl', 'teddy', 'koala']
export const SHARE_THINGS = ['strawberry', 'apple', 'ball', 'star', 'banana', 'flower']

/** Things to add to or take away from, for story sums: [word, plural, where they are, coming, going]. */
export const SUM_STORIES: { word: string; many: string; place: string; come: string; go: string }[] = [
  { word: 'duck', many: 'ducks', place: 'in the pond', come: 'swim over', go: 'swim away' },
  { word: 'bird', many: 'birds', place: 'in the tree', come: 'fly in', go: 'fly away' },
  { word: 'frog', many: 'frogs', place: 'on the log', come: 'hop on', go: 'hop off' },
  { word: 'kangaroo', many: 'kangaroos', place: 'in the paddock', come: 'hop in', go: 'hop away' },
  { word: 'balloon', many: 'balloons', place: 'at the party', come: 'arrive', go: 'pop' },
]
/** Coins for the money sums: Australian $1 coins. */
export const COIN = 'coin'
