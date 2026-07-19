import { Link } from 'react-router-dom'
import { TbBrandGithub } from 'react-icons/tb'
import Logo from './Logo.jsx'
import socials from '../data/socials.json'

export default function Footer() {
  const github = socials.find((s) => s.name === 'GitHub')

  return (
    <footer className="py-12 px-6 text-center border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="flex justify-center mb-3.5">
        <Logo />
      </div>
      <div className="flex gap-6 justify-center mb-5 flex-wrap text-sm">
        <Link to="/#about" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">About</Link>
        <Link to="/projects" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Projects</Link>
        <Link to="/#certifications" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Certifications</Link>
        <Link to="/contact" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Contact</Link>
        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center gap-1"
          >
            <TbBrandGithub /> GitHub
          </a>
        )}
      </div>
      <div className="font-mono text-xs text-[var(--text-muted)]">
        © {new Date().getFullYear()} Muhammad Mursaleen Khan. Built with intent, not templates.
      </div>
    </footer>
  )
}
