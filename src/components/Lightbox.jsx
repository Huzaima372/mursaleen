import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TbX, TbCertificate } from 'react-icons/tb'

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-8"
          style={{ background: 'var(--backdrop)', backdropFilter: 'blur(6px)' }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.94 }}
            className="card relative max-w-[520px] w-full p-10 text-center"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <TbX size={18} />
            </button>
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
              style={{ background: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
            >
              <TbCertificate size={26} />
            </div>
            <h4 className="text-xl mb-2">{item.title}</h4>
            <p className="text-sm text-[var(--text-muted)]">
              {item.issuer}{item.meta ? ` · ${item.meta}` : ''}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
