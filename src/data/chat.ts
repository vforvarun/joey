// Chat time: friendly questions and little tasks like the ones teachers often use when they first meet a
// child. Joey asks; the child answers out loud to their grown-up. Nothing is recorded or marked.

export interface ChatCard {
  id: string
  pic: string // picture key
  ask: string
  kind: 'talk' | 'do'
  /** For the grown-up: what this shows, and how to help. */
  tip: string
}

export const CHAT: ChatCard[] = [
  { id: 'name', pic: 'act:waving', kind: 'talk', ask: 'Hello! What is your name?', tip: 'Practise first and last name. A big smile and “Hello” is a great start.' },
  { id: 'age', pic: 'birthday party', kind: 'talk', ask: 'How old are you? Can you show me on your fingers?', tip: 'Saying and showing age links the number to fingers.' },
  { id: 'birthday', pic: 'present', kind: 'talk', ask: 'When is your birthday?', tip: 'Month is enough. It’s fine if they don’t know yet — practise it together.' },
  { id: 'family', pic: 'family', kind: 'talk', ask: 'Who lives in your house with you?', tip: 'Encourage names and a sentence: “I live with Mum, Dad and my sister.”' },
  { id: 'play', pic: 'blocks', kind: 'talk', ask: 'What do you like to play?', tip: 'Ask “What else?” to help them say more than one word.' },
  { id: 'food', pic: 'lunchbox', kind: 'talk', ask: 'What is your favourite food?', tip: 'Add “because”: “I like mangoes because they are sweet.”' },
  { id: 'animal', pic: 'kangaroo', kind: 'talk', ask: 'What is your favourite animal? What sound does it make?', tip: 'A chance to describe: big, fluffy, fast…' },
  { id: 'friend', pic: 'friend', kind: 'talk', ask: 'Who is your friend? What do you play together?', tip: 'Talking about friends helps teachers know how your child plays with others.' },
  { id: 'colour', pic: 'colours', kind: 'talk', ask: 'What is your favourite colour? Can you find something that colour?', tip: 'Naming colours and pointing to one in the room.' },
  { id: 'school', pic: 'school', kind: 'talk', ask: 'What are you excited about at big school?', tip: 'Keep school talk positive and exciting.' },
  { id: 'help', pic: 'teacher', kind: 'talk', ask: 'If you need help at school, who can you ask?', tip: 'Practise “Excuse me, can you help me please?”' },
  { id: 'home', pic: 'house', kind: 'talk', ask: 'What did you do this morning?', tip: 'Recounting uses time words: first, then, after.' },
  { id: 'count', pic: 'num:10', kind: 'do', ask: 'Can you count to ten for me? Ready, go!', tip: 'Then try counting backwards from five, like a rocket.' },
  { id: 'nose', pic: 'nose', kind: 'do', ask: 'Touch your nose, then clap two times.', tip: 'Two-step instructions are a big part of the first weeks of school.' },
  { id: 'hop', pic: 'kangaroo', kind: 'do', ask: 'Can you hop like a kangaroo? Hop three times!', tip: 'Movement plus counting — kids love it.' },
  { id: 'draw', pic: 'pencil', kind: 'do', ask: 'Can you draw a picture of you? Then tell me about it.', tip: 'Teachers often ask children to draw a person. Look for a head, body, arms and legs.' },
  { id: 'write', pic: 'act:writing', kind: 'do', ask: 'Can you write your name?', tip: 'Any letters from their name are great. Capital first, then little letters.' },
  { id: 'letters', pic: 'book', kind: 'do', ask: 'Can you find a letter from your name in a book?', tip: 'Recognising letters in their own name usually comes first.' },
  { id: 'rhyme', pic: 'cat', kind: 'talk', ask: 'Cat, hat… can you think of another word that rhymes?', tip: 'Made-up words count! “Cat, hat, zat” shows they hear the rhyme.' },
  { id: 'story', pic: 'book', kind: 'talk', ask: 'What is your favourite story? What happens in it?', tip: 'Retelling a story shows listening and language.' },
]
