import { useMemo } from 'react'

/**
 * NeuralBackground — an absolutely-positioned, low-opacity decorative layer of
 * nodes connected by thin lines. Seeded once per mount so it doesn't reshuffle on re-render.
 */
export default function NeuralBackground({ opacity = 0.5, count = 14, className = '' }) {
  const { nodes, lines } = useMemo(() => {
    // simple seeded pseudo-random generator so layout is stable across renders
    let seed = 42
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    const pts = Array.from({ length: count }, () => ({
      x: rand() * 1200,
      y: rand() * 800,
      r: 2 + rand() * 1.4,
    }))
    const segs = []
    for (let i = 0; i < pts.length; i++) {
      const next = pts[(i + 1) % pts.length]
      segs.push([pts[i], next])
    }
    return { nodes: pts, lines: segs }
  }, [count])

  return (
    <svg
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ opacity }}
      width="100%"
      height="100%"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g stroke="var(--border)" strokeWidth="1" opacity="0.7">
        {lines.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      <g fill="var(--accent-primary)" opacity="0.6">
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} />
        ))}
      </g>
    </svg>
  )
}
