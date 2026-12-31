// Read-along stories. Each page has a question to chat about; each story ends with a short quiz
// (who, what, where) and a first–next–last ordering game. Choice keys are picture keys, or "num:5" for numbers.

export interface StoryPage {
  scene: string[] // picture keys, main thing first
  bg: string
  text: string
  ask: string // a question for the child
  tip: string // an idea for the grown-up
}
export interface StoryQuiz { ask: string; choices: string[]; answer: string }
export interface Story {
  id: string
  title: string
  cover: string // picture key
  color: string
  pages: StoryPage[]
  quiz: StoryQuiz[]
  order: number[] // three page indexes for "first, next, last"
}

export const STORIES: Story[] = [
  {
    id: 'school', title: 'Joey Goes to School', cover: 'school', color: '#ff8c42', order: [0, 2, 5],
    pages: [
      { scene: ['kangaroo', 'backpack', 'hat'], bg: '#fff3cc', text: 'It’s Joey’s first day of school! He puts on his hat and his backpack.', ask: 'What does Joey put on?', tip: 'Talk about your child’s own school bag and hat (no hat, no play!).' },
      { scene: ['mum', 'kangaroo', 'school'], bg: '#e1ecff', text: 'Mum hops with Joey all the way to school.', ask: 'Who takes Joey to school?', tip: 'Ask: “Who will take you to school?”' },
      { scene: ['teacher', 'act:waving'], bg: '#d9f6f3', text: 'His teacher says, “Hello, Joey! Welcome to Foundation!” Joey waves hello.', ask: 'What do we say to the teacher?', tip: 'Practise saying hello and your name to a new grown-up.' },
      { scene: ['blocks', 'girl'], bg: '#fde4f3', text: 'Joey builds a tall tower with blocks. A girl called Ava helps him. Now they are friends!', ask: 'What did Joey build?', tip: 'Talk about how to ask: “Can I play too?”' },
      { scene: ['lunchbox', 'apple', 'drink bottle'], bg: '#ece8ff', text: 'At lunchtime, Joey opens his lunchbox all by himself. Crunch! An apple.', ask: 'What is in Joey’s lunchbox?', tip: 'Practise opening the real lunchbox and drink bottle at home.' },
      { scene: ['dad', 'kangaroo', 'house'], bg: '#fff3cc', text: 'After school, Joey tells Dad all about his day. “I made a friend!”', ask: 'What was the best part of Joey’s day?', tip: 'Ask about your child’s day with open questions: “What made you laugh today?”' },
    ],
    quiz: [
      { ask: 'Who took Joey to school?', choices: ['mum', 'dad', 'teacher'], answer: 'mum' },
      { ask: 'What did Joey play with?', choices: ['blocks', 'ball', 'book'], answer: 'blocks' },
      { ask: 'Where did Joey go?', choices: ['school', 'beach', 'shop'], answer: 'school' },
    ],
  },
  {
    id: 'koala', title: 'Five Little Koalas', cover: 'koala', color: '#7cb518', order: [0, 2, 5],
    pages: [
      { scene: ['koala', 'tree'], bg: '#d9f6f3', text: 'Five little koalas sit up in a gum tree. One, two, three, four, five!', ask: 'How many koalas?', tip: 'Count on your fingers together.' },
      { scene: ['koala', 'leaf'], bg: '#fff3cc', text: 'One climbs down to munch a leaf. Now there are four.', ask: 'How many are left in the tree?', tip: 'Hold up five fingers and fold one down.' },
      { scene: ['koala', 'act:sleeping'], bg: '#ece8ff', text: 'One climbs down to have a nap. Now there are three.', ask: 'How many now?', tip: '“Four take away one is three.”' },
      { scene: ['koala', 'kangaroo'], bg: '#e1ecff', text: 'One climbs down to play with a kangaroo. Now there are two.', ask: 'Who did the koala play with?', tip: 'Ask your child to predict: “What will happen next?”' },
      { scene: ['koala', 'water'], bg: '#d9f6f3', text: 'One climbs down for a drink. Now there is one.', ask: 'How many koalas are left?', tip: 'Count the koalas that climbed down: “four came down”.' },
      { scene: ['koala', 'moon'], bg: '#1d3557', text: 'The last little koala climbs down. Good night, little koalas!', ask: 'How many koalas are in the tree now?', tip: 'Zero means none! Find other “zero” things: zero elephants in the room.' },
    ],
    quiz: [
      { ask: 'How many koalas were in the tree at the start?', choices: ['num:3', 'num:5', 'num:10'], answer: 'num:5' },
      { ask: 'Where did the koalas sit?', choices: ['tree', 'car', 'bed'], answer: 'tree' },
      { ask: 'What did the first koala eat?', choices: ['leaf', 'banana', 'cake'], answer: 'leaf' },
    ],
  },
  {
    id: 'teddy', title: 'Where Is Teddy?', cover: 'teddy', color: '#9b5de5', order: [0, 2, 5],
    pages: [
      { scene: ['girl', 'look for', 'teddy'], bg: '#fde4f3', text: 'Mia can’t find her teddy. Where is Teddy?', ask: 'Where could Teddy be?', tip: 'Wait for a guess. Any guess is a great turn!' },
      { scene: ['bed', 'under', 'sock'], bg: '#ece8ff', text: 'Is Teddy under the bed? No! Just a sock.', ask: 'What was under the bed?', tip: 'Stress the position words: “UNDER the bed.”' },
      { scene: ['box', 'blocks'], bg: '#fff3cc', text: 'Is Teddy in the box? No! Just some blocks.', ask: 'What was in the box?', tip: 'Let your child answer with a head shake or “no”.' },
      { scene: ['door', 'behind', 'cat'], bg: '#d9f6f3', text: 'Is Teddy behind the door? No! It’s the cat. Meow!', ask: 'Who is behind the door?', tip: 'Hide a toy at home and give position clues.' },
      { scene: ['bath', 'teddy'], bg: '#e1ecff', text: 'Is Teddy in the bath? Yes! There he is!', ask: 'Where was Teddy?', tip: 'Celebrate and repeat: “IN the bath!”' },
      { scene: ['girl', 'act:hugging', 'teddy'], bg: '#fde4f3', text: 'Mia gives Teddy a big hug. Found you, Teddy!', ask: 'How does Mia feel?', tip: 'Retell together: “First under the bed, then…”' },
    ],
    quiz: [
      { ask: 'What was Mia looking for?', choices: ['teddy', 'ball', 'cat'], answer: 'teddy' },
      { ask: 'Where was Teddy?', choices: ['bath', 'bed', 'box'], answer: 'bath' },
      { ask: 'Who was behind the door?', choices: ['cat', 'dog', 'mum'], answer: 'cat' },
    ],
  },
  {
    id: 'seed', title: 'The Little Seed', cover: 'sprout', color: '#2ec4b6', order: [0, 2, 4],
    pages: [
      { scene: ['seed', 'soil'], bg: '#f3ead8', text: 'A little seed goes into the soil.', ask: 'What is this?', tip: 'Name it, then wait: “A seed!”' },
      { scene: ['rain', 'seed'], bg: '#e1ecff', text: 'Drip, drop. The rain gives the seed a drink.', ask: 'What is falling down?', tip: 'Sound words are fun: “drip, drop!”' },
      { scene: ['sun', 'sprout'], bg: '#fff3cc', text: 'The sun shines. A tiny green shoot pops up!', ask: 'What do plants need to grow?', tip: 'Wonder together: “Why does it need the sun?”' },
      { scene: ['plant', 'grow'], bg: '#d9f6f3', text: 'It grows taller, and taller, and taller.', ask: 'Can you grow tall like the plant?', tip: 'Stretch up together and say “taller!” — a measuring word.' },
      { scene: ['sunflower', 'bee'], bg: '#fff3cc', text: 'Now it’s a big sunflower. A bee comes to say hello. Buzz!', ask: 'Who came to visit?', tip: 'Recall: “What was it at the start?”' },
    ],
    quiz: [
      { ask: 'What did the seed grow into?', choices: ['sunflower', 'tree', 'apple'], answer: 'sunflower' },
      { ask: 'What gave the seed a drink?', choices: ['rain', 'juice', 'milk'], answer: 'rain' },
      { ask: 'Who came to visit the flower?', choices: ['bee', 'dog', 'fish'], answer: 'bee' },
    ],
  },
]
