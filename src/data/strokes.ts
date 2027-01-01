// Handwriting strokes for tracing: every little letter, capital and digit as an ordered list of strokes,
// each drawn in the direction a child should move (simple Australian school print).
//
// Coordinates: y = 10 is the top line (tall letters, capitals, digits), 40 the middle line (small letters),
// 80 the baseline and 102 the bottom of tails (g, j, p, q, y). Angles are in degrees with y pointing down:
// 0 = right (3 o'clock), 90 = bottom, 180 = left, -90 = top. Increasing angle = clockwise on screen.

export type Pt = [number, number]
export interface Stroke {
  d: string // SVG path
  pts: Pt[] // evenly spaced points along the stroke, in drawing order
}
export interface Glyph {
  w: number
  strokes: Stroke[]
}

export const LINES = { top: 10, mid: 40, base: 80, tail: 102 }
const STEP = 2.5 // spacing of sample points

/** A tiny path builder that keeps both the SVG path and evenly spaced sample points. */
class Pen {
  d = ''
  pts: Pt[] = []
  private at: Pt = [0, 0]
  constructor(x: number, y: number) {
    this.d = `M${f(x)} ${f(y)}`
    this.at = [x, y]
    this.pts.push([x, y])
  }
  /** Straight line to (x, y). */
  L(x: number, y: number) {
    const [x0, y0] = this.at
    const len = Math.hypot(x - x0, y - y0)
    const n = Math.max(1, Math.round(len / STEP))
    for (let i = 1; i <= n; i++) this.pts.push([x0 + ((x - x0) * i) / n, y0 + ((y - y0) * i) / n])
    this.d += ` L${f(x)} ${f(y)}`
    this.at = [x, y]
    return this
  }
  /** Arc of an ellipse centred on (cx, cy) from angle `from` to angle `to` (joined by a line if the pen isn't there). */
  A(cx: number, cy: number, rx: number, ry: number, from: number, to: number) {
    const p = (a: number): Pt => [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)]
    const start = p(from)
    if (Math.hypot(start[0] - this.at[0], start[1] - this.at[1]) > 0.5) this.L(...start)
    const span = to - from
    const n = Math.max(2, Math.round((Math.abs(span) * Math.PI * ((rx + ry) / 2)) / 180 / STEP))
    for (let i = 1; i <= n; i++) this.pts.push(p(from + (span * i) / n))
    // SVG arcs can't do a full turn in one go: split into pieces of at most 180°
    const pieces = Math.ceil(Math.abs(span) / 180)
    for (let i = 1; i <= pieces; i++) {
      const [x, y] = p(from + (span * i) / pieces)
      this.d += ` A${f(rx)} ${f(ry)} 0 0 ${span > 0 ? 1 : 0} ${f(x)} ${f(y)}`
    }
    this.at = p(to)
    return this
  }
  get s(): Stroke {
    return { d: this.d, pts: this.pts }
  }
}
const f = (n: number) => String(Math.round(n * 100) / 100)
const M = (x: number, y: number) => new Pen(x, y)
const line = (x1: number, y1: number, x2: number, y2: number) => M(x1, y1).L(x2, y2).s
const dot = (x: number, y: number) => M(x, y - 2).L(x, y + 2).s
/** Start a pen at a point on an ellipse. */
const on = (cx: number, cy: number, rx: number, ry: number, a: number) => M(cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180))
const g = (w: number, ...strokes: Stroke[]): Glyph => ({ w, strokes })

