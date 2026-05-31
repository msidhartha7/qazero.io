'use client'

import { motion, type Variants } from 'framer-motion'
import EmailForm from './EmailForm'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function FinalCta() {
  return (
    <section id="final-cta" className="py-32 text-center border-t border-border bg-bg2 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-green/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="max-w-5xl mx-auto px-7 relative z-10">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-8">
            Early Access
          </p>
          <h2 className="font-extrabold text-[clamp(32px,5.5vw,68px)] tracking-tight mb-4 leading-tight">
            Your users are your best testers.<br />
            <span className="text-green">We built them.</span>
          </h2>
          <p className="text-textMuted text-[18px] mb-14 max-w-xl mx-auto">
            QA Zero is in early access. Join the waitlist and be first
            to deploy the swarm before your Q3 launch.
          </p>
          <div className="max-w-md mx-auto">
            <EmailForm
              source="final"
              ctaLabel="Request early access"
              note="React Native · Flutter · No test code · Ships in under 30 minutes · Launch target Q3 2026 · hello@qazero.io"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
