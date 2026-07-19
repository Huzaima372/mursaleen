import { useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import projects from '../data/projects.json'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="py-36 px-6 min-h-screen">
      <Helmet>
        <title>Projects — Mursaleen Khan</title>
        <meta name="description" content="Machine learning, computer vision, and security projects by Muhammad Mursaleen Khan." />
      </Helmet>
      <div className="max-w-[1160px] mx-auto">
        <SectionHeading eyebrow="Projects" title="All projects" subtitle="Every model, dashboard, and system I've shipped" />

        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4.5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: active === cat ? 'var(--accent-primary)' : 'var(--surface)',
                color: active === cat ? 'var(--accent-cta-text)' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
