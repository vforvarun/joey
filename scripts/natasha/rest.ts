import { allPhrases } from '/Users/vkarthik/Projects/Joey/src/data/phrases'
import m from '/Users/vkarthik/Projects/Joey/src/data/voice.json'
import * as fs from 'fs'
const norm = (s: string) => (/[.!?]["”’)]*$/.test(s) ? s : s + '.')
const have = new Set(Object.keys((m as any).files).map(norm))
const seen = new Set<string>()
const rest: string[] = []
for (const s of allPhrases()) { const n = norm(s); if (have.has(n) || seen.has(n)) continue; seen.add(n); rest.push(s) }
fs.writeFileSync(process.argv[2], JSON.stringify(rest, null, 1))
console.log(rest.length, rest.map(norm).join('\n').length)
