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

const faqs = [
  {
    q: 'Does this replace my QA team?',
    a: 'No — and we\'d be lying if we said it does. It eliminates the ~80% of QA work that\'s repetitive regression testing, so your team focuses on exploratory testing and edge cases that require actual human judgment. Think of it as a QA multiplier, not a replacement. Industry data backs this: 85% of teams prefer hybrid human + AI testing (Sauce Labs, 2025).',
  },
  {
    q: 'How is this different from BrowserStack or Sauce Labs?',
    a: 'Those are infrastructure platforms — you still write and maintain the tests yourself. We generate, run, and self-heal them for you. The intelligence layer is the product. You don\'t need to own a test suite to ship with confidence.',
  },
  {
    q: 'What frameworks do you support?',
    a: 'React Native and Flutter in early access, including Expo-managed and bare workflows. Kotlin, Swift native, and Ionic are on the roadmap. If you\'re on a stack not listed here — tell us. The roadmap is shaped by waitlist feedback.',
  },
  {
    q: 'How long does setup take?',
    a: 'Under 30 minutes from repo connection to your first automated test run. Device farm configuration is handled on our end — you don\'t touch it. If you\'re not running in 30 minutes, we fix it with you.',
  },
  {
    q: 'We\'re a small team without dedicated QA. Is this for us?',
    a: 'Yes — and you\'re exactly who this is built for. Teams under 20 engineers shipping mobile apps fast, without a dedicated QA hire. The teams with the most to gain from automated regression coverage are the ones who can\'t afford to staff it manually.',
  },
  {
    q: 'What does pricing look like?',
    a: 'Pricing details are coming closer to launch. Join the waitlist to be notified first — early access members get priority.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          Common Questions
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight">
          Answered straight.
        </h2>

        <motion.dl
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border mt-16"
        >
          {faqs.map((faq) => (
            <motion.div
              key={faq.q}
              variants={revealVariants}
              className="bg-surface p-10 group hover:bg-surface2 transition-colors"
            >
              <dt className="mb-3">
                <span className="font-mono text-[11px] text-green tracking-wider">Q — </span>
                <span className="font-bold text-[17px] tracking-tight">
                  {faq.q}
                </span>
              </dt>
              <dd className="text-textMuted text-[15px] leading-relaxed">{faq.a}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
