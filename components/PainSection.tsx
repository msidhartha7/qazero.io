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
    number: '53%',
    label: 'of users uninstall after a single crash',
    footnote: '— without ever filing a bug report',
  },
  {
    number: '<50%',
    label: 'of bugs caught per release by manual QA',
    footnote: '— the rest ship',
  },
  {
    number: '0',
    label: 'tests to write with QA Zero',
    footnote: '— none, ever',
  },
]

export default function PainSection() {
  return (
    <section id="problem" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          The Problem
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight max-w-3xl mb-12 leading-tight">
          Scripts test what you planned.<br />
          Bugs live in what you didn&apos;t.
        </h2>

        <div className="space-y-5 max-w-2xl mb-16 text-textMuted text-[16px] leading-relaxed">
          <p>
            Every test suite is a rehearsed play. Your QA automation follows the path you
            wrote for it — open app, confirm order, check receipt, pass. It does exactly
            that, every time, reliably catching the bugs that match the script.
          </p>
          <p>
            But your actual users? They tap the wrong button. They paste emojis into name
            fields. They abandon checkout halfway through, come back an hour later, and get
            a blank screen. They use the app on a 3G connection in portrait mode on a phone
            you&apos;ve never tested on.
          </p>
          <p>
            Those are the bugs that cause uninstalls. And no scripted test suite — even an
            AI-generated one — catches them. Because nobody scripted the chaos.
          </p>
        </div>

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
              className="bg-surface p-10 relative overflow-hidden group hover:bg-surface2 transition-colors"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-red" />
              <div className="font-extrabold text-[clamp(48px,5vw,68px)] text-red leading-none tracking-tight mb-3">
                {stat.number}
              </div>
              <p className="text-textPrimary text-[15px] leading-snug mb-1 font-medium">{stat.label}</p>
              <p className="font-mono text-[11px] text-textFaint tracking-wide">{stat.footnote}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
