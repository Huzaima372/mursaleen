import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-[var(--accent-cta)] text-[var(--accent-cta-text)] hover:bg-[var(--accent-cta-hover)] hover:-translate-y-0.5',
  secondary: 'bg-transparent border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 hover:-translate-y-0.5',
  ghost: 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--card-bg)] hover:-translate-y-0.5',
}

/**
 * Button — the three canonical button styles used everywhere in the site.
 * Renders a <Link> for internal routes, an <a> for external/hash links, or a <button> for actions.
 */
export default function Button({
  variant = 'primary',
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const base = `inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-250 min-h-[44px] whitespace-nowrap ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={base} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={base} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={base} {...rest}>
      {children}
    </button>
  )
}
