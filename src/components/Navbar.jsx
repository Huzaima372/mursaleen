import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TbMenu2, TbX, TbSun, TbMoon } from 'react-icons/tb'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo.jsx'
import useTheme from '../hooks/useTheme.js'

const links = [
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Certifications', to: '/#certifications' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

function ThemeToggle({ theme, toggleTheme, className = '' }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${className}`}
      style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
    >
      {theme === 'dark' ? <TbSun size={18} /> : <TbMoon size={18} />}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-100 transition-all duration-300 border-b"
      style={{
        background: scrolled ? 'var(--backdrop)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderColor: scrolled ? 'var(--border)' : 'transparent',
        padding: scrolled ? '14px 0' : '20px 0',
        zIndex: 100,
      }}
    >
      <div className="max-w-[1160px] mx-auto px-6 flex items-center justify-between">
        <Logo />
        <ul className="hidden md:flex items-center gap-8 list-none">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} className="hidden md:flex" />
          <button
            className="md:hidden text-2xl text-[var(--text-primary)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <TbX /> : <TbMenu2 />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="max-w-[1160px] mx-auto px-6">
              <div
                className="flex flex-col gap-1 rounded-2xl p-2.5 mt-3.5"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
              >
                {links.map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block px-3.5 py-3 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      style={{ background: 'transparent' }}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="flex items-center justify-between px-3.5 py-2.5 mt-1">
                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    {theme === 'dark' ? 'Dark theme' : 'Light theme'}
                  </span>
                  <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
