'use client'

import { motion, type Variants } from 'framer-motion'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const integrations = ['GitHub Actions', 'Fastlane', 'Expo EAS Build', 'Bitrise']

const prStatus = [
  { label: 'Swarm run',   value: 'Complete',              color: 'text-green' },
  { label: 'Agents',      value: '4 / 4 finished',        color: 'text-textMuted' },
  { label: 'Bugs found',  value: '1 CRITICAL',            color: 'text-red' },
  { label: 'Status',      value: 'Blocked — do not merge', color: 'text-red' },
]

export default function Features() {
  return (
    <section id="ci-cd" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          CI/CD Integration
        </p>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="md:flex items-start justify-between gap-16"
        >
          <div className="flex-1">
            <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-8">
              Ships with every<br />pull request.
            </h2>
            <div className="space-y-5 text-textMuted text-[16px] leading-relaxed max-w-xl">
              <p>
                QA Zero connects to your pipeline in under 30 minutes. Every PR triggers
                a swarm run. Pass/fail results appear directly in the pull request — via
                GitHub Actions, Fastlane, Expo EAS Build, or Bitrise.
              </p>
              <p>
                If a persona finds something that breaks, the PR doesn&apos;t merge.
                No discussion required. No manual sign-off.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-10">
              {integrations.map((name) => (
                <span
                  key={name}
                  className="font-mono text-[11px] text-green bg-green-dim border border-green/20 px-3 py-1.5 tracking-wide"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 md:mt-0 shrink-0 md:w-64 bg-surface border border-border p-6 self-start">
            <p className="font-mono text-[10px] text-textFaint tracking-widest uppercase mb-4">
              Pull Request #382
            </p>
            <div className="space-y-3">
              {prStatus.map((item) => (
                <div key={item.label} className="flex justify-between items-start gap-3">
                  <span className="font-mono text-[11px] text-textFaint shrink-0">{item.label}</span>
                  <span className={`font-mono text-[11px] ${item.color} text-right`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
