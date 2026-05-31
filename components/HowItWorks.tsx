'use client'

import { motion, type Variants } from 'framer-motion'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const steps = [
  {
    code: '01',
    title: 'Define your personas',
    body: "Give each agent a name, a role, and a usage pattern. Sarah is a power checkout user who always uses Apple Pay and rage-taps anything that takes more than two seconds. Rohan is a first-timer who ignores the tutorial and goes straight for the most advanced feature. Maria types emojis where she shouldn't. Each persona gets feature affinity weights — what they use most, what they skip, how they behave when something goes wrong.",
  },
  {
    code: '02',
    title: 'The swarm runs',
    body: "QA Zero deploys each agent in parallel against your app. They don't follow a script — they make decisions in real time, the way a real user would. A vision model looks at each screen and asks: \"Given who this person is, what would they do next?\" Then it does it.",
  },
  {
    code: '03',
    title: 'Every step is judged',
    body: "After every action, a separate LLM reviews the resulting screen state and asks: \"Given what just happened, does anything look wrong?\" It's looking for crashes, broken layouts, stuck spinners, wrong screens, missing content — anything that would make a real user close the app. Silent when clean. Loud when it isn't.",
  },
  {
    code: '04',
    title: 'Bug reports file themselves',
    body: 'When an agent finds something broken, a structured report is generated automatically: the persona, the exact sequence of actions, the screen state, a screenshot, severity, and a reproduction path. Deduplicated against existing issues. Filed directly to GitHub Issues, Linear, or Slack.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          How It Works
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-3">
          Give your app real users. Before you ship.
        </h2>
        <p className="text-textMuted text-[16px] mb-16">
          Four steps. No test code at any of them.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border"
        >
          {steps.map((step) => (
            <motion.div
              key={step.code}
              variants={revealVariants}
              className="bg-surface p-10 relative group hover:bg-surface2 transition-colors"
            >
              <p className="font-mono text-[11px] text-green tracking-widest mb-5">// {step.code}</p>
              <h3 className="font-bold text-xl tracking-tight mb-3">
                {step.title}
              </h3>
              <p className="text-textMuted text-base leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
