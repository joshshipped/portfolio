import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

/** Shared scroll-reveal wrapper: content is visible by default and only enhanced. */
export const Section = ({ id, children, className = '' }: SectionProps) => (
  <section id={id} className={className}>
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-5xl px-6"
    >
      {children}
    </motion.div>
  </section>
)
