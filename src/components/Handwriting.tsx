// Shows a letter, number or word drawn with the same strokes the tracer uses, so buttons match what the child traces.
import { useMemo } from 'react'
import { HAND_LINES, layoutText, type Hand } from '../data/strokes'

export function Handwriting({ text, hand, height, weight = 9, className = '' }: { text: string; hand: Hand; height: number; weight?: number; className?: string }) {
  const { strokes, width, left } = useMemo(() => layoutText(text, hand), [text, hand])
  const L = HAND_LINES[hand]
  const pad = weight / 2 + 1
  const vb = { x: left - pad, y: L.top - pad, w: width + pad * 2, h: L.tail - L.top + pad * 2 }
  return (
    <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} style={{ height, width: (height * vb.w) / vb.h, maxWidth: '100%' }} className={className} role="img" aria-label={text}>
      {strokes.map((s, i) => (
        <path key={i} d={s.d} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
