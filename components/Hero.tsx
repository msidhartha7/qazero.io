'use client'

import { motion, Easing } from 'framer-motion'
import dynamic from 'next/dynamic'
import EmailForm from './EmailForm'

const AgentFeed = dynamic(() => import('./Terminal'), { ssr: false })

const ease: Easing = 'easeOut'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
})

export default function Hero() {
  return (
    <section className="py-28 text-center">
      <div className="max-w-5xl mx-auto px-7">
        <motion.div {...fadeUp(0)}>
          <span className="inline-flex items-center gap-2 bg-green-dim border border-green/25 px-4 py-1.5 font-mono text-[11px] text-green tracking-widest uppercase mb-9">
            AI power user simulation · React Native &amp; Flutter
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="font-extrabold text-[clamp(38px,6.5vw,76px)] tracking-tight leading-[1.08] mb-6"
        >
          Your tests cover the happy path.<br />
          <span className="text-textMuted">Your users don&apos;t take it.</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="text-textMuted text-lg max-w-2xl mx-auto leading-relaxed mb-14"
        >
          QA Zero deploys a swarm of AI power users — each with a name, habits,
          and the exact kind of behaviour that causes production crashes.
          No test code. No scripts. Just bugs, filed before your users find them.
        </motion.p>

        <motion.div {...fadeUp(0.35)} className="max-w-md mx-auto">
          <EmailForm
            source="hero"
            ctaLabel="Request early access"
            note="React Native · Flutter · Ships in under 30 minutes"
          />
        </motion.div>

        <motion.div {...fadeUp(0.5)} className="mt-10">
          <AgentFeed />
        </motion.div>
      </div>
    </section>
  )
}
