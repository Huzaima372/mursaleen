import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  TbBrandGithub, TbMail, TbPhone, TbChevronDown, TbSchool, TbBooks,
} from 'react-icons/tb'

import profile from '../data/profile.json'
import skills from '../data/skills.json'
import certifications from '../data/certifications.json'
import projects from '../data/projects.json'
import socials from '../data/socials.json'
import avatar from '../assets/avatar.jpg'

import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import NeuralBackground from '../components/NeuralBackground.jsx'
import StatCounter from '../components/StatCounter.jsx'
import SkillCard from '../components/SkillCard.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import HoverExpandGallery from '../components/HoverExpandGallery.jsx'
import Lightbox from '../components/Lightbox.jsx'

const iconMap = { TbBrandGithub, TbMail, TbPhone }

export default function Home() {
  const [lightboxItem, setLightboxItem] = useState(null)
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <>
      <Helmet>
        <title>Mursaleen Khan — ML &amp; AI Engineer</title>
        <meta name="description" content={profile.tagline} />
      </Helmet>

      {/* ================= HERO ================= */}
      <header
        id="top"
        className="relative min-h-screen flex items-center justify-center px-6 pt-36 pb-24 overflow-hidden"
        style={{ background: 'var(--hero-gradient)' }}
      >
        <NeuralBackground opacity={0.5} count={14} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative z-10 text-center max-w-2xl"
        >
          <div className="eyebrow mb-4">{profile.eyebrow}</div>

          <div className="relative w-[180px] h-[180px] mx-auto mb-7">
            <div
              className="absolute -inset-8 rounded-full"
              style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)', filter: 'blur(30px)' }}
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full h-full rounded-full overflow-hidden"
              style={{ border: '3px solid var(--surface)', boxShadow: '0 20px 50px -15px rgba(0,0,0,0.6)' }}
            >
              <img src={avatar} alt={`Portrait of ${profile.fullName}`} className="w-full h-full object-cover" />
              <motion.div
                className="absolute left-0 right-0 h-0.5 rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)', boxShadow: '0 0 12px 2px var(--accent-primary)' }}
                animate={{ top: ['8%', '88%', '8%'], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
            <svg className="absolute -inset-3 z-0" viewBox="0 0 204 204" aria-hidden="true">
              <circle cx="102" cy="102" r="100" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" strokeDasharray="4 7" opacity="0.55" />
            </svg>
          </div>

          <h1 className="text-4xl md:text-6xl mb-3.5">Hi, I'm {profile.firstName}</h1>

          <div className="font-mono font-semibold text-lg md:text-2xl min-h-[1.8em] mb-4.5 gradient-text">
            <TypeAnimation
              sequence={profile.roles.flatMap((r) => [r, 2000])}
              wrapper="span"
              speed={50}
              deletionSpeed={65}
              repeat={Infinity}
              cursor
            />
          </div>

          <p className="text-[var(--text-secondary)] max-w-lg mx-auto mb-8">{profile.tagline}</p>

          <div className="flex gap-3.5 justify-center flex-wrap mb-8">
            <Button variant="primary" to="/projects">View Projects</Button>
            <Button variant="secondary" to="/contact">Contact Me</Button>
            <Button variant="ghost" href={socials.find((s) => s.name === 'GitHub')?.url}>GitHub Profile</Button>
          </div>

          <div className="flex gap-3.5 justify-center">
            {socials.map((s) => {
              const Icon = iconMap[s.icon]
              return (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                >
                  {Icon && <Icon size={19} />}
                </motion.a>
              )
            })}
          </div>
        </motion.div>

        <motion.a
          href="#stats"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 text-[var(--text-muted)]"
          aria-label="Scroll down"
        >
          <TbChevronDown size={22} />
        </motion.a>
      </header>

      {/* ================= STAT STRIP ================= */}
      <section id="stats" className="py-12 px-6" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          {profile.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="scroll-mt-nav py-28 px-6">
        <div className="max-w-[1160px] mx-auto">
          <SectionHeading eyebrow="About" title="Building AI that earns trust" subtitle="Computer science graduate focused on making machine learning useful in the real world" />

          <div className="max-w-2xl mx-auto text-center text-[var(--text-secondary)] mb-14 space-y-3.5">
            {profile.summary.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-[900px] mx-auto mb-12">
            {profile.education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
                  {i === 0 ? <TbSchool size={20} /> : <TbBooks size={20} />}
                </div>
                <h4 className="text-lg mb-1.5 font-display font-bold">{edu.degree}</h4>
                <div className="text-[var(--text-muted)] text-sm mb-2">{edu.institution} · {edu.meta}</div>
                <div className="text-[var(--text-secondary)] text-sm">{edu.detail}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 justify-center max-w-3xl mx-auto mb-9">
            {profile.focusAreas.map((area) => (
              <span key={area} className="tag-chip !text-sm !px-4.5 !py-2.5">{area}</span>
            ))}
          </div>

          <div className="flex gap-3.5 justify-center flex-wrap">
            {profile.languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm card">
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-primary)' }} />
                {lang.name} — {lang.level}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="scroll-mt-nav py-28 px-6" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-[1160px] mx-auto">
          <SectionHeading eyebrow="Skills" title="Toolkit" subtitle="The languages, frameworks, and tools behind every model I ship" />

          <div className="space-y-13 max-w-3xl mx-auto">
            {skills.map((group) => (
              <div key={group.category}>
                <h3 className="font-mono text-sm uppercase tracking-wider text-center mb-6.5 font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                  {group.category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4.5">
                  {group.items.map((item, i) => (
                    <SkillCard key={item.name} name={item.name} level={item.level} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CERTIFICATIONS ================= */}
      <section id="certifications" className="scroll-mt-nav py-28 px-6 relative overflow-hidden">
        <div className="max-w-[1000px] mx-auto relative z-10">
          <SectionHeading eyebrow="Certifications" title="Credentials" subtitle="Structured internships and self-driven training" />

          {certifications.map((group) => (
            <div key={group.group} className="mb-11 last:mb-0">
              <h3 className="font-mono text-sm uppercase tracking-wider mb-5 font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                {group.group}
              </h3>
              <HoverExpandGallery items={group.items} onSelect={setLightboxItem} />
            </div>
          ))}
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="py-28 px-6" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-[1160px] mx-auto">
          <SectionHeading eyebrow="Projects" title="Selected work" subtitle="From diagnostic imaging to churn prediction and network security" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          <div className="text-center">
            <Button variant="secondary" to="/projects">View all projects</Button>
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA ================= */}
      <section className="py-28 px-6 text-center">
        <div className="eyebrow mb-3 flex justify-center">Let's Build Something</div>
        <h2 className="text-3xl md:text-4xl mb-3.5">Have a project in mind?</h2>
        <p className="text-[var(--text-muted)] max-w-md mx-auto mb-8">
          Whether it's a diagnostic model, a data pipeline, or a security review — I'd like to hear about it.
        </p>
        <Button variant="primary" to="/contact">Get in Touch</Button>
      </section>
    </>
  )
}
