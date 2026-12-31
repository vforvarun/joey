// Content for grown-ups: getting ready for school, the first meeting with the school, a readiness
// checklist and a weekly plan. Our own wording, with links to Australian sources.

export const SCHOOL_MEETING = {
  intro:
    'Many schools meet each new Foundation child before or at the start of the year, often with a parent there. It is a friendly chat, not a test: there is nothing to pass. Teachers want to know your child — what they enjoy, how they talk and play, and what help they might need — so they can plan a good start.',
  whatHappens: [
    'Saying hello and their name, and chatting about family, favourite things and what they like to play.',
    'Little tasks done as play: counting some blocks, naming colours or shapes, finding letters from their name, drawing a picture of themselves, holding a pencil or using scissors.',
    'Listening to a short story and talking about it, or following a simple instruction (“Put the bear on the chair, then sit down”).',
    'Questions for you: health, allergies, languages spoken at home, how your child separates, and anything you’d like the teacher to know.',
  ],
  helps: [
    'Talk about school in a happy, matter-of-fact way. Read a picture book about starting school together.',
    'Play “Chat time” in Joey a few times so the questions feel familiar — but let your child answer in their own words. Rehearsed answers aren’t the goal.',
    'Practise saying hello to a new grown-up, making eye contact if comfortable, and saying “I don’t know” when they don’t know. That’s a great answer!',
    'Get a good night’s sleep and a normal breakfast. Keep the morning calm.',
    'Bring anything the school asked for, and jot down the questions you want to ask.',
    'If your child is shy on the day, that’s normal and teachers expect it. You can gently encourage, but don’t answer for them straight away — give them time.',
  ],
  avoid: [
    'Drilling or quizzing. Short, playful practice (10–15 minutes) works far better and keeps school exciting.',
    'Telling your child it’s a test, or that they must “do well”.',
    'Worrying about what they can’t do yet. Foundation teachers start from where each child is.',
  ],
  languages:
    'If your family speaks another language at home, keep using it. Speaking a home language doesn’t hold back English, and a strong first language helps learning. Tell the school which languages your child speaks — and it’s perfectly fine if your child answers some questions in their home language, mixes languages, or understands more English than they say.',
}

export const CHECK_GROUPS: { id: string; title: string; emoji: string; items: { id: string; text: string; activity?: string }[] }[] = [
  {
    id: 'me', title: 'Talking and listening', emoji: '🗣️',
    items: [
      { id: 'fullname', text: 'Says their first and last name', activity: 'chat' },
      { id: 'age', text: 'Says how old they are (and shows it on fingers)', activity: 'chat' },
      { id: 'family', text: 'Talks about their family in a short sentence', activity: 'chat' },
      { id: 'twostep', text: 'Follows a two-step instruction', activity: 'chat' },
      { id: 'askhelp', text: 'Asks a grown-up for help', activity: 'chat' },
      { id: 'retell', text: 'Tells you what happened in a short story', activity: 'stories' },
    ],
  },
  {
    id: 'letters', title: 'Letters and sounds', emoji: '🔤',
    items: [
      { id: 'ownname', text: 'Recognises their own written name', activity: 'write' },
      { id: 'nameletters', text: 'Knows some letters in their name', activity: 'alphabet' },
      { id: 'writename', text: 'Has a go at writing their name', activity: 'write' },
      { id: 'rhymes', text: 'Can tell if two words rhyme', activity: 'rhyme' },
      { id: 'claps', text: 'Claps the beats in their name', activity: 'clap' },
      { id: 'books', text: 'Holds a book the right way up and turns the pages', activity: 'stories' },
    ],
  },
  {
    id: 'numbers', title: 'Numbers and shapes', emoji: '🔢',
    items: [
      { id: 'count10', text: 'Counts to 10 out loud, and back down from 5', activity: 'counting' },
      { id: 'count5', text: 'Counts 5 objects, touching each one once', activity: 'count' },
      { id: 'numerals', text: 'Recognises some numbers (like 1–5)', activity: 'numbers' },
      { id: 'more', text: 'Says which group has more', activity: 'more' },
      { id: 'shapes', text: 'Names a circle, square and triangle', activity: 'shapes' },
      { id: 'colours', text: 'Names common colours' },
    ],
  },
  {
    id: 'self', title: 'Looking after myself', emoji: '🎒',
    items: [
      { id: 'toilet', text: 'Goes to the toilet and washes hands on their own' },
      { id: 'lunchbox', text: 'Opens their lunchbox, containers and drink bottle' },
      { id: 'shoes', text: 'Puts on shoes, jumper and school hat' },
      { id: 'bag', text: 'Knows their own bag and things (name labels!)' },
      { id: 'sunsmart', text: 'Knows “no hat, no play” and to ask for sunscreen' },
      { id: 'tissues', text: 'Blows their nose and puts the tissue in the bin' },
    ],
  },
  {
    id: 'hands', title: 'Busy hands and bodies', emoji: '✂️',
    items: [
      { id: 'pencil', text: 'Holds a pencil or crayon with their fingers (not a fist)' },
      { id: 'scissors', text: 'Snips with child-safe scissors' },
      { id: 'drawperson', text: 'Draws a person with a head, body, arms and legs' },
      { id: 'hop', text: 'Hops, jumps and catches a big ball' },
    ],
  },
  {
    id: 'friends', title: 'Feelings and friends', emoji: '💛',
    items: [
      { id: 'turns', text: 'Takes turns and shares in a game' },
      { id: 'feelings', text: 'Names how they feel (happy, sad, worried, cross)' },
      { id: 'goodbye', text: 'Says goodbye to you and joins in (a goodbye routine helps)' },
      { id: 'sitlisten', text: 'Sits and listens to a story for a few minutes' },
    ],
  },
]

