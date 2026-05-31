'use client'

import { motion, type Variants } from 'framer-motion'
import EmailForm from './EmailForm'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function MidCta() {
  return (
    <section id="waitlist" className="py-28 text-center border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <h2 className="font-extrabold text-[clamp(28px,4vw,50px)] tracking-tight max-w-2xl mx-auto mb-4 leading-tight">
            Stop finding bugs<br />
            <span className="text-green">in App Store reviews.</span>
          </h2>
          <p className="text-textMuted text-[17px] mb-12">
            For mobile teams of 5–50 engineers. No QA background required.
          </p>
          <div className="max-w-md mx-auto">
            <EmailForm
              source="mid"
              ctaLabel="Join Waitlist"
              note="No credit card required. Ships Q3 2026."
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
