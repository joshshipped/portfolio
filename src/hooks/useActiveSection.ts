import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently crossing the upper-middle band
 * of the viewport. `ids` must be a stable reference (module-level constant).
 */
export const useActiveSection = (ids: readonly string[]) => {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      // a narrow horizontal band ~40% down the viewport: exactly one section matches
      { rootMargin: '-35% 0px -60% 0px' }
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