// small letters: round bowls are centred on (20, 60), 17 wide and 20 tall
const LOWER: Record<string, Glyph> = {
  a: g(42, on(20, 60, 17, 20, -35).A(20, 60, 17, 20, -35, -360).L(37, 40).L(37, 80).s),
  b: g(42, M(4, 10).L(4, 80).L(4, 60).A(21, 60, 17, 20, 180, 540).s),
  c: g(40, on(20, 60, 17, 20, -40).A(20, 60, 17, 20, -40, -320).s),
  d: g(42, on(20, 60, 17, 20, -35).A(20, 60, 17, 20, -35, -360).L(37, 10).L(37, 80).s),
  e: g(41, M(3, 60).L(37, 60).A(20, 60, 17, 20, 0, -320).s),
  f: g(34, on(24, 22, 10, 12, -30).A(24, 22, 10, 12, -30, -180).L(14, 80).s, line(4, 40, 28, 40)),
  g: g(42, on(20, 60, 17, 20, -35).A(20, 60, 17, 20, -35, -360).L(37, 40).L(37, 92).A(22, 92, 15, 10, 0, 165).s),
  h: g(40, M(4, 10).L(4, 80).L(4, 58).A(20, 58, 16, 16, 180, 360).L(36, 80).s),
  i: g(12, line(6, 40, 6, 80), dot(6, 24)),
  j: g(32, M(26, 40).L(26, 92).A(13, 92, 13, 10, 0, 165).s, dot(26, 24)),
  k: g(36, line(4, 10, 4, 80), M(32, 40).L(5, 62).L(32, 80).s),
  l: g(12, line(6, 10, 6, 80)),
  m: g(56, M(4, 40).L(4, 80).L(4, 56).A(16, 56, 12, 14, 180, 360).L(28, 80).L(28, 56).A(40, 56, 12, 14, 180, 360).L(52, 80).s),
  n: g(40, M(4, 40).L(4, 80).L(4, 58).A(20, 58, 16, 16, 180, 360).L(36, 80).s),
  o: g(40, on(20, 60, 17, 20, -90).A(20, 60, 17, 20, -90, -450).s),
  p: g(42, M(4, 40).L(4, 102).L(4, 60).A(21, 60, 17, 20, 180, 540).s),
  q: g(42, on(20, 60, 17, 20, -35).A(20, 60, 17, 20, -35, -360).L(37, 40).L(37, 102).s),
  r: g(34, M(4, 40).L(4, 80).L(4, 58).A(20, 58, 16, 16, 180, 315).s),
  s: g(36, on(18, 50, 13, 10, -20).A(18, 50, 13, 10, -20, -270).A(18, 70, 14, 10, -90, 160).s),
  t: g(30, M(14, 18).L(14, 72).A(22, 72, 8, 8, 180, 30).s, line(4, 40, 26, 40)),
  u: g(40, M(4, 40).L(4, 62).A(20, 62, 16, 18, 180, 0).L(36, 40).L(36, 80).s),
  v: g(36, M(2, 40).L(18, 80).L(34, 40).s),
  w: g(48, M(2, 40).L(13, 80).L(24, 50).L(35, 80).L(46, 40).s),
  x: g(36, line(4, 40, 32, 80), line(32, 40, 4, 80)),
  y: g(38, line(4, 40, 20, 74), line(36, 40, 10, 102)),
  z: g(38, M(4, 40).L(32, 40).L(4, 80).L(34, 80).s),
}

