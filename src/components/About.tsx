import { Section } from './Section'

const shippedLog = [
  { hash: '9f3a2c1', message: 'ship: budget tracker — full month view' },
  { hash: 'c07b44e', message: 'fix: chart overflow from tuesday’s reel' },
  { hash: '5d81e9a', message: 'ship: savings goals + confetti at 100%' },
  { hash: '2b4f6aa', message: 'fix: the bug everyone spotted before me' },
  { hash: 'e91c03d', message: 'ship: kanban drag & drop' },
  { hash: '·······', message: 'next one loading…' },
]

export const About = () => (
  <Section id="about" className="py-28 sm:py-36">
    <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
      <div>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          Building, <span className="text-accent">on camera.</span>
        </h2>
        <div className="mt-6 max-w-[62ch] space-y-4 text-lg text-ink-muted">
          <p>
            I&rsquo;m Joshua. I build small, focused web apps and share the whole
            process on Instagram: the plan, the bugs, the fixes, the ship.
          </p>
          <p>
            Every project below started as a reel and ended up as working code.
            No tutorials, no fake perfection. Just things getting built.
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="min-w-0 rounded-2xl border border-line bg-surface p-6 font-mono text-[0.8rem] leading-7 text-ink-muted"
      >
        <p className="mb-2 text-ink-faint">$ git log --oneline</p>
        {shippedLog.map((entry) => (
          <p key={entry.hash} className="truncate">
            <span className="text-accent/80">{entry.hash}</span>{' '}
            {entry.message}
          </p>
        ))}
      </div>
    </div>
  </Section>
)
