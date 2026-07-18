import { motion, type Variants } from 'framer-motion'

import profilePic from '../assets/profil-pic.png'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

export const Hero = () => (
  <section
    id="top"
    className="relative flex min-h-svh flex-col items-center justify-center px-6 text-center"
    style={{
      background:
        'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(251,146,60,0.09), transparent)',
    }}
  >
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.img
        variants={item}
        src={profilePic}
        alt="Joshua — Portrait-Illustration"
        className="mx-auto mb-8 size-28 rounded-full border-2 border-accent/40 object-cover sm:size-32"
      />
      <motion.h1
        variants={item}
        className="font-display text-[clamp(3rem,10vw,5.75rem)] font-bold leading-[1.08] tracking-[-0.02em]"
      >
        @josh.shipped
      </motion.h1>
      <motion.p
        variants={item}
        className="mx-auto mt-6 max-w-xl text-lg text-ink-muted sm:text-xl"
      >
        I build things in public: bugs, fixes, and all.
      </motion.p>
      <motion.div
        variants={item}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#projects"
          className="rounded-xl bg-accent px-7 py-3 font-semibold text-bg transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          See my work
        </a>
        <a
          href="https://www.instagram.com/josh.shipped/"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-line px-7 py-3 text-ink-muted transition-colors duration-200 hover:border-accent/50 hover:text-ink"
        >
          Follow along
        </a>
      </motion.div>
    </motion.div>
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="absolute bottom-10 text-xs uppercase tracking-[0.2em] text-ink-faint"
    >
      Scroll
    </motion.span>
  </section>
)
