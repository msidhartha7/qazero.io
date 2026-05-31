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

const stats = [
  {
    number: '72%',
    label: 'of QA teams now use AI for test generation — up from near zero in 2023',
    source: 'Katalon, State of Software Quality 2025 · 1,500 QA professionals',
  },
  {
    number: '99.95%',
    label: 'crash-free sessions is the 2025 industry benchmark for top-tier mobile apps',
    source: 'Luciq Mobile App Stability Outlook 2025',
  },
  {
    number: '43%',
    label: 'of developers waste up to 25% of their time debugging production errors caught too late',
    source: 'ClusterHQ · 386 app developers surveyed',
  },
]

export default function StatsBand() {
  return (
    <section className="border-t border-b border-border bg-bg2">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.number}
              variants={revealVariants}
              className="bg-bg2 py-14 px-10 text-center group hover:bg-surface transition-colors"
            >
              <div className="font-extrabold text-[clamp(36px,4vw,54px)] text-green tracking-tight leading-none mb-2.5">
                {stat.number}
              </div>
              <p className="text-textMuted text-[15px] leading-relaxed mb-2">{stat.label}</p>
              <p className="font-mono text-[10px] text-textFaint uppercase tracking-wide">{stat.source}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
