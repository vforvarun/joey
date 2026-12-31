// What to look up in the ARASAAC pictogram library for every picture key the app uses.
import { allPictureKeys } from '../src/data/pictureKeys'
import { QUERY, HINT, wordOf } from '../src/data/words'
import { TILE_QUERY } from './picto-overrides'

export interface Term { q: string; hint: string[] }

export function terms(): Record<string, Term> {
  const out: Record<string, Term> = {}
  for (const k of allPictureKeys()) out[k] = { q: TILE_QUERY[k] ?? QUERY[k] ?? wordOf(k), hint: HINT[k] ?? [] }
  return out
}
