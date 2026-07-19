import { motion } from 'framer-motion'

export default function SkillCard({ name, level, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
      className="rounded-2xl p-5"
      style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}
    >
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold">{name}</span>
        <span className="font-mono text-xs text-[var(--text-muted)]">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--divider)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-highlight))' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: (index % 6) * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
    </motion.div>
  )
}
