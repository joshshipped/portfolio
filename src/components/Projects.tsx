import { Section } from './Section'
import { ProjectCard } from './ProjectCard'
import { projects } from '../data/projects'

export const Projects = () => (
  <Section id="projects" className="py-20 sm:py-28">
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <h2 className="font-display text-4xl font-bold sm:text-5xl">Shipped.</h2>
      <p className="max-w-sm text-ink-muted">
        Every one of these was built in public — follow the channel to watch
        the next one happen.
      </p>
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  </Section>
)
