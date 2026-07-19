import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StatCounter({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(stat.type === 'static' ? stat.value : 0)

  useEffect(() => {
    if (!inView || stat.type === 'static') return
    const target = stat.type === 'decimal' ? parseFloat(stat.value) : parseInt(stat.value, 10)
    const duration = 900
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const current = target * progress
      setDisplay(stat.type === 'decimal' ? current.toFixed(2) : Math.round(current))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, stat])

  return (
    <div ref={ref}>
      <div className="gradient-text font-display font-bold text-3xl md:text-4xl">
        {display}
        {stat.suffix || ''}
      </div>
      <div className="font-mono text-[0.72rem] uppercase tracking-wider text-[var(--text-muted)] mt-2">
        {stat.label}
      </div>
    </div>
  )
}