/** A four-week lead-up, counted back from the important date (week 1 is furthest away). */
export const WEEK_PLAN: { title: string; emoji: string; focus: string; activities: string[]; offScreen: string }[] = [
  { title: 'All about me', emoji: '🙋', focus: 'Name, age, family and favourite things — the heart of a first school chat.', activities: ['chat', 'write', 'alphabet'], offScreen: 'Make an “All about me” poster together: a drawing, their name, their favourite things.' },
  { title: 'Counting and shapes', emoji: '🔢', focus: 'Counting objects carefully, numbers to 10, shapes and colours.', activities: ['count', 'counting', 'quick', 'shapes', 'more'], offScreen: 'Count everything: stairs, grapes, cars. Go on a shape hunt around the house.' },
  { title: 'Sounds and stories', emoji: '📚', focus: 'Rhymes, beats in words, first sounds, and talking about stories.', activities: ['rhyme', 'clap', 'first', 'stories'], offScreen: 'Read a book every day and ask “What happened?”. Sing rhymes and leave out the last word.' },
  { title: 'Ready, set, school!', emoji: '🎒', focus: 'Independence and routines: lunchbox, toilet, hat, shoes, saying goodbye.', activities: ['chat', 'myday', 'where'], offScreen: 'Practise the school morning: dress, breakfast, pack the bag, walk or drive past the school.' },
]

export const SOURCES: [string, string][] = [
  ['Victorian Curriculum F–10 Version 2.0 (VCAA) — English and Mathematics', 'https://f10.vcaa.vic.edu.au'],
  ['Starting primary school in Victoria (vic.gov.au)', 'https://www.vic.gov.au/starting-primary-school-victoria'],
  ['Getting ready to start school — factsheet (Victorian Department of Education)', 'https://www.education.vic.gov.au/Documents/childhood/professionals/learning/translations/English_Transition_to_School_Factsheet.pdf'],
  ['Starting school (Raising Children Network)', 'https://raisingchildren.net.au/school-age/school-learning/school-choosing-starting-moving/starting-school'],
  ['Is your child ready for big school? (Learning Potential, Australian Government)', 'https://www.learningpotential.gov.au/is-your-child-ready-for-big-school'],
  ['Raising bilingual children: tips (Raising Children Network)', 'https://raisingchildren.net.au/preschoolers/connecting-communicating/bilingualism-multilingualism/raising-bilingual-children-tips'],
  ['Phonics scope and sequence (Victorian Department of Education)', 'https://www.education.vic.gov.au/school/teachers/teachingresources/discipline/english/literacy/readingviewing/Pages/phonics-scoping-sequences.aspx'],
]
