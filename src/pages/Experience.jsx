import { Helmet } from 'react-helmet-async'
import experience from '../data/experience.json'
import SectionHeading from '../components/SectionHeading.jsx'
import TimelineItem from '../components/TimelineItem.jsx'

export default function Experience() {
  return (
    <section className="py-36 px-6 min-h-screen">
      <Helmet>
        <title>Experience — Mursaleen Khan</title>
        <meta name="description" content="Career and internship timeline of Muhammad Mursaleen Khan." />
      </Helmet>
      <div className="max-w-[1160px] mx-auto">
        <SectionHeading eyebrow="Experience" title="Where I've applied it" subtitle="Internships and the final year project that shaped my ML practice" />
        <div className="max-w-[760px] mx-auto relative pl-8">
          <div className="absolute left-2 top-1.5 bottom-1.5 w-0.5" style={{ background: 'var(--divider)' }} />
          {experience.map((item, i) => (
            <TimelineItem key={item.role} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
