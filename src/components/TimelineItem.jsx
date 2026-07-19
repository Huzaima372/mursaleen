import { motion } from 'framer-motion'

export default function TimelineItem({ role, org, dates, bullets, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pb-11 last:pb-0"
    >
      <div
        className="absolute -left-8 top-0.5 w-[18px] h-[18px] rounded-full"
        style={{ background: 'var(--bg-primary)', border: '2px solid var(--accent-primary)' }}
      >
        <div className="absolute inset-1 rounded-full" style={{ background: 'var(--accent-primary)' }} />
      </div>
      <div className="card p-6">
        <div className="text-lg font-bold mb-1">{role}</div>
        <div className="text-sm font-semibold mb-0.5" style={{ color: 'var(--accent-primary)' }}>{org}</div>
        <div className="font-mono text-xs text-[var(--text-muted)] mb-3.5">{dates}</div>
        <ul className="list-disc pl-4.5 text-sm text-[var(--text-secondary)] space-y-1.5">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
