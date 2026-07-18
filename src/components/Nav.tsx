import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useActiveSection } from '../hooks/useActiveSection'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

const sectionIds = sections.map((section) => section.id)

export const Nav = () => {
  const activeId = useActiveSection(sectionIds)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled ? 'border-b border-line bg-bg/85 backdrop-blur-sm' : ''
      }`}
    >
      <nav
        aria-label="Sections"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a
          href="#top"
          className="font-display text-lg font-bold text-accent"
        >
          @josh.shipped
        </a>
        <ul className="hidden items-center gap-7 sm:flex">
          {sections.map((section) => {
            const isActive = activeId === section.id
            return (
              <li key={section.id} className="relative">
                <a
                  href={`#${section.id}`}
                  className={`text-sm transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {section.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </li>
            )
          })}
        </ul>
        <a
          href="#contact"
          className="text-sm text-ink-muted transition-colors hover:text-ink sm:hidden"
        >
          Contact
        </a>
      </nav>
    </header>
  )
}
