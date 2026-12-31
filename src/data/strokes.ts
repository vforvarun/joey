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

const GAP = 8
export interface Placed {
  strokes: Stroke[]
  width: number
}
/** Lay out a word or number: glyphs side by side, every stroke shifted into place. Unknown characters are skipped. */
export function layoutText(text: string): Placed {
  let x = 0
  const strokes: Stroke[] = []
  for (const ch of text) {
    const gl = GLYPHS[ch]
    if (!gl) continue
    for (const s of gl.strokes) strokes.push({ d: shift(s.d, x), pts: s.pts.map(([a, b]) => [a + x, b] as Pt) })
    x += gl.w + GAP
  }
  return { strokes, width: Math.max(10, x - GAP) }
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