const UPPER: Record<string, Glyph> = {
  A: g(44, line(22, 10, 2, 80), line(22, 10, 42, 80), line(9, 56, 35, 56)),
  B: g(40, line(4, 10, 4, 80), M(4, 10).L(20, 10).A(20, 27, 13, 17, -90, 90).L(22, 44).A(22, 62, 15, 18, -90, 90).L(4, 80).s),
  C: g(48, on(26, 45, 22, 35, -40).A(26, 45, 22, 35, -40, -320).s),
  D: g(44, line(4, 10, 4, 80), M(4, 10).L(14, 10).A(14, 45, 25, 35, -90, 90).L(4, 80).s),
  E: g(36, line(4, 10, 4, 80), line(4, 10, 32, 10), line(4, 45, 28, 45), line(4, 80, 32, 80)),
  F: g(34, line(4, 10, 4, 80), line(4, 10, 32, 10), line(4, 45, 28, 45)),
  G: g(50, on(26, 45, 22, 35, -40).A(26, 45, 22, 35, -40, -360).L(30, 45).s),
  H: g(40, line(4, 10, 4, 80), line(36, 10, 36, 80), line(4, 45, 36, 45)),
  I: g(12, line(6, 10, 6, 80)),
  J: g(36, M(30, 10).L(30, 62).A(17, 62, 13, 18, 0, 180).s),
  K: g(40, line(4, 10, 4, 80), M(34, 10).L(5, 48).L(36, 80).s),
  L: g(36, M(4, 10).L(4, 80).L(32, 80).s),
  M: g(50, M(4, 80).L(4, 10).L(25, 60).L(46, 10).L(46, 80).s),
  N: g(40, M(4, 80).L(4, 10).L(36, 80).L(36, 10).s),
  O: g(50, on(25, 45, 22, 35, -90).A(25, 45, 22, 35, -90, -450).s),
  P: g(38, line(4, 10, 4, 80), M(4, 10).L(18, 10).A(18, 28, 15, 18, -90, 90).L(4, 46).s),
  Q: g(52, on(25, 45, 22, 35, -90).A(25, 45, 22, 35, -90, -450).s, line(31, 64, 47, 84)),
  R: g(40, line(4, 10, 4, 80), M(4, 10).L(18, 10).A(18, 28, 15, 18, -90, 90).L(4, 46).s, line(16, 46, 36, 80)),
  S: g(42, on(20, 27, 16, 17, -25).A(20, 27, 16, 17, -25, -270).A(20, 62, 17, 18, -90, 155).s),
  T: g(44, line(22, 10, 22, 80), line(4, 10, 40, 10)),
  U: g(42, M(4, 10).L(4, 56).A(21, 56, 17, 24, 180, 0).L(38, 10).s),
  V: g(42, M(2, 10).L(21, 80).L(40, 10).s),
  W: g(54, M(2, 10).L(14, 80).L(26, 30).L(38, 80).L(50, 10).s),
  X: g(40, line(4, 10, 36, 80), line(36, 10, 4, 80)),
  Y: g(40, line(4, 10, 20, 44), M(36, 10).L(20, 44).L(20, 80).s),
  Z: g(42, M(4, 10).L(36, 10).L(4, 80).L(38, 80).s),
}

const DIGITS: Record<string, Glyph> = {
  '0': g(40, on(20, 45, 17, 35, -90).A(20, 45, 17, 35, -90, -450).s),
  '1': g(30, M(9, 22).L(20, 10).L(20, 80).s),
  '2': g(40, on(19, 27, 15, 17, -160).A(19, 27, 15, 17, -160, 30).L(4, 80).L(36, 80).s),
  '3': g(38, on(18, 27, 14, 17, -150).A(18, 27, 14, 17, -150, 90).A(18, 62, 16, 18, -90, 150).s),
  '4': g(42, M(26, 10).L(2, 58).L(38, 58).s, line(28, 30, 28, 80)),
  '5': g(38, M(8, 10).L(8, 40).A(19, 59, 16, 21, -130, 140).s, line(8, 10, 34, 10)),
  '6': g(40, M(32, 12).A(24, 48, 18, 36, -65, -180).L(6, 62).A(21, 62, 15, 18, 180, -180).s),
  '7': g(40, M(4, 10).L(36, 10).L(14, 80).s),
  '8': g(40, on(20, 27, 13, 17, -30).A(20, 27, 13, 17, -30, -270).A(20, 62, 16, 18, -90, 270).A(20, 27, 13, 17, 90, -30).s),
  '9': g(38, on(18, 28, 15, 18, 0).A(18, 28, 15, 18, 0, -360).L(33, 80).s),
}

export const GLYPHS: Record<string, Glyph> = { ...LOWER, ...UPPER, ...DIGITS }

