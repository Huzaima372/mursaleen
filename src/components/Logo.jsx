import { Link } from 'react-router-dom'
import avatar from '../assets/avatar.jpg'

export default function Logo({ showWordmark = true }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-[1.05rem]">
      <span
        className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0"
        style={{ border: '2px solid var(--accent-primary)' }}
      >
        <img src={avatar} alt="Mursaleen Khan" className="w-full h-full object-cover" />
      </span>
      {showWordmark && <span>Mursaleen Khan</span>}
    </Link>
  )
}
