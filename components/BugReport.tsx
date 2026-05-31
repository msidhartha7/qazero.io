'use client'

import { motion, type Variants } from 'framer-motion'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function BugReport() {
  return (
    <section id="bug-report" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          Output
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-3">
          What lands in your inbox.
        </h2>
        <p className="text-textMuted text-[16px] max-w-xl mb-14">
          Not a vague &ldquo;something broke.&rdquo; A complete, reproducible,
          already-filed bug report.
        </p>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="bg-surface border border-border shadow-[0_0_60px_rgba(239,68,68,0.06)] max-w-3xl"
        >
          <div className="bg-surface2 border-b border-border px-5 py-3 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <span className="font-mono text-[11px] text-textFaint ml-2">BUG REPORT · QA ZERO · #BUG-0047</span>
            <span className="ml-auto font-mono text-[10px] bg-red/10 text-red border border-red/20 px-2 py-0.5">
              CRITICAL
            </span>
          </div>

          <div className="p-6 font-mono text-[12.5px]">
            <div className="grid grid-cols-[110px_1fr] gap-y-2 pb-5 border-b border-border">
              <span className="text-textFaint">Severity</span>
              <span className="text-red font-bold">CRITICAL</span>
              <span className="text-textFaint">Agent</span>
              <span className="text-textPrimary">Sarah (Power checkout user)</span>
              <span className="text-textFaint">Session</span>
              <span className="text-textMuted">Run 3 of 12 · 14m 22s into session</span>
              <span className="text-textFaint">Device</span>
              <span className="text-textMuted">iPhone 15 Pro · iOS 17.4 · React Native 0.74</span>
              <span className="text-textFaint">PR</span>
              <span className="text-green">#382 — feat/apple-pay-v2</span>
            </div>

            <div className="py-5 border-b border-border space-y-2">
              <div className="font-mono text-[10px] text-textFaint uppercase tracking-widest mb-3">
                Steps to reproduce
              </div>
              {[
                '1. Add items to cart (total: $512.00)',
                '2. Navigate to checkout',
                '3. Select Apple Pay as payment method',
                '4. Authenticate with Face ID (success)',
              ].map((step) => (
                <div key={step} className="text-textMuted">{step}</div>
              ))}
              <div className="text-red">5. ── app hangs here ──</div>
            </div>

            <div className="py-5 border-b border-border space-y-3">
              <div className="flex gap-4">
                <span className="text-green w-16 shrink-0">Expected</span>
                <span className="text-textMuted">Payment confirmed, navigate to order confirmation</span>
              </div>
              <div className="flex gap-4">
                <span className="text-red w-16 shrink-0">Actual</span>
                <span className="text-textMuted leading-relaxed">
                  Spinner runs indefinitely. No timeout. No error.
                  <br />User stuck. No recovery path.
                </span>
              </div>
            </div>

            <div className="py-5 border-b border-border">
              <div className="font-mono text-[10px] text-textFaint uppercase tracking-widest mb-3">
                Anomaly detected by
              </div>
              <p className="text-textMuted leading-relaxed">
                Vision LLM observed: &ldquo;Payment authentication succeeded but no state transition
                occurred after 8.2 seconds. This is inconsistent with expected post-payment flow.&rdquo;
              </p>
            </div>

            <div className="pt-5 grid grid-cols-[110px_1fr] gap-y-2">
              <span className="text-textFaint">Filed to</span>
              <span className="text-green">GitHub Issues #1847</span>
              <span className="text-textFaint">Duplicates</span>
              <span className="text-textMuted">0 matching issues found</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