// ——— Victorian Modern Cursive ———
// Drawn upright on its own lines (top 10, middle 45, base 80, tails 115: equal thirds), then sloped to the right.
// Little letters finish with an exit flick (most up and to the right; b, o, r, v, w at the middle line; g, j, y, z
// tails curl to the left); m, n, r, x and z have a rounded entry. Shapes follow the Playwrite AU VIC font
// (TypeTogether, OFL), which is modelled on the Victorian school model.
export type Hand = 'print' | 'vmc'
export const HAND_LINES: Record<Hand, typeof LINES> = { print: LINES, vmc: { top: 10, mid: 45, base: 80, tail: 115 } }
const SLANT = 0.15 // ≈ 8.5°: gentler than the font (≈ 17°) so it is easier to trace

/** Exit flick at the bottom of a down stroke at x. */
const exit = (p: Pen, x: number) => p.L(x, 73).A(x + 5, 73, 5, 7, 180, 25).L(x + 11, 70)
/** Rounded entry into a down stroke at x (m, n, r, x). */
const entry = (x: number) => on(x, 50, 5, 5, 180).A(x, 50, 5, 5, 180, 270)
const BOWL = [16, 62.5, 14, 17.5] as const // a c d g o q

const VLOWER: Record<string, Stroke[]> = {
  a: [exit(on(...BOWL, -70).A(...BOWL, -70, -360).L(30, 45), 30).s],
  b: [M(4, 10).L(4, 64).A(16, 63, 12, 17, 180, -50).L(31, 46).s],
  c: [on(...BOWL, -45).A(...BOWL, -45, -318).L(34, 69).s],
  d: [exit(on(...BOWL, -60).A(...BOWL, -60, -360).L(30, 10), 30).s],
  e: [M(2, 62.5).L(30, 62.5).A(...BOWL, 0, -318).L(34, 69).s],
  f: [on(16, 21, 8, 11, -35).A(16, 21, 8, 11, -35, -180).L(8, 113).s, line(0, 45, 20, 45)],
  g: [on(...BOWL, -70).A(...BOWL, -70, -360).L(30, 45).L(30, 104).A(19, 104, 11, 11, 0, 160).s],
  h: [exit(M(4, 10).L(4, 80).L(4, 60).A(16.5, 60, 12.5, 15, 180, 360), 29).s],
  i: [exit(M(5, 45), 5).s, dot(5, 30)],
  j: [M(10, 45).L(10, 104).A(1, 104, 9, 10, 0, 160).s, dot(10, 30)],
  k: [M(4, 10).L(4, 80).L(4, 63).A(14, 57, 10, 10, 150, 480).L(23, 77).L(31, 70).s],
  l: [exit(M(5, 10), 5).s],
  m: [exit(entry(5).L(5, 80).L(5, 60).A(17, 60, 12, 15, 180, 360).L(29, 80).L(29, 60).A(41.5, 60, 12.5, 15, 180, 360), 54).s],
  n: [exit(entry(5).L(5, 80).L(5, 60).A(17, 60, 12, 15, 180, 360), 29).s],
  o: [on(...BOWL, -70).A(...BOWL, -70, -430).L(36, 46).s],
  p: [exit(M(5, 45).L(5, 115).L(5, 60).A(17, 60, 12, 15, 180, 360), 29).s],
  q: [on(...BOWL, -70).A(...BOWL, -70, -360).L(30, 45).L(30, 114).L(38, 102).s],
  r: [entry(5).L(5, 80).L(5, 62).A(17, 62, 12, 14, 180, 290).L(30, 50).s],
  s: [on(13, 53, 10, 8, -25).A(13, 53, 10, 8, -25, -270).A(13, 71, 11, 9, -90, 160).s],
  t: [exit(M(5, 25), 5).s, line(-1, 46, 17, 46)],
  u: [exit(M(5, 45).L(5, 63).A(15.5, 63, 10.5, 17, 180, 0).L(26, 45), 26).s],
  v: [M(3, 45).L(3, 63).A(15, 63, 12, 17, 180, -50).L(31, 46).s],
  w: [M(3, 45).L(3, 63).A(14, 63, 11, 17, 180, 0).L(25, 48).L(25, 63).A(36, 63, 11, 17, 180, -50).L(52, 46).s],
  x: [on(9, 63, 9, 16, -150).A(9, 63, 9, 16, -150, 150).s, on(27, 63, 9, 16, -30).A(27, 63, 9, 16, -30, -330).s],
  y: [M(5, 45).L(5, 63).A(15.5, 63, 10.5, 17, 180, 0).L(26, 45).L(26, 104).A(16, 104, 10, 11, 0, 160).s],
  z: [entry(4).L(22, 46).L(9, 64).L(12, 64).A(12, 88.5, 15, 24.5, -90, 140).s],
}

