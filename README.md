# Joey! Ready for Foundation 🦘

A free, playful web app for children getting ready for, and going through, their Foundation (first) year of school in Victoria, Australia. It practises early literacy and numeracy from the **Victorian Curriculum F–10 Version 2.0** and includes a grown-ups area to help prepare for the first school meeting.

**Live:** https://vforvarun.github.io/joey/

## For children
Everything is spoken and uses real pictures, so no reading is needed. Wrong answers get a friendly second try. Each game moves up a level after two strong goes in a row.

- **Letters and words:** ABC board, letter sounds (s a t p i n first), capital and little letters, first sounds, rhyme, syllable claps, blending (“robot talk”), reading CVC words, high-frequency “magic words”, finger tracing of letters, numbers and their own name (simple print or Victorian Modern Cursive, with start dots and arrows), and read-along stories with a quiz and a first–next–last game.
- **Numbers:** counting, subitising (quick look), numerals 0–20, counting on, comparing groups, ten frames and part–whole, story sums and $1 coins, fair sharing, patterns, shapes, position words, measurement words, times of day and days of the week, and sorting into a picture graph.
- **All about me:** “Chat time” cards with the kind of friendly questions teachers ask at a first meeting, answered out loud to a grown-up.

## For grown-ups
- A guide to the first school meeting (a chat, not a test), including a note for families who speak another language at home.
- A getting-ready checklist and a four-week plan with a countdown to a date you choose.
- A map of all Foundation English and Mathematics content descriptions, what Joey covers, and an off-screen idea for each.
- Progress per game, level controls, letters traced, and notes.

## Privacy
Joey’s everyday lines are recorded with the Natasha (Australian English) voice from FreeTTS.ai; everything else uses the device’s built-in voice.

No accounts, ads or tracking. Progress is stored in the browser on this device only (export/import available in Settings).

## Development
```bash
npm install
npm run dev        # local dev server
npm run check      # content checks (pictures, question makers, curriculum codes)
npm run build
npm run deploy     # check + build + publish dist/ to the gh-pages branch
npx tsx scripts/pictos.ts   # fetch ARASAAC pictures for any new picture keys (needs cwebp)
```
Built with Vite, React, TypeScript, Tailwind CSS, zustand and motion. Works offline as a PWA.

## Credits
- Curriculum: Victorian Curriculum F–10 Version 2.0 © VCAA (https://f10.vcaa.vic.edu.au). Codes are VCAA’s; summaries are our own wording. Not affiliated with or endorsed by the VCAA or the Victorian Department of Education.
- Pictures: pictographic symbols are the property of the Government of Aragón, created by Sergio Palao for ARASAAC (https://arasaac.org), distributed under CC BY-NC-SA 4.0.
- Fonts: Andika (SIL), Fredoka and Lexend (SIL Open Font License).
