import { Helmet } from 'react-helmet-async'
import { TbDownload } from 'react-icons/tb'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'

export default function Resume() {
  return (
    <section className="py-36 px-6 min-h-screen">
      <Helmet>
        <title>Resume — Mursaleen Khan</title>
        <meta name="description" content="Download or preview the resume of Muhammad Mursaleen Khan, Machine Learning & AI Engineer." />
      </Helmet>
      <div className="max-w-[900px] mx-auto">
        <SectionHeading eyebrow="Resume" title="My resume" subtitle="Preview below, or download the PDF" />

        <div className="text-center mb-10">
          <Button variant="primary" href="/resume.pdf" download>
            <TbDownload size={16} /> Download Resume
          </Button>
        </div>

        <div className="card overflow-hidden" style={{ height: '80vh' }}>
          <iframe
            src="/resume.pdf"
            title="Mursaleen Khan Resume"
            className="w-full h-full"
            style={{ border: 'none' }}
          />
        </div>
      </div>
    </section>
  )
}
