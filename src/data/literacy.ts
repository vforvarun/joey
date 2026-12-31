// Word sets for the literacy games. Every word needs a picture (npm run check).

/** Rhyming families: words in a set rhyme with each other and with no other set. */
export const RHYMES: string[][] = [
  ['cat', 'hat', 'bat'],
  ['dog', 'frog', 'log'],
  ['bee', 'tree', 'key', 'three'],
  ['snake', 'cake', 'rake'],
  ['moon', 'spoon'],
  ['nose', 'rose', 'hose'],
  ['bell', 'shell'],
  ['king', 'ring', 'swing'],
  ['star', 'car', 'jar'],
  ['fish', 'dish'],
  ['bug', 'mug', 'rug', 'jug'],
  ['sock', 'clock', 'rock'],
  ['goat', 'boat', 'coat'],
  ['pen', 'hen', 'ten'],
  ['bear', 'chair', 'pear'],
  ['fox', 'box'],
  ['bed', 'bread', 'red'],
  ['mouse', 'house'],
  ['train', 'rain', 'chain'],
]

/** Words and their beats (syllables), for clapping. */
export const CLAPS: [string, string[]][] = [
  ['cat', ['cat']], ['dog', ['dog']], ['sun', ['sun']], ['ball', ['ball']], ['fish', ['fish']], ['bus', ['bus']], ['hat', ['hat']], ['tree', ['tree']],
  ['rabbit', ['rab', 'bit']], ['monkey', ['mon', 'key']], ['apple', ['ap', 'ple']], ['teddy', ['ted', 'dy']], ['rainbow', ['rain', 'bow']], ['pencil', ['pen', 'cil']], ['zebra', ['ze', 'bra']], ['rocket', ['rock', 'et']],
  ['banana', ['ba', 'na', 'na']], ['elephant', ['el', 'e', 'phant']], ['butterfly', ['but', 'ter', 'fly']], ['dinosaur', ['di', 'no', 'saur']], ['kangaroo', ['kan', 'ga', 'roo']], ['umbrella', ['um', 'brel', 'la']], ['octopus', ['oc', 'to', 'pus']], ['koala', ['ko', 'a', 'la']],
  ['watermelon', ['wa', 'ter', 'mel', 'on']], ['caterpillar', ['cat', 'er', 'pil', 'lar']], ['alligator', ['al', 'li', 'ga', 'tor']], ['helicopter', ['hel', 'i', 'cop', 'ter']],
]

/**
 * Robot talk (blending): the first sound is stretched, then the rest — "sss… un". Only words that start with
 * a sound you can stretch (s, m, f, n, l, sh, r, z, v), the easiest kind to blend.
 */
export const BLENDS: { word: string; robot: string }[] = [
  { word: 'sun', robot: 'Sss… un.' }, { word: 'sock', robot: 'Sss… ock.' }, { word: 'six', robot: 'Sss… ix.' },
  { word: 'mop', robot: 'Mmm… op.' }, { word: 'map', robot: 'Mmm… ap.' }, { word: 'moon', robot: 'Mmm… oon.' },
  { word: 'fan', robot: 'Fff… an.' }, { word: 'fish', robot: 'Fff… ish.' }, { word: 'fox', robot: 'Fff… ox.' },
  { word: 'net', robot: 'Nnn… et.' }, { word: 'nut', robot: 'Nnn… ut.' }, { word: 'nose', robot: 'Nnn… ose.' },
  { word: 'log', robot: 'Lll… og.' }, { word: 'leg', robot: 'Lll… eg.' }, { word: 'lion', robot: 'Lll… ion.' },
  { word: 'ship', robot: 'Shhh… ip.' }, { word: 'shell', robot: 'Shhh… ell.' }, { word: 'sheep', robot: 'Shhh… eep.' },
  { word: 'rug', robot: 'Rrr… ug.' }, { word: 'ring', robot: 'Rrr… ing.' }, { word: 'rain', robot: 'Rrr… ain.' },
  { word: 'zip', robot: 'Zzz… ip.' }, { word: 'zoo', robot: 'Zzz… oo.' }, { word: 'van', robot: 'Vvv… an.' },
]

/** Consonant–vowel–consonant words to read, grouped by their ending so later levels can offer look-alikes. */
export const CVC: string[][] = [
  ['cat', 'hat', 'bat'],
  ['pig', 'wig', 'dig'],
  ['dog', 'log'],
  ['sun', 'bun', 'run'],
  ['bus', 'cup', 'pup'],
  ['bed', 'red'],
  ['fox', 'box'],
  ['mop', 'top', 'hop'],
  ['net', 'wet', 'jet'],
  ['pen', 'hen', 'ten'],
  ['map', 'cap', 'tap'],
  ['jug', 'rug', 'bug', 'mug'],
  ['van', 'fan', 'can'],
  ['zip', 'lip'],
  ['pin', 'bin'],
  ['leg', 'peg', 'web'],
]
export const CVC_WORDS = CVC.flat()

/** High-frequency ("sight" / "magic") words, in four sets. */
export const SIGHT: string[][] = [
  ['I', 'a', 'the', 'is', 'it', 'in', 'at', 'and', 'my', 'to'],
  ['me', 'we', 'go', 'no', 'up', 'can', 'see', 'like', 'look', 'on'],
  ['mum', 'dad', 'he', 'she', 'you', 'am', 'said', 'here', 'big', 'come'],
  ['was', 'they', 'this', 'what', 'are', 'for', 'of', 'have', 'all', 'play'],
]
