// Victorian Curriculum F–10 Version 2.0, Foundation level: English and Mathematics content descriptions.
// Codes are VCAA's; the summaries are our own plain-English wording (see the official text at
// https://f10.vcaa.vic.edu.au). Each entry has an everyday idea for grown-ups.

export interface Descriptor {
  code: string
  subject: 'English' | 'Mathematics'
  strand: string
  summary: string
  home: string
}

export const CURRICULUM: Descriptor[] = [
  // ---------- English: Language ----------
  { code: 'VC2EFLA01', subject: 'English', strand: 'Language', summary: 'Notice how we talk differently with family, friends and teachers.', home: 'Play “school”: take turns being the teacher and the child.' },
  { code: 'VC2EFLA02', subject: 'English', strand: 'Language', summary: 'Say what they like and don’t like, and why.', home: 'Ask “Which do you like better… and why?” at meals and in the park.' },
  { code: 'VC2EFLA03', subject: 'English', strand: 'Language', summary: 'Know that texts come in many forms: signs, books, screens.', home: 'Spot signs on walks: STOP, the shop name, the park sign.' },
  { code: 'VC2EFLA04', subject: 'English', strand: 'Language', summary: 'Concepts about print: front of a book, where to start, left to right.', home: 'Let your child hold the book, find the front and turn the pages; point to words as you read.' },
  { code: 'VC2EFLA05', subject: 'English', strand: 'Language', summary: 'Understand that sentences carry ideas.', home: 'Turn their one-word answers into short sentences: “Dog!” → “The dog is running!”' },
  { code: 'VC2EFLA06', subject: 'English', strand: 'Language', summary: 'Sentences are groups of words that work together.', home: 'Clap the words in a short sentence: “I – like – cake.”' },
  { code: 'VC2EFLA07', subject: 'English', strand: 'Language', summary: 'Pictures, words and sounds all help tell a story.', home: 'Ask “What does the picture tell us?” before reading the words.' },
  { code: 'VC2EFLA08', subject: 'English', strand: 'Language', summary: 'Grow vocabulary about everyday life and interests.', home: 'Name things in detail: not just “bird” but “magpie”, “cockatoo”.' },
  { code: 'VC2EFLA09', subject: 'English', strand: 'Language', summary: 'Punctuation is different from letters; names and sentences start with a capital.', home: 'Point out the capital at the start of their name and the full stop at the end of a sentence.' },
  // ---------- English: Literature ----------
  { code: 'VC2EFLE01', subject: 'English', strand: 'Literature', summary: 'Enjoy stories by Aboriginal and Torres Strait Islander and other Australian and world authors.', home: 'Borrow picture books from the library, including First Nations authors.' },
  { code: 'VC2EFLE02', subject: 'English', strand: 'Literature', summary: 'Share feelings and thoughts about stories and characters.', home: 'Ask “How do you think she feels? What would you do?”' },
  { code: 'VC2EFLE03', subject: 'English', strand: 'Literature', summary: 'Know story features: characters, events, beginning and end.', home: 'After a story: “Who was in it? What happened at the start? At the end?”' },
  { code: 'VC2EFLE04', subject: 'English', strand: 'Literature', summary: 'Enjoy the rhythm and sounds of poems, chants, rhymes and songs.', home: 'Sing nursery rhymes and leave out the rhyming word for your child to fill in.' },
  { code: 'VC2EFLE05', subject: 'English', strand: 'Literature', summary: 'Retell familiar stories through play, drawing and acting.', home: 'Act out a favourite story with toys, or draw the best part.' },
  // ---------- English: Literacy ----------
  { code: 'VC2EFLY01', subject: 'English', strand: 'Literacy', summary: 'Take part in conversations; use a suitable voice and listen to others.', home: 'Practise taking turns to talk at dinner — and an “inside voice”.' },
  { code: 'VC2EFLY02', subject: 'English', strand: 'Literacy', summary: 'Speak to a small audience (like show and tell).', home: 'Let your child “show and tell” a toy to the family.' },
  { code: 'VC2EFLY03', subject: 'English', strand: 'Literacy', summary: 'Phonological awareness: syllables, rhymes, alliteration and sounds in spoken words.', home: 'Play I spy with sounds: “I spy something that starts with mmm.”' },
  { code: 'VC2EFLY04', subject: 'English', strand: 'Literacy', summary: 'Phonemic awareness: blend, break up and change the sounds in short words.', home: 'Robot talk: “Can you find your sss… ock?”' },
  { code: 'VC2EFLY05', subject: 'English', strand: 'Literacy', summary: 'Use letters and sounds to read and spell CVC words (cat, sun).', home: 'Make words with fridge magnets: change cat to hat to bat.' },
  { code: 'VC2EFLY06', subject: 'English', strand: 'Literacy', summary: 'Name all upper- and lower-case letters and know their common sounds.', home: 'Find the letters of their name on signs and packets.' },
  { code: 'VC2EFLY07', subject: 'English', strand: 'Literacy', summary: 'Read and write some high-frequency words.', home: 'Write two or three “magic words” on cards and hunt for them in books.' },
  { code: 'VC2EFLY08', subject: 'English', strand: 'Literacy', summary: 'Words can have more than one meaningful part (dog + s = dogs).', home: 'Play “one dog, two…? dogs!” with toys.' },
  { code: 'VC2EFLY09', subject: 'English', strand: 'Literacy', summary: 'Read decodable and real books, using sounds and meaning.', home: 'Read the school “take-home” readers together; praise good tries.' },
  { code: 'VC2EFLY10', subject: 'English', strand: 'Literacy', summary: 'Recognise familiar kinds of texts, like stories and information books.', home: 'Read a story and a book of facts about the same animal.' },
  { code: 'VC2EFLY11', subject: 'English', strand: 'Literacy', summary: 'Notice some differences between stories and information texts.', home: 'Ask “Is this a pretend story or a true book?”' },
  { code: 'VC2EFLY12', subject: 'English', strand: 'Literacy', summary: 'Comprehension: picture it, predict, connect, retell and ask questions.', home: 'Stop mid-story: “What do you think will happen next?”' },
  { code: 'VC2EFLY13', subject: 'English', strand: 'Literacy', summary: 'Create short texts using familiar words and beginning writing.', home: 'Write a shopping list or birthday card together — any marks and letters count.' },
  { code: 'VC2EFLY14', subject: 'English', strand: 'Literacy', summary: 'Help edit their writing for meaning, spelling, capitals and full stops.', home: 'Read their writing back together and add a full stop.' },
  { code: 'VC2EFLY15', subject: 'English', strand: 'Literacy', summary: 'Form most lower- and upper-case letters using the taught formations.', home: 'Trace letters in sand, shaving foam or with a finger on their back.' },
  // ---------- Mathematics ----------
  { code: 'VC2MFN01', subject: 'Mathematics', strand: 'Number', summary: 'Name, show and order numbers from zero to at least 20.', home: 'Count steps, read numbers on letterboxes and buses.' },
  { code: 'VC2MFN02', subject: 'Mathematics', strand: 'Number', summary: 'Subitise: see how many (up to 5) at a glance, without counting.', home: 'Play games with a dice and say the number without counting the dots.' },
  { code: 'VC2MFN03', subject: 'Mathematics', strand: 'Number', summary: 'Count and compare collections to at least 20.', home: 'Count the strawberries in two bowls — which has more?' },
  { code: 'VC2MFN04', subject: 'Mathematics', strand: 'Number', summary: 'Break up and combine collections up to 10 (part-part-whole).', home: 'Five fingers: 3 up and 2 down. “Five is three and two.”' },
  { code: 'VC2MFN05', subject: 'Mathematics', strand: 'Number', summary: 'Add to and take away in everyday situations, including money.', home: 'Play shops with real coins: “It costs 3 dollars — count out 3.”' },
  { code: 'VC2MFN06', subject: 'Mathematics', strand: 'Number', summary: 'Share equally and make equal groups.', home: 'Let your child share snacks fairly between family members.' },
  { code: 'VC2MFA01', subject: 'Mathematics', strand: 'Algebra', summary: 'Follow short instructions; copy, continue and create repeating patterns.', home: 'Make bead or block patterns: red, blue, red, blue… what next?' },
  { code: 'VC2MFM01', subject: 'Mathematics', strand: 'Measurement', summary: 'Compare length, capacity, mass and duration directly.', home: 'Who is taller? Which bottle holds more water in the bath?' },
  { code: 'VC2MFM02', subject: 'Mathematics', strand: 'Measurement', summary: 'Order days of the week and times of day (morning, lunchtime, afternoon, night).', home: 'Talk about the day: “This morning we… after lunch we will…”' },
  { code: 'VC2MFSP01', subject: 'Mathematics', strand: 'Space', summary: 'Sort, name and make familiar shapes, and spot them in the world.', home: 'Shape hunt: circles (plates), rectangles (doors), triangles (roofs).' },
  { code: 'VC2MFSP02', subject: 'Mathematics', strand: 'Space', summary: 'Describe position: on, under, next to, behind, in front of.', home: 'Hide a toy and give clues: “It’s under something soft.”' },
  { code: 'VC2MFST01', subject: 'Mathematics', strand: 'Statistics', summary: 'Collect, sort and compare data for yes/no questions.', home: 'Survey the family: “Do you like apples?” and count the yes and no.' },
]

export const byCode = Object.fromEntries(CURRICULUM.map((d) => [d.code, d])) as Record<string, Descriptor>
export const CURRICULUM_URL = 'https://f10.vcaa.vic.edu.au'
