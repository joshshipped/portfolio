import { motion } from 'framer-motion'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const isFeatured = Boolean(project.featured)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, boxShadow: '0 20px 48px rgba(0,0,0,0.5)' }}
      className={`group overflow-hidden rounded-2xl border border-line bg-surface ${
        isFeatured ? 'md:col-span-2 md:grid md:grid-cols-[1.5fr_1fr]' : ''
      }`}
    >
      <div className={`overflow-hidden ${isFeatured ? 'md:order-1' : ''}`}>
        <img
          src={project.screenshot}
          alt={`Screenshot of ${project.name}`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
      <div className={`p-7 ${isFeatured ? 'md:order-2 md:self-center' : ''}`}>
        <h3 className="font-display text-2xl font-bold">{project.name}</h3>
        <p className="mt-3 text-ink-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        {(project.reelUrl || project.demoUrl) && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
            {project.reelUrl && (
              <a
                href={project.reelUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                Watch the build →
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Live demo →
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}
