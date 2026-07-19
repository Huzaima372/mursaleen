import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { TbMail, TbPhone, TbMapPin, TbBrandGithub } from 'react-icons/tb'
import profile from '../data/profile.json'
import socials from '../data/socials.json'
import SectionHeading from '../components/SectionHeading.jsx'

const rows = [
  { icon: TbMail, label: 'Email', value: profile.email },
  { icon: TbPhone, label: 'Phone', value: profile.phone },
  { icon: TbMapPin, label: 'Location', value: profile.location },
  { icon: TbBrandGithub, label: 'GitHub', value: 'github.com/mursaleenkhan11' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio Inquiry from ${form.name}`)}&body=${body}`
  }

  return (
    <section className="py-36 px-6 min-h-screen">
      <Helmet>
        <title>Contact — Mursaleen Khan</title>
        <meta name="description" content="Get in touch with Muhammad Mursaleen Khan for ML/AI engineering opportunities and collaborations." />
      </Helmet>
      <div className="max-w-[1000px] mx-auto">
        <SectionHeading eyebrow="Contact" title="Let's talk" subtitle="Based in Narowal, Punjab — open to remote and on-site opportunities" />

        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12">
          <div>
            <h3 className="text-2xl mb-3.5">Get in touch</h3>
            <p className="text-[var(--text-secondary)] mb-7">
              Open to ML/AI engineering roles, computer vision work, and collaborations on applied healthcare or security projects.
            </p>
            {rows.map((r) => (
              <div key={r.label} className="flex items-center gap-3.5 mb-4.5">
                <div
                  className="w-10.5 h-10.5 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
                >
                  <r.icon size={18} />
                </div>
                <div>
                  <div className="font-mono text-[0.7rem] uppercase tracking-wider text-[var(--text-muted)]">{r.label}</div>
                  <div className="text-sm font-medium">{r.value}</div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="card p-8">
            <div className="mb-4.5">
              <label htmlFor="name" className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">Name</label>
              <input
                id="name" name="name" type="text" required
                value={form.name} onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-lg px-3.5 py-3 text-sm"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              />
            </div>
            <div className="mb-4.5">
              <label htmlFor="email" className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">Email</label>
              <input
                id="email" name="email" type="email" required
                value={form.email} onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-lg px-3.5 py-3 text-sm"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              />
            </div>
            <div className="mb-4.5">
              <label htmlFor="message" className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">Message</label>
              <textarea
                id="message" name="message" rows="5" required
                value={form.message} onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full rounded-lg px-3.5 py-3 text-sm resize-y"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center items-center rounded-xl px-6 py-3 font-semibold text-sm min-h-[44px]"
              style={{ background: 'var(--accent-cta)', color: 'var(--accent-cta-text)' }}
            >
              Send Message
            </button>
            <p className="text-xs text-[var(--text-muted)] mt-3.5">
              Opens your email client addressed to {profile.email}.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
