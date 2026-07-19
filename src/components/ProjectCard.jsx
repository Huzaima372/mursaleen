import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TbArrowRight, TbLock } from 'react-icons/tb'
import ProjectThumb from './ProjectThumb.jsx'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
      className="card overflow-hidden flex flex-col relative transition-shadow duration-300 hover:shadow-2xl"
    >
      <div className="relative">
        <ProjectThumb theme={project.thumbnail} height={150} />
        {project.featured && (
          <span
            className="absolute top-3 right-3 font-mono text-[0.65rem] uppercase tracking-wider px-2.5 py-1 rounded-full"
            style={{ background: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
          >
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-lg mb-2 font-display font-bold">{project.title}</h4>
        <p className="text-sm text-[var(--text-secondary)] mb-4 flex-grow">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag-chip">{tag}</span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <Link
            to={`/projects/${project.slug}`}
            className="text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all"
            style={{ color: 'var(--accent-primary)' }}
          >
            View details <TbArrowRight size={14} />
          </Link>
          <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
        </div>
        {!project.links.repo && !project.links.demo && (
          <div className="flex items-center gap-1 mt-2 text-[0.7rem] text-[var(--text-muted)]">
            <TbLock size={12} /> Private / confidential
          </div>
        )}
      </div>
    </motion.div>
  )
}