const VUPPER: Record<string, Stroke[]> = {
  A: [line(25, 10, 2, 80), line(25, 10, 49, 80), line(12, 57, 40, 57)],
  B: [line(4, 10, 4, 80), M(4, 10).L(20, 10).A(20, 26.5, 19, 16.5, -90, 90).L(22, 43).A(22, 61.5, 21, 18.5, -90, 90).L(4, 80).s],
  C: [on(29, 45, 27, 35, -42).A(29, 45, 27, 35, -42, -329).s],
  D: [line(4, 10, 4, 80), M(4, 10).L(18, 10).A(18, 45, 35, 35, -90, 90).L(4, 80).s],
  E: [line(4, 10, 4, 80), line(4, 10, 41, 10), line(4, 44, 35, 44), line(4, 80, 39, 80)],
  F: [line(4, 10, 4, 80), line(4, 10, 39, 10), line(4, 45, 34, 45)],
  G: [on(28, 45, 26, 35, -40).A(28, 45, 26, 35, -40, -330).L(53, 45).L(53, 80).s],
  H: [line(4, 10, 4, 80), line(48, 10, 48, 80), line(4, 44, 48, 44)],
  I: [line(4, 10, 4, 80)],
  J: [M(38, 10).L(38, 62).A(21, 62, 17, 18, 0, 160).s],
  K: [line(4, 10, 4, 80), M(39, 10).L(6, 43).L(42, 80).s],
  L: [M(4, 10).L(4, 80).L(36, 80).s],
  M: [M(2, 80).L(13, 10).L(37, 80).L(58, 10).L(72, 80).s],
  N: [M(4, 80).L(4, 10).L(49, 80).L(49, 10).s],
  O: [on(31, 45, 29, 35, -90).A(31, 45, 29, 35, -90, -450).s],
  P: [line(4, 10, 4, 80), M(4, 10).L(22, 10).A(22, 29, 22, 19, -90, 90).L(4, 48).s],
  Q: [on(31, 45, 29, 35, -90).A(31, 45, 29, 35, -90, -450).s, line(33, 66, 51, 94)],
  R: [line(4, 10, 4, 80), M(4, 10).L(21, 10).A(21, 28, 21, 18, -90, 90).L(4, 46).s, line(8, 46, 42, 79)],
  S: [on(22, 28, 19, 18, -30).A(22, 28, 19, 18, -30, -270).A(23, 63, 21, 17, -90, 155).s],
  T: [line(26, 10, 26, 80), line(2, 10, 53, 10)],
  U: [M(4, 10).L(4, 55).A(27, 55, 23, 25, 180, 0).L(50, 10).L(50, 80).s],
  V: [M(2, 10).L(26, 80).L(53, 10).s],
  W: [M(2, 10).L(25, 80).L(45, 10).L(67, 80).L(88, 10).s],
  X: [line(4, 10, 46, 80), line(45, 10, 2, 80)],
  Y: [line(2, 10, 25, 49), M(48, 10).L(25, 49).L(24, 80).s],
  Z: [M(5, 10).L(45, 10).L(2, 80).L(45, 80).s],
}

