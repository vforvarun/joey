// Picture keys: a word ("dog"), or a prefixed key ("act:waving", "time:night", "place:park", "tile:count").
// A trailing digit makes a second key for the same word (e.g. "sandwich2").

/** The word to say or show for a picture key. */
export const wordOf = (k: string) => k.replace(/^\w+:/, '').replace(/\d+$/, '')

/** ARASAAC search words, when the plain word is ambiguous or finds the wrong thing. */
export const QUERY: Record<string, string> = {
  bat: 'bat animal', seal: 'seal animal', saw: 'handsaw', tap: 'tap water', nut: 'walnut', map: 'map', mop: 'mop', net: 'fishing net', ring: 'ring jewel',
  key: 'key', mat: 'doormat', log: 'log wood', jog: 'jog', run: 'run', dig: 'dig', hop: 'jump', wet: 'wet', hip: 'hip', lip: 'lips', bin: 'rubbish bin',
  tin: 'tin can', can: 'tin can', peg: 'clothes peg', pup: 'puppy', bun: 'bread roll', top: 'spinning top', jet: 'jet plane', cap: 'cap', pin: 'drawing pin',
  web: 'cobweb', zip: 'zip fastener', hose: 'hose', rake: 'rake', jar: 'jar', chain: 'chain', swing: 'swing', rock: 'stone', sail: 'sailing boat',
  present: 'gift', football: 'rugby ball', bike: 'bicycle', bath: 'bathtub', movie: 'cinema', 'swimming pool': 'swimming pool', truck: 'lorry', teddy: 'teddy bear',
  'time:morning': 'morning', 'time:lunchtime': 'lunch', 'time:afternoon': 'afternoon', 'time:night': 'night', 'act:waking up': 'wake up', 'act:brushing': 'brush teeth',
  'act:clapping': 'clap', 'act:sneezing': 'sneeze', 'act:waving': 'wave', 'act:sleeping': 'sleep', 'act:hugging': 'hug', 'act:writing': 'write',
  'place:park': 'park', 'birthday party': 'birthday party', mum: 'mother', dad: 'father', 'look for': 'search', 'drink bottle': 'water bottle', yoyo: 'yo-yo',
  three: 'number three', five: 'number five', six: 'number six', nine: 'number nine', ten: 'number ten', zero: 'number zero', red: 'red colour', yellow: 'yellow colour',
  colours: 'colours', insect: 'insect', igloo: 'igloo', watch: 'wristwatch', starfish: 'starfish', plate: 'plate', wheel: 'wheel', yacht: 'yacht', pram: 'pram',
  orange: 'orange fruit', nest: 'nest', hand: 'hand', heart: 'heart', leg: 'leg', nose: 'nose', elbow: 'elbow', tooth: 'tooth', fan: 'fan',
}

/** Search hints: prefer pictures with these tags/categories. */
export const HINT: Record<string, string[]> = {
  bat: ['animal'], seal: ['animal'], fan: ['object', 'household'], key: ['object'], ring: ['jewellery', 'jewelry', 'accessory'], watch: ['clock', 'accessory'],
  run: ['verb'], jog: ['verb'], dig: ['verb'], hop: ['verb'], 'act:waving': ['verb'], 'act:sleeping': ['verb'], 'act:clapping': ['verb'], 'act:sneezing': ['verb'],
  'act:brushing': ['verb', 'hygiene'], 'act:writing': ['verb'], 'act:hugging': ['verb'], 'act:waking up': ['verb'], 'look for': ['verb'], hen: ['animal'], ant: ['animal'],
}
