'use client'

import { useState } from 'react'
import { submitEmail } from '@/lib/supabase'

interface EmailFormProps {
  source: 'hero' | 'mid' | 'final'
  ctaLabel: string
  note?: string
  align?: 'left' | 'center'
}

type FormState = 'idle' | 'loading' | 'success' | 'error' | 'duplicate'

export default function EmailForm({ source, ctaLabel, note, align = 'center' }: EmailFormProps) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      setState('error')
      return
    }
    setState('loading')
    const result = await submitEmail(email, source)
    if (result.ok) {
      setState('success')
    } else if (result.alreadyExists) {
      setState('duplicate')
    } else {
      setErrorMsg(result.message)
      setState('error')
    }
  }

  const alignClass = align === 'left' ? 'items-start' : 'items-center'

  if (state === 'success') {
    return (
      <div className={`flex flex-col ${alignClass}`}>
        <div className="bg-green-dim border border-green/30 text-green font-mono text-sm px-6 py-4">
          ✓  You&apos;re on the list. We&apos;ll reach out before launch.
        </div>
      </div>
    )
  }

  if (state === 'duplicate') {
    return (
      <div className={`flex flex-col ${alignClass}`}>
        <div className="bg-green-dim border border-green/30 text-green font-mono text-sm px-6 py-4">
          ✓  You&apos;re already on the list — we&apos;ll reach out before launch.
        </div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col ${alignClass} w-full`}>
      <form onSubmit={handleSubmit} className="w-full">
        <div className={`border border-border2 bg-surface flex focus-within:border-green transition-colors flex-col sm:flex-row`}>
          <label htmlFor={`email-input-${source}`} className="sr-only">
            Work email address
          </label>
          <input
            id={`email-input-${source}`}
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setState('idle') }}
            placeholder="you@company.com"
            disabled={state === 'loading'}
            className="flex-1 bg-transparent outline-none text-textPrimary placeholder:text-textFaint px-4 py-3.5 text-[15px]"
          />
          <button
            type="submit"
            disabled={state === 'loading'}
            className="bg-green text-black font-bold text-sm px-6 py-3.5 whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {state === 'loading' ? 'Joining...' : ctaLabel}
          </button>
        </div>
      </form>
      {note && (
        <p className="font-mono text-[11px] text-textFaint mt-2.5 tracking-wide">
          {note}
        </p>
      )}
      {state === 'error' && (
        <p className="font-mono text-[11px] text-red mt-2">
          {errorMsg}
        </p>
      )}
    </div>
  )
}
