import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Profile {
  name: string
  avatar: string
  voice: 'natural' | 'device'
  rate: number
  sound: boolean
  setup: boolean
  /** An important date the grown-up is preparing for, e.g. a school interview (yyyy-mm-dd). */
  keyDate: string
  keyDateLabel: string
  /** Tracing style: simple print, or Victorian Modern Cursive (sloped, with exit flicks). */
  hand: 'print' | 'vmc'
  /** Device voice chosen in Settings (its voiceURI); empty = Joey picks one. */
  deviceVoice: string
}

export interface DayLog {
  plays: number
  activities: Record<string, number>
}
export type Tally = { right: number; wrong: number }

export const STICKERS = ['🦘', '🐨', '🦄', '🐬', '🦖', '🚀', '🌈', '🦋', '🐙', '🌻', '🎈', '🐼', '🍉', '⭐', '🦁', '🐳', '🍭', '🚂', '🐞', '🎨', '🦒', '🐧', '🌙', '🍓', '🐢', '🏆', '🎸', '🦊', '🐝', '👑', '🦜', '🐠']

/** Most levels an activity can have. */
export const MAX_LEVEL = 4

interface State {
  profile: Profile
  stickers: string[]
  days: Record<string, DayLog>
  games: Record<string, Tally> // per activity
  codes: Record<string, Tally> // per curriculum content description
  levels: Record<string, number> // per activity, starts at 1
  streaks: Record<string, number> // strong finishes in a row, per activity (for levelling up)
  traced: Record<string, number> // letters (or "name") traced
  checks: Record<string, boolean> // school-readiness checklist
  notes: { at: number; text: string }[]
  newSticker?: string
  levelUp?: string
  setProfile: (p: Partial<Profile>) => void
  logPlay: (activity: string) => void
  score: (activity: string, codes: string[], ok: boolean) => void
  finishGame: (activity: string, stars: number, total: number, maxLevel: number) => void
  setLevel: (activity: string, level: number) => void
  trace: (what: string) => void
  toggleCheck: (id: string) => void
  earnSticker: () => string
  clearNewSticker: () => void
  clearLevelUp: () => void
  addNote: (text: string) => void
  removeNote: (at: number) => void
  importAll: (json: string) => boolean
  resetAll: () => void
}

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const initial = {
  profile: { name: '', avatar: '🦘', voice: 'natural' as const, rate: 1, sound: true, setup: false, keyDate: '', keyDateLabel: 'School interview', hand: 'print' as const, deviceVoice: '' },
  stickers: [] as string[],
  days: {} as Record<string, DayLog>,
  games: {} as Record<string, Tally>,
  codes: {} as Record<string, Tally>,
  levels: {} as Record<string, number>,
  streaks: {} as Record<string, number>,
  traced: {} as Record<string, number>,
  checks: {} as Record<string, boolean>,
  notes: [] as { at: number; text: string }[],
}

const tally = (o: Record<string, Tally>, key: string, ok: boolean) => {
  const t = o[key] ?? { right: 0, wrong: 0 }
  return { ...o, [key]: ok ? { ...t, right: t.right + 1 } : { ...t, wrong: t.wrong + 1 } }
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      ...initial,
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      logPlay: (activity) =>
        set((s) => {
          const k = todayKey()
          const d = s.days[k] ?? { plays: 0, activities: {} }
          return { days: { ...s.days, [k]: { plays: d.plays + 1, activities: { ...d.activities, [activity]: (d.activities[activity] ?? 0) + 1 } } } }
        }),
      score: (activity, codes, ok) =>
        set((s) => {
          let c = s.codes
          for (const code of codes) c = tally(c, code, ok)
          return { games: tally(s.games, activity, ok), codes: c }
        }),
      // Two strong games in a row (at least 7 of 8 first-time right) move the activity up a level.
      finishGame: (activity, stars, total, maxLevel) =>
        set((s) => {
          const strong = stars >= total - 1
          const run = strong ? (s.streaks[activity] ?? 0) + 1 : 0
          const level = s.levels[activity] ?? 1
          if (run >= 2 && level < maxLevel) return { streaks: { ...s.streaks, [activity]: 0 }, levels: { ...s.levels, [activity]: level + 1 }, levelUp: activity }
          return { streaks: { ...s.streaks, [activity]: run } }
        }),
      setLevel: (activity, level) => set((s) => ({ levels: { ...s.levels, [activity]: level }, streaks: { ...s.streaks, [activity]: 0 } })),
      trace: (what) => set((s) => ({ traced: { ...s.traced, [what]: (s.traced[what] ?? 0) + 1 } })),
      toggleCheck: (id) => set((s) => ({ checks: { ...s.checks, [id]: !s.checks[id] } })),
      earnSticker: () => {
        const owned = get().stickers
        const fresh = STICKERS.filter((x) => !owned.includes(x))
        const pool = fresh.length ? fresh : STICKERS
        const st = pool[Math.floor(Math.random() * pool.length)]
        set({ stickers: [...owned, st], newSticker: st })
        return st
      },
      clearNewSticker: () => set({ newSticker: undefined }),
      clearLevelUp: () => set({ levelUp: undefined }),
      addNote: (text) => set((s) => ({ notes: [{ at: Date.now(), text }, ...s.notes] })),
      removeNote: (at) => set((s) => ({ notes: s.notes.filter((n) => n.at !== at) })),
      importAll: (json) => {
        try {
          const data = JSON.parse(json)
          const st = data.state ?? data
          if (!st.profile) return false
          set({ ...initial, ...st, profile: { ...initial.profile, ...st.profile } })
          return true
        } catch {
          return false
        }
      },
      resetAll: () => set({ ...initial }),
    }),
    {
      name: 'joey-v1',
      version: 1,
      partialize: (s) => ({ ...s, newSticker: undefined, levelUp: undefined }),
      // saved profiles from older versions lack newer settings: fill them in with defaults
      merge: (saved, cur) => {
        const st = (saved ?? {}) as Partial<State>
        return { ...cur, ...st, profile: { ...cur.profile, ...st.profile } }
      },
    },
  ),
)

export function streak(days: Record<string, DayLog>) {
  let n = 0
  const d = new Date()
  if (!days[todayKey(d)]) d.setDate(d.getDate() - 1)
  while (days[todayKey(d)]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** Whole days from today until a yyyy-mm-dd date (negative once it has passed). */
export function daysUntil(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
  const [y, m, d] = date.split('-').map(Number)
  const t = new Date(y, m - 1, d).getTime()
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return Math.round((t - today) / 86400000)
}
