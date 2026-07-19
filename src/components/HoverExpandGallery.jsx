import { TbCertificate, TbEye } from 'react-icons/tb'

/**
 * HoverExpandGallery — a flex row where every panel grows on :hover via CSS transition
 * on flex-grow, so hovering one panel makes it dominant while siblings shrink smoothly.
 * No JS state needed for the hover itself.
 */
export default function HoverExpandGallery({ items, onSelect }) {
  return (
    <div className="flex gap-2.5 h-[230px] max-md:flex-col max-md:h-auto">
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => onSelect(item)}
          className="gallery-panel flex-1 relative rounded-2xl overflow-hidden cursor-pointer text-left max-md:h-[130px]"
          style={{
            border: '1px solid var(--border)',
            transition: 'flex-grow 500ms ease',
          }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'linear-gradient(150deg, var(--surface), var(--card-bg))' }}
          >
            <TbCertificate size={40} style={{ color: 'var(--accent-primary)', opacity: 0.5 }} />
          </div>
          <div
            className="panel-eye absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center opacity-0 transition-opacity duration-300"
            style={{ background: 'var(--overlay-strong)' }}
          >
            <TbEye size={16} />
          </div>
          <div
            className="absolute left-0 right-0 bottom-0 p-4"
            style={{ background: 'var(--scrim)' }}
          >
            <div className="text-sm font-bold">{item.title}</div>
            <div className="font-mono text-xs text-[var(--text-muted)]">{item.issuer}{item.meta ? ` · ${item.meta}` : ''}</div>
          </div>
        </button>
      ))}
      <style>{`
        .gallery-panel:hover{ flex-grow: 2.4; }
        .gallery-panel:hover .panel-eye{ opacity: 1; }
        @media (max-width: 768px){ .gallery-panel:hover{ flex-grow: 1; } }
      `}</style>
    </div>
  )
}
