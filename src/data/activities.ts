// Every children's activity: where it lives, its colour and the Victorian Curriculum content descriptions it practises.
import { QUIZZES } from './quizzes'

export type World = 'letters' | 'numbers' | 'me'
export interface Activity {
  id: string
  title: string
  world: World
  color: string
  codes: string[]
  /** Short description for grown-ups. */
  about: string
  route: string
  levels?: string[]
}

const q = (id: string, title: string, world: World, color: string, codes: string[], about: string): Activity => ({ id, title, world, color, codes, about, route: `/play/${id}`, levels: QUIZZES[id].levels })

export const ACTIVITIES: Activity[] = [
  // letters & words
  { id: 'alphabet', title: 'ABC', world: 'letters', color: '#ff6b6b', codes: ['VC2EFLY06'], about: 'Tap a letter to hear its name and a word that starts with its sound.', route: '/alphabet' },
  q('abc', 'Letter sounds', 'letters', '#f15bb5', ['VC2EFLY06', 'VC2EFLY03'], 'Which letter does the word start with? Letters come in the order schools usually teach them.'),
  q('bigsmall', 'Big and little', 'letters', '#9b5de5', ['VC2EFLY06'], 'Match capital and lower-case letters.'),
  q('first', 'First sounds', 'letters', '#3a86ff', ['VC2EFLY03'], 'Which picture starts with the same sound?'),
  q('rhyme', 'Rhyme time', 'letters', '#2ec4b6', ['VC2EFLY03', 'VC2EFLE04'], 'Hear and choose rhyming words; later, find the odd one out.'),
  q('clap', 'Clap the beats', 'letters', '#ffbe0b', ['VC2EFLY03'], 'Count the syllables (beats) in a word.'),
  q('blend', 'Robot talk', 'letters', '#06d6a0', ['VC2EFLY04'], 'Blend a stretched first sound with the rest of the word: “sss… un” is sun.'),
  q('read', 'Read it', 'letters', '#ef476f', ['VC2EFLY05', 'VC2EFLY09'], 'Read a three-letter word (cat, sun) and find its picture.'),
  q('sight', 'Magic words', 'letters', '#fb8500', ['VC2EFLY07'], 'Find high-frequency words like “the”, “is” and “my”.'),
  { id: 'write', title: 'Trace letters', world: 'letters', color: '#00bbf9', codes: ['VC2EFLY15', 'VC2EFLY13'], about: 'Trace little letters, capital letters and your own name with a finger.', route: '/write' },
  { id: 'stories', title: 'Story time', world: 'letters', color: '#7cb518', codes: ['VC2EFLE02', 'VC2EFLE03', 'VC2EFLY12', 'VC2EFLA07'], about: 'Read-along stories with questions, a quiz and a first–next–last game.', route: '/stories' },
  // numbers
  q('count', 'Count with me', 'numbers', '#ff9f1c', ['VC2MFN03', 'VC2MFN01'], 'Tap each thing to count it, then pick the number.'),
  q('quick', 'Quick look', 'numbers', '#3a86ff', ['VC2MFN02'], 'See how many dots at a glance (subitising).'),
  q('numbers', 'Find the number', 'numbers', '#9b5de5', ['VC2MFN01'], 'Hear a number and find the numeral, from 0 to 20.'),
  { id: 'tracenum', title: 'Trace numbers', world: 'numbers', color: '#00bbf9', codes: ['VC2MFN01'], about: 'Trace the numbers 0 to 20 with a finger.', route: '/write?set=numbers' },
  { id: 'counting', title: 'Count up, count down', world: 'numbers', color: '#e76f51', codes: ['VC2MFN01'], about: 'Say the numbers forwards and backwards: count along with Joey, then say the next number and tap to check.', route: '/counting' },
  q('next', 'What comes next?', 'numbers', '#2ec4b6', ['VC2MFN01'], 'Count on, and find the number before or after.'),
  q('more', 'Which has more?', 'numbers', '#f15bb5', ['VC2MFN03'], 'Compare two groups — without being tricked by bigger pictures.'),
  q('frame', 'Make 5 and 10', 'numbers', '#06d6a0', ['VC2MFN04'], 'Ten frames and hidden bears: parts that make a whole.'),
  q('sums', 'Story sums', 'numbers', '#ff6b6b', ['VC2MFN05'], 'Adding to and taking away in little stories, and with $1 coins.'),
  { id: 'share', title: 'Fair share', world: 'numbers', color: '#ffbe0b', codes: ['VC2MFN06'], about: 'Deal things out one at a time so everyone gets the same.', route: '/share' },
  q('pattern', 'Patterns', 'numbers', '#ef476f', ['VC2MFA01'], 'Continue repeating patterns of colours, shapes and pictures.'),
  q('shapes', 'Shapes', 'numbers', '#00bbf9', ['VC2MFSP01'], 'Name familiar shapes and spot them in everyday things.'),
  q('where', 'Where is it?', 'numbers', '#7cb518', ['VC2MFSP02'], 'Position words: on, under, in, next to, behind, in front of.'),
  q('compare', 'Big and small', 'numbers', '#fb8500', ['VC2MFM01'], 'Longer, taller, heavier, holds more, takes longer.'),
  q('myday', 'My day', 'numbers', '#9b5de5', ['VC2MFM02'], 'Morning, lunchtime, afternoon and night; days of the week.'),
  { id: 'sort', title: 'Sort it', world: 'numbers', color: '#2ec4b6', codes: ['VC2MFST01'], about: 'Sort things into yes and no, then compare the groups.', route: '/sort' },
  // me
  { id: 'chat', title: 'Chat time', world: 'me', color: '#ff8c42', codes: ['VC2EFLY01', 'VC2EFLY02', 'VC2EFLA02'], about: 'Friendly questions and little tasks, like a first chat with a teacher. Answer out loud to a grown-up.', route: '/chat' },
]
export const activity = (id: string) => ACTIVITIES.find((a) => a.id === id)!
export const WORLDS: { id: World; title: string; color: string }[] = [
  { id: 'letters', title: 'Letters and words', color: '#f15bb5' },
  { id: 'numbers', title: 'Numbers', color: '#3a86ff' },
  { id: 'me', title: 'All about me', color: '#ff8c42' },
]
