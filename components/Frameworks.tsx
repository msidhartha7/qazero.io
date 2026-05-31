'use client'

import { motion, type Variants } from 'framer-motion'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const frameworks = [
  { name: 'React Native', detail: 'Expo managed + bare workflows', status: 'live' as const },
  { name: 'Flutter',      detail: 'Dart, all flavours',            status: 'live' as const },
  { name: 'Kotlin · Swift · Ionic', detail: 'Coming next',         status: 'roadmap' as const },
]

export default function Frameworks() {
  return (
    <section id="frameworks" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          Frameworks
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-14">
          Built for the stacks that ship fast.
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border"
        >
          {frameworks.map((fw) => (
            <motion.div
              key={fw.name}
              variants={revealVariants}
              className="bg-surface p-8 flex items-start justify-between gap-4 group hover:bg-surface2 transition-colors"
            >
              <div>
                <div className="font-bold text-[17px] tracking-tight mb-1">{fw.name}</div>
                <div className="font-mono text-[11px] text-textFaint">{fw.detail}</div>
              </div>
              <span
                className={`font-mono text-[10px] px-2.5 py-1 shrink-0 mt-0.5 ${
                  fw.status === 'live'
                    ? 'text-green bg-green-dim border border-green/20'
                    : 'text-textFaint bg-surface2 border border-border2'
                }`}
              >
                {fw.status === 'live' ? 'LIVE' : 'ROADMAP'}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
