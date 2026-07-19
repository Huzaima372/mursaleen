/**
 * ProjectThumb — a category-themed vector illustration used as a project thumbnail.
 * Generated in-house (gradient + icon motif) instead of pulled stock photography,
 * so every thumbnail matches the site's palette exactly and carries no licensing risk.
 */
const THEMES = {
  medical: {
    icon: (
      <>
        <circle cx="60" cy="50" r="26" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.9" />
        <path d="M60 38v24M48 50h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M14 78c8-6 16-6 24 0s16 6 24 0 16-6 24 0 16 6 24 0" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.55" />
      </>
    ),
  },
  analytics: {
    icon: (
      <>
        <path d="M20 84V50M44 84V36M68 84V58M92 84V26" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
        <path d="M16 44 40 26l24 14 28-22" stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.6" />
        <circle cx="92" cy="18" r="4" fill="currentColor" />
      </>
    ),
  },
  nlp: {
    icon: (
      <>
        <rect x="18" y="28" width="60" height="40" rx="8" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.85" />
        <path d="M30 68v10l14-10" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.85" />
        <path d="M30 42h36M30 52h24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <circle cx="92" cy="30" r="3" fill="currentColor" opacity="0.5" />
        <circle cx="100" cy="46" r="2.4" fill="currentColor" opacity="0.4" />
      </>
    ),
  },
  software: {
    icon: (
      <>
        <rect x="20" y="30" width="70" height="46" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.85" />
        <path d="M20 42h70" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <circle cx="28" cy="36" r="1.6" fill="currentColor" />
        <circle cx="34" cy="36" r="1.6" fill="currentColor" />
        <path d="M40 56l-8 8 8 8M64 56l8 8-8 8M56 52l-6 20" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      </>
    ),
  },
  networking: {
    icon: (
      <>
        <circle cx="24" cy="26" r="6" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="90" cy="26" r="6" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="57" cy="70" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 32v14a6 6 0 0 0 6 6h20M90 32v14a6 6 0 0 1-6 6H63" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.7" />
        <path d="M57 63V52" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      </>
    ),
  },
  security: {
    icon: (
      <>
        <path d="M56 16 24 28v22c0 22 16 32 32 38 16-6 32-16 32-38V28z" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.9" />
        <path d="M44 56l9 9 17-19" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
}

export default function ProjectThumb({ theme = 'software', className = '', height = 150, style = {} }) {
  const cfg = THEMES[theme] || THEMES.software

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ height, background: 'linear-gradient(150deg, var(--surface), var(--card-bg))', border: '1px solid var(--border)', ...style }}
    >
      <svg
        className="absolute inset-0"
        width="100%"
        height="100%"
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`thumb-glow-${theme}`} cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="400" fill={`url(#thumb-glow-${theme})`} />
        <g stroke="var(--border)" strokeWidth="1" opacity="0.6">
          <line x1="0" y1="90" x2="800" y2="70" />
          <line x1="0" y1="310" x2="800" y2="330" />
        </g>
        <g fill="var(--accent-secondary)" opacity="0.5">
          <circle cx="120" cy="90" r="2.4" />
          <circle cx="680" cy="70" r="2" />
          <circle cx="700" cy="330" r="2.4" />
        </g>
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ color: 'var(--accent-primary)' }}
      >
        <svg width="112" height="94" viewBox="0 0 112 94" fill="none">
          {cfg.icon}
        </svg>
      </div>
    </div>
  )
}
