// Finger tracing on handwriting lines. Each stroke has a numbered green start dot and arrows. As the child
// follows a stroke from its start, it fills with colour; off-track marks don't count. "Show me" plays a demo.
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { HAND_LINES, layoutText, type Hand, type Pt } from '../data/strokes'

const TOL = 8.5 // how close (in glyph units) a finger must stay to the line
const START_TOL = 11
const PAD = 10
const near = (a: Pt, b: Pt, r: number) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r

export interface TracerHandle {
  demo: () => void
  reset: () => void
}

export const Tracer = forwardRef<TracerHandle, { text: string; color: string; onDone: () => void; onStroke?: () => void; onOffStart?: () => void; height?: number; hand?: Hand }>(function Tracer({ text, color, onDone, onStroke, onOffStart, height = 380, hand = 'print' }, ref) {
  const { strokes, width, left } = useMemo(() => layoutText(text, hand), [text, hand])
  const LINES = HAND_LINES[hand]
  const tail = useMemo(() => strokes.some((s) => s.pts.some(([, y]) => y > LINES.base + 4)), [strokes, LINES])
  const vb = { x: left - PAD, y: 0, w: width + PAD * 2, h: (tail ? LINES.tail : LINES.base) + 12 }
  const svg = useRef<SVGSVGElement>(null)
  // progress: index of the furthest point reached on each stroke (-1 = not started)
  const [prog, setProg] = useState<number[]>(() => strokes.map(() => -1))
  const progRef = useRef(prog)
  const [ink, setInk] = useState<Pt[][]>([])
  const last = useRef<Pt | null>(null)
  const finished = useRef(false)
  const [demoAt, setDemoAt] = useState<{ i: number; k: number } | null>(null)
  const demoTimer = useRef<number | null>(null)

  const cur = prog.findIndex((k, i) => k < strokes[i].pts.length - 1)

  const reset = useCallback(() => {
    const p = strokes.map(() => -1)
    progRef.current = p
    setProg(p)
    setInk([])
    finished.current = false
  }, [strokes])
  useEffect(reset, [reset])

  const stopDemo = () => {
    if (demoTimer.current) {
      cancelAnimationFrame(demoTimer.current)
      clearTimeout(demoTimer.current)
    }
    demoTimer.current = null
    setDemoAt(null)
  }
  const demo = useCallback(() => {
    stopDemo()
    let i = 0
    let k = 0
    let t0 = performance.now()
    const tick = (t: number) => {
      // ~40 points (100 units) per second, with a short pause between strokes
      const dt = t - t0
      if (dt < 25) return (demoTimer.current = requestAnimationFrame(tick))
      t0 = t
      k++
      if (k >= strokes[i].pts.length) {
        i++
        k = 0
        if (i >= strokes.length) {
          demoTimer.current = window.setTimeout(() => setDemoAt(null), 500) as unknown as number
          return
        }
        t0 = t + 350
      }
      setDemoAt({ i, k })
      demoTimer.current = requestAnimationFrame(tick)
    }
    setDemoAt({ i: 0, k: 0 })
    demoTimer.current = requestAnimationFrame(tick)
  }, [strokes])
  useEffect(() => () => stopDemo(), [])
  useImperativeHandle(ref, () => ({ demo, reset }), [demo, reset])

  const toSvg = (e: React.PointerEvent): Pt => {
    const m = svg.current!.getScreenCTM()!.inverse()
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m)
    return [p.x, p.y]
  }

  /** Move the trace forward for a finger position q. */
  const follow = (q: Pt) => {
    const p = progRef.current
    const i = p.findIndex((k, j) => k < strokes[j].pts.length - 1)
    if (i < 0) return
    const pts = strokes[i].pts
    let k = p[i]
    if (k < 0) {
      if (!near(q, pts[0], START_TOL)) return
      k = 0
    }
    while (k + 1 < pts.length && near(q, pts[k + 1], TOL)) k++
    if (k === p[i]) return
    const np = [...p]
    np[i] = k
    progRef.current = np
    setProg(np)
    if (k >= pts.length - 1) {
      if (np.every((x, j) => x >= strokes[j].pts.length - 1)) {
        if (!finished.current) {
          finished.current = true
          onDone()
        }
      } else onStroke?.()
    }
  }

  const down = (e: React.PointerEvent) => {
    if (finished.current) return
    stopDemo()
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    const q = toSvg(e)
    last.current = q
    setInk((s) => [...s, [q]])
    const i = progRef.current.findIndex((k, j) => k < strokes[j].pts.length - 1)
    if (i >= 0 && progRef.current[i] < 0 && !near(q, strokes[i].pts[0], START_TOL)) onOffStart?.()
    follow(q)
  }
  const move = (e: React.PointerEvent) => {
    if (!last.current || finished.current) return
    const q = toSvg(e)
    // walk from the last point in small steps, so quick fingers still follow the line
    const [x0, y0] = last.current
    const n = Math.max(1, Math.ceil(Math.hypot(q[0] - x0, q[1] - y0) / 1.5))
    for (let s = 1; s <= n; s++) follow([x0 + ((q[0] - x0) * s) / n, y0 + ((q[1] - y0) * s) / n])
    last.current = q
    setInk((s) => {
      const c = [...s]
      c[c.length - 1] = [...c[c.length - 1], q]
      return c
    })
  }
  const up = () => {
    last.current = null
  }

  const poly = (pts: Pt[]) => pts.map((p) => p.join(',')).join(' ')
  return (
    <svg
      ref={svg}
      viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
      className="block w-full touch-none select-none"
      style={{ height, touchAction: 'none' }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      aria-label={`Trace ${text}`}
      data-progress={prog.map((k, i) => `${k + 1}/${strokes[i].pts.length}`).join(" ")}
    >
      {/* handwriting lines */}
      <line x1={vb.x} x2={vb.x + vb.w} y1={LINES.top} y2={LINES.top} stroke="#e9e6f5" strokeWidth={0.8} />
      <line x1={vb.x} x2={vb.x + vb.w} y1={LINES.mid} y2={LINES.mid} stroke="#d6d1ee" strokeWidth={0.8} strokeDasharray="3 3" />
      <line x1={vb.x} x2={vb.x + vb.w} y1={LINES.base} y2={LINES.base} stroke="#b9b4d6" strokeWidth={1.2} />
      {tail && <line x1={vb.x} x2={vb.x + vb.w} y1={LINES.tail} y2={LINES.tail} stroke="#e9e6f5" strokeWidth={0.8} />}

      {/* the letter to trace */}
      {strokes.map((s, i) => (
        <path key={'g' + i} d={s.d} fill="none" stroke="#ebe8f7" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* traced so far */}
      {strokes.map((s, i) => (prog[i] > 0 ? <polyline key={'p' + i} points={poly(s.pts.slice(0, prog[i] + 1))} fill="none" stroke={color} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /> : null))}
      {/* arrows on strokes still to do */}
      {strokes.map((s, i) => {
        if (prog[i] >= s.pts.length - 1 || s.pts.length < 8) return null
        const out = []
        const placed: Pt[] = []
        for (let k = 5; k < s.pts.length - 2; k += 7) {
          if (k <= prog[i]) continue
          // where a stroke goes back over itself, show only the arrows the child meets first
          if (placed.some((p) => near(p, s.pts[k], 6))) continue
          placed.push(s.pts[k])
          const [ax, ay] = s.pts[k - 1]
          const [bx, by] = s.pts[k + 1]
          const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI
          out.push(<path key={k} d="M-2.4 -2.6 L1.6 0 L-2.4 2.6" transform={`translate(${s.pts[k][0]} ${s.pts[k][1]}) rotate(${ang})`} fill="none" stroke="#7b6fd0" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={i === cur ? 1 : 0.4} />)
        }
        return <g key={'a' + i}>{out}</g>
      })}
      {/* the child's own marks */}
      {ink.map((l, i) => (l.length > 1 ? <polyline key={'i' + i} points={poly(l)} fill="none" stroke="#1d1b3a" strokeOpacity={0.25} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /> : null))}
      {/* numbered start dots */}
      {strokes.map((_, j) => strokes.length - 1 - j).map((i) => {
        const s = strokes[i]
        if (prog[i] >= 0 && i !== cur) return null
        if (prog[i] > 0) return null
        // a later stroke starting where the current one starts waits its turn
        if (i !== cur && cur >= 0 && near(s.pts[0], strokes[cur].pts[0], 8)) return null
        const [x, y] = s.pts[0]
        const now = i === cur
        return (
          <motion.g key={'s' + i} animate={now ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={now ? { duration: 1.1, repeat: Infinity } : {}} style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' }}>
            <circle cx={x} cy={y} r={4.8} fill={now ? '#2ec4b6' : '#a9e4de'} stroke="white" strokeWidth={1} />
            {strokes.length > 1 && (
              <text x={x} y={y + 2} textAnchor="middle" fontSize={5.6} fontWeight={700} fill="white" style={{ pointerEvents: 'none' }}>
                {i + 1}
              </text>
            )}
          </motion.g>
        )
      })}
      {/* demo: a dot drawing the strokes */}
      {demoAt && (
        <g style={{ pointerEvents: 'none' }}>
          {strokes.slice(0, demoAt.i).map((s, i) => (
            <polyline key={i} points={poly(s.pts)} fill="none" stroke="#9b5de5" strokeOpacity={0.45} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          <polyline points={poly(strokes[demoAt.i].pts.slice(0, demoAt.k + 1))} fill="none" stroke="#9b5de5" strokeOpacity={0.45} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={strokes[demoAt.i].pts[demoAt.k][0]} cy={strokes[demoAt.i].pts[demoAt.k][1]} r={4.5} fill="#9b5de5" stroke="white" strokeWidth={1.2} />
        </g>
      )}
    </svg>
  )
})
