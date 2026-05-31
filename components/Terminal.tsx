'use client'

import { useEffect, useRef, useState } from 'react'

type Status = 'ok' | 'warn' | 'error'

interface Entry {
  agent: string
  action: string
  status: Status
  detail: string
}

const ENTRIES: Entry[] = [
  { agent: 'Sarah', action: 'tapped "Confirm Order" via Apple Pay', status: 'ok', detail: '2.1s' },
  { agent: 'Rohan', action: 'reached onboarding step 4', status: 'warn', detail: 'stuck — no response after 8s' },
  { agent: 'Maria', action: 'entered "🦄🦄" in Last Name field', status: 'error', detail: 'unhandled exception · crash' },
  { agent: 'Dev', action: 'navigated back during payment flow', status: 'ok', detail: '3.4s' },
]

const icon: Record<Status, string> = { ok: '✓', warn: '⚠', error: '✗' }
const textColor: Record<Status, string> = { ok: 'text-green', warn: 'text-amber', error: 'text-red' }
const rowBg: Record<Status, string> = { ok: '', warn: 'bg-amber/5', error: 'bg-red/5' }

export default function AgentFeed() {
  const [shown, setShown] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const visible = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idx = useRef(0)

  useEffect(() => {
    const tick = () => {
      if (!visible.current) return
      idx.current++
      setShown(idx.current)
      if (idx.current < ENTRIES.length) {
        timer.current = setTimeout(tick, 2700)
      } else {
        timer.current = setTimeout(() => {
          idx.current = 0
          setShown(0)
          timer.current = setTimeout(tick, 700)
        }, 4500)
      }
    }

    const observer = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting
        if (e.isIntersecting && idx.current === 0) {
          timer.current = setTimeout(tick, 500)
        } else if (!e.isIntersecting && timer.current) {
          clearTimeout(timer.current)
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) observer.observe(containerRef.current)
    return () => {
      observer.disconnect()
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="bg-surface border border-border max-w-2xl mx-auto shadow-[0_0_60px_rgba(239,68,68,0.06)]"
      role="log"
      aria-label="QA Zero agent activity feed"
      aria-live="polite"
    >
      <div className="bg-surface2 border-b border-border px-4 py-2.5 flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-red animate-pulse" />
        <span className="font-mono text-[11px] text-textFaint">
          LIVE · swarm active · 4 agents
        </span>
        <span className="ml-auto font-mono text-[10px] text-textFaint">PR #382 · feat/apple-pay-v2</span>
      </div>
      <div className="min-h-[176px]">
        {ENTRIES.map((entry, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-5 py-3.5 border-b border-border last:border-b-0 transition-all duration-500 ${rowBg[entry.status]} ${i < shown ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <span className="font-mono text-[11px] text-textFaint shrink-0">●</span>
            <span className="font-mono text-[12.5px] font-bold text-textPrimary shrink-0 w-12">{entry.agent}</span>
            <span className="font-mono text-[12px] text-textMuted flex-1 truncate">{entry.action}</span>
            <span className={`font-mono text-[13px] shrink-0 ${textColor[entry.status]} ${entry.status !== 'ok' ? 'animate-pulse' : ''}`}>
              {icon[entry.status]}
            </span>
            <span className={`font-mono text-[11px] shrink-0 text-right min-w-[130px] ${textColor[entry.status]}`}>
              {entry.detail}
            </span>
          </div>
        ))}
        {shown === 0 && (
          <div className="flex items-center justify-center h-[140px]">
            <span className="font-mono text-[11px] text-textFaint animate-pulse">Initialising swarm…</span>
          </div>
        )}
      </div>
    </div>
  )
}
