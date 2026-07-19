import { Helmet } from 'react-helmet-async'
import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center py-36">
      <Helmet>
        <title>Page Not Found — Mursaleen Khan</title>
      </Helmet>
      <div className="eyebrow mb-4">404</div>
      <h1 className="text-4xl md:text-5xl mb-4">Page not found</h1>
      <p className="text-[var(--text-muted)] max-w-md mb-8">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Button variant="primary" to="/">Back to Home</Button>
    </section>
  )
}
