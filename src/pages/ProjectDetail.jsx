import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { TbArrowLeft, TbBrandGithub, TbExternalLink } from 'react-icons/tb'
import projects from '../data/projects.json'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectThumb from '../components/ProjectThumb.jsx'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  const related = projects
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, 3)

  return (
    <article className="py-36 px-6 min-h-screen">
      <Helmet>
        <title>{project.title} — Mursaleen Khan</title>
        <meta name="description" content={project.description} />
      </Helmet>
      <div className="max-w-[820px] mx-auto">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent-primary)] mb-8">
          <TbArrowLeft size={16} /> Back to all projects
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <ProjectThumb theme={project.thumbnail} height={260} className="mb-8" />
          <div className="eyebrow mb-3">{project.category} · {project.year}</div>
          <h1 className="text-3xl md:text-5xl mb-6">{project.title}</h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => <span key={tag} className="tag-chip !text-xs">{tag}</span>)}
          </div>

          {project.metrics?.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
              {project.metrics.map((m) => (
                <div key={m.label} className="card p-5 text-center">
                  <div className="gradient-text font-display font-bold text-2xl mb-1">{m.value}</div>
                  <div className="font-mono text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="card p-8 mb-10">
            <p className="text-[var(--text-secondary)] leading-relaxed">{project.writeup}</p>
          </div>

          <div className="flex gap-3.5 flex-wrap mb-16">
            {project.links.repo && (
              <Button variant="primary" href={project.links.repo}>
                <TbBrandGithub size={16} /> View Repository
              </Button>
            )}
            {project.links.demo && (
              <Button variant="secondary" href={project.links.demo}>
                <TbExternalLink size={16} /> Live Demo
              </Button>
            )}
            {!project.links.repo && !project.links.demo && (
              <p className="text-sm text-[var(--text-muted)]">This project's code is private / confidential.</p>
            )}
          </div>
        </motion.div>

        {related.length > 0 && (
          <div>
            <h3 className="text-xl mb-6">Related projects</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
