import { Fragment } from 'react'
import { Section } from './Section'
import { skills } from '../data/skills'

export const Skills = () => (
  <Section id="skills" className="py-20 sm:py-28">
    <div className="border-y border-line py-14 text-center">
      <p className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-3 text-2xl font-medium sm:text-3xl">
        {skills.map((skill, index) => (
          <Fragment key={skill}>
            {index > 0 && (
              <span aria-hidden="true" className="text-accent">
                ·
              </span>
            )}
            <span>{skill}</span>
          </Fragment>
        ))}
      </p>
      <p className="mt-6 text-sm text-ink-muted">
        The stack behind every project on this page.
      </p>
    </div>
  </Section>
)
