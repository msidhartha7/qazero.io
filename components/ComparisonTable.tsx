'use client'

import { motion, type Variants } from 'framer-motion'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const rows = [
  { label: 'Test code to write',   manual: 'Human',     scripted: 'Human',   aiGen: 'AI',      swarm: 'None' },
  { label: 'Happy path bugs',      manual: '✓',          scripted: '✓',        aiGen: '✓',        swarm: '✓' },
  { label: 'Real-user bugs',       manual: 'Sometimes',  scripted: '✗',        aiGen: '✗',        swarm: '✓' },
  { label: 'Self-heals on change', manual: '✗',          scripted: '✗',        aiGen: 'Partial',  swarm: '✓' },
  { label: 'Feels like a user',    manual: '✓',          scripted: '✗',        aiGen: '✗',        swarm: '✓' },
  { label: 'Maintenance required', manual: 'High',       scripted: 'High',    aiGen: 'Medium',   swarm: 'None' },
  { label: 'Runs in CI/CD',        manual: '—',          scripted: '✓',        aiGen: '✓',        swarm: '✓' },
]

function Cell({ value, isSwarm = false }: { value: string; isSwarm?: boolean }) {
  const isGood = value === '✓' || value === 'None'
  const isBad = value === '✗' || value === 'High'
  const isWarm = value === 'Sometimes' || value === 'Partial' || value === 'Medium'

  let cls = 'font-mono text-[12.5px] px-5 py-3.5 text-center'
  if (isSwarm) {
    cls += ' bg-green/5'
    cls += isGood ? ' text-green font-bold' : isBad ? ' text-red' : isWarm ? ' text-amber' : ' text-textMuted'
  } else {
    cls += isGood ? ' text-green' : isBad ? ' text-red' : isWarm ? ' text-amber' : ' text-textMuted'
  }

  return <td className={cls}>{value}</td>
}

export default function ComparisonTable() {
  return (
    <section id="compare" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-7">
        <p className="font-mono text-[11px] text-textFaint tracking-widest uppercase mb-5">
          Compare
        </p>
        <h2 className="font-extrabold text-[clamp(26px,3.5vw,42px)] tracking-tight leading-tight mb-14">
          Scripted tests find scripted bugs.
        </h2>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse bg-surface border border-border">
            <thead>
              <tr className="bg-surface2 border-b border-border">
                <th className="text-left font-mono text-[11px] text-textFaint tracking-widest uppercase px-5 py-3.5 w-48" />
                <th className="font-mono text-[11px] text-textFaint tracking-widest uppercase px-5 py-3.5 text-center">
                  Manual QA
                </th>
                <th className="font-mono text-[11px] text-textFaint tracking-widest uppercase px-5 py-3.5 text-center">
                  Scripted auto
                </th>
                <th className="font-mono text-[11px] text-textFaint tracking-widest uppercase px-5 py-3.5 text-center">
                  AI test gen
                </th>
                <th className="font-mono text-[11px] text-green tracking-widest uppercase px-5 py-3.5 text-center bg-green/5 border-l border-green/20">
                  QA Zero Swarm
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={`border-b border-border last:border-b-0 ${i % 2 === 0 ? 'bg-surface' : 'bg-surface2'}`}
                >
                  <td className="font-mono text-[12px] text-textMuted px-5 py-3.5">{row.label}</td>
                  <Cell value={row.manual} />
                  <Cell value={row.scripted} />
                  <Cell value={row.aiGen} />
                  <Cell value={row.swarm} isSwarm />
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
