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

interface FocusItem {
  label: string
  pct: number
  note?: string
}

const personas = [
  {
    name: 'Sarah, 32',
    role: 'Power checkout user',
    borderColor: 'border-green',
    accent: 'text-green',
    barColor: 'bg-green',
    focus: [
      { label: 'Checkout', pct: 80 },
      { label: 'Browse', pct: 15 },
      { label: 'Account', pct: 5 },
    ] as FocusItem[],
    quirks: [
      'Always uses Apple Pay — never card',
      'Taps confirm before animations finish',
      'Rage-taps anything that takes >2s',
      'Never reads error messages',
    ],
    bugIcon: '⚠',
    bugColor: 'text-amber',
    bugBg: 'bg-amber/5 border-amber/20',
    bug: 'Checkout hangs indefinitely when Apple Pay is selected and cart total exceeds $500. Confirmed on iOS 17.4. Reproduced on run 3 of 12.',
  },
  {
    name: 'Rohan, 24',
    role: 'New user, first session',
    borderColor: 'border-amber',
    accent: 'text-amber',
    barColor: 'bg-amber',
    focus: [
      { label: 'Onboarding', pct: 100, note: 'first 10 min' },
      { label: 'Everything', pct: 40, note: 'random after' },
    ] as FocusItem[],
    quirks: [
      'Immediately skips every tutorial',
      'Goes straight for the most advanced feature',
      'Never reads labels or tooltips',
      'Tries things in the wrong order',
    ],
    bugIcon: '⚠',
    bugColor: 'text-amber',
    bugBg: 'bg-amber/5 border-amber/20',
    bug: 'Onboarding step 4 never advances on first install. Loading spinner appears but no transition occurs. Reproduced on Android 14, fresh install only.',
  },
  {
    name: 'Maria, 41',
    role: 'Edge case magnet',
    borderColor: 'border-red',
    accent: 'text-red',
    barColor: 'bg-red',
    focus: [
      { label: 'Everything', pct: 100, note: 'prefers paths nobody uses' },
    ] as FocusItem[],
    quirks: [
      'Pastes from clipboard into every field',
      'Enters emojis in all text inputs',
      "Tries actions that \"shouldn't\" be possible",
      'Uses the app in unusual sequences',
    ],
    bugIcon: '✗',
    bugColor: 'text-red',
    bugBg: 'bg-red/5 border-red/20',
    bug: 'Emoji in Last Name field causes unhandled exception. App crashes to home screen. No error shown to user. Error: TypeError: Cannot read properties of undefined.',
  },
]

export default function PersonaShowcase() {
  return (
    <section id="personas" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          The Swarm
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-3">
          Every agent is someone.
        </h2>
        <p className="text-textMuted text-[16px] max-w-2xl mb-16">
          Not a bot running commands. A person with habits, a short temper, and the
          exact kind of blind spots that cause production crashes.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border"
        >
          {personas.map((p) => (
            <motion.div
              key={p.name}
              variants={revealVariants}
              className={`bg-surface p-8 border-l-2 ${p.borderColor} group hover:bg-surface2 transition-colors flex flex-col`}
            >
              <div className="mb-5">
                <div className="font-bold text-[17px] tracking-tight">{p.name}</div>
                <div className={`font-mono text-[10.5px] tracking-widest uppercase mt-1 ${p.accent}`}>
                  {p.role}
                </div>
              </div>

              <div className="mb-5">
                <p className="font-mono text-[10px] text-textFaint tracking-widest uppercase mb-3">Feature focus</p>
                <div className="space-y-2">
                  {p.focus.map((f) => (
                    <div key={f.label} className="flex items-center gap-3">
                      <span className="font-mono text-[10.5px] text-textMuted shrink-0 w-24">
                        {f.label}
                        {f.note && <span className="text-textFaint"> ({f.note})</span>}
                      </span>
                      <div className="flex-1 bg-border h-1.5">
                        <div className={`${p.barColor} h-1.5`} style={{ width: `${f.pct}%` }} />
                      </div>
                      <span className="font-mono text-[11px] text-textFaint w-8 text-right shrink-0">{f.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-5 flex-1">
                <p className="font-mono text-[10px] text-textFaint tracking-widest uppercase mb-3">Behavioural quirks</p>
                <ul className="space-y-1.5">
                  {p.quirks.map((q) => (
                    <li key={q} className="text-textMuted text-[13px] leading-snug flex gap-2">
                      <span className="text-textFaint mt-0.5 shrink-0">·</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`border ${p.bugBg} p-3.5 mt-auto`}>
                <div className={`font-mono text-[11px] ${p.bugColor} mb-2`}>
                  {p.bugIcon} Bug found
                </div>
                <p className="text-textMuted text-[12px] leading-snug">{p.bug}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <p className="text-textPrimary text-[17px] font-semibold mb-2">
            You define the personas. We bring them to life.
          </p>
          <p className="text-textMuted text-[14px]">
            Import from your analytics. Mirror your actual user segments. Build as many as you need.
          </p>
        </div>
      </div>
    </section>
  )
}
