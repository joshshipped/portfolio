import { Section } from './Section'
import { SocialIcon } from './SocialIcon'
import { socials } from '../data/socials'

export const Contact = () => (
  <Section id="contact" className="py-28 sm:py-36">
    <h2 className="font-display text-4xl font-bold sm:text-5xl">Say hi.</h2>
    <p className="mt-4 max-w-md text-lg text-ink-muted">
      Fastest way to reach me:
    </p>
    <ul className="mt-10 flex flex-wrap gap-3">
      {socials.map((social) => {
        const content = (
          <>
            <SocialIcon name={social.icon} />
            <span className="font-medium">{social.name}</span>
            <span className="text-sm text-ink-faint">{social.handle}</span>
          </>
        )
        return (
          <li key={social.name}>
            {social.href ? (
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line px-5 py-3 transition-colors duration-200 hover:border-accent/60 hover:text-accent"
              >
                {content}
              </a>
            ) : (
              <div
                className="flex items-center gap-3 rounded-xl border border-line/60 px-5 py-3 text-ink-muted opacity-60"
                title="Link coming soon"
              >
                {content}
                <span className="rounded-full border border-line px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-ink-faint">
                  soon
                </span>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  </Section>
)
