export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center'
  return (
    <div className={`max-w-xl mb-13 ${isCenter ? 'mx-auto text-center' : 'text-left'}`} style={{ marginBottom: '52px' }}>
      {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
      <h2 className="text-3xl md:text-4xl mb-3">{title}</h2>
      {subtitle && <p className="text-[var(--text-muted)]">{subtitle}</p>}
    </div>
  )
}