const VDIGITS: Record<string, Stroke[]> = {
  '0': [on(29, 45, 27, 35, -90).A(29, 45, 27, 35, -90, -450).s],
  '1': [M(3, 21).L(19, 10).L(18, 80).s],
  '2': [on(24, 30, 18, 20, -150).A(24, 30, 18, 20, -150, 20).L(2, 80).L(44, 80).s],
  '3': [on(24, 27, 20, 16.5, -150).A(24, 27, 20, 16.5, -150, 100).A(24, 62, 23, 18.5, -100, 160).s],
  '4': [M(31, 10).L(2, 59).L(50, 59).s, line(38, 31, 38, 80)],
  '5': [M(5, 10).L(5, 45).A(24, 61, 21, 19, -125, 155).s, line(5, 10, 42, 10)],
  '6': [on(34, 59.5, 30.5, 47.5, -86).A(34, 59.5, 30.5, 47.5, -86, -180).A(26, 59.5, 22.5, 20.5, 180, -180).s],
  '7': [M(2, 10).L(41, 10).L(10, 80).s],
  '8': [on(25, 25, 17, 15, -30).A(25, 25, 17, 15, -30, -270).A(25, 60, 23, 20, -90, 270).A(25, 25, 17, 15, 90, -30).s],
  '9': [on(26, 29, 23, 19, 0).A(26, 29, 23, 19, 0, -360).L(48, 45).A(10, 45, 38, 35, 0, 85).s],
}

/** Slope an upright stroke and rebuild its path from the points (arcs don't survive a skew). */
const slope = (s: Stroke): Stroke => {
  const pts = s.pts.map(([x, y]) => [x + (80 - y) * SLANT, y] as Pt)
  return { pts, d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join(' ') }
}
const vmc = (set: Record<string, Stroke[]>) =>
  Object.fromEntries(
    Object.entries(set).map(([k, st]) => {
      const w = Math.max(...st.flatMap((s) => s.pts.map(([x]) => x))) // advance from the upright shape
      return [k, { w: Math.round(w + 1), strokes: st.map(slope) }]
    }),
  )
export const VMC_GLYPHS: Record<string, Glyph> = { ...vmc(VLOWER), ...vmc(VUPPER), ...vmc(VDIGITS) }
const SETS: Record<Hand, { glyphs: Record<string, Glyph>; gap: number }> = { print: { glyphs: GLYPHS, gap: 8 }, vmc: { glyphs: VMC_GLYPHS, gap: 7 } }

export interface Placed {
  strokes: Stroke[]
  width: number
  left: number // smallest x used (descender tails of sloped letters can reach left of 0)
}
/** Lay out a word or number: glyphs side by side, every stroke shifted into place. Unknown characters are skipped. */
export function layoutText(text: string, hand: Hand = 'print'): Placed {
  const { glyphs, gap } = SETS[hand]
  let x = 0
  const strokes: Stroke[] = []
  for (const ch of text) {
    const gl = glyphs[ch]
    if (!gl) continue
    for (const s of gl.strokes) strokes.push({ d: shift(s.d, x), pts: s.pts.map(([a, b]) => [a + x, b] as Pt) })
    x += gl.w + gap
  }
  const xs = strokes.flatMap((s) => s.pts.map(([a]) => a))
  const left = Math.min(0, ...xs)
  return { strokes, left, width: Math.max(10, x - gap, ...xs) - left }
}
/** Shift an SVG path made by Pen to the right (only M, L and A commands, absolute). */
function shift(d: string, dx: number) {
  if (!dx) return d
  return d.replace(/([MLA])([^MLA]*)/g, (_, c: string, args: string) => {
    const n = args.trim().split(/\s+/).map(Number)
    if (c === 'A') n[5] += dx
    else n[0] += dx
    return `${c}${n.map(f).join(' ')} `
  })
}
