export const rand = (n: number) => Math.floor(Math.random() * n)
export const between = (lo: number, hi: number) => lo + rand(hi - lo + 1)
export const pick = <T,>(xs: readonly T[]): T => xs[rand(xs.length)]
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const sample = <T,>(arr: readonly T[], n: number): T[] => shuffle(arr).slice(0, n)
/** Up to n distinct numbers in [lo, hi] other than `not`, preferring ones close to it. */
export function nearby(not: number, lo: number, hi: number, n: number): number[] {
  const all = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((x) => x !== not)
  const close = shuffle(all.filter((x) => Math.abs(x - not) <= 2))
  const far = shuffle(all.filter((x) => Math.abs(x - not) > 2))
  return [...close, ...far].slice(0, n)
}
