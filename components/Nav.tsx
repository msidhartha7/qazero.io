'use client'

import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-lg' : ''}`}>
      <div className="max-w-5xl mx-auto px-7 h-14 flex items-center justify-between">
        <a href="#" className="font-extrabold text-[19px] tracking-tight text-textPrimary">
          QA Zer<span className="text-green">o.</span>
        </a>
        <div className="flex items-center gap-7">
          <div className="hidden md:flex items-center gap-7">
            <a href="#how-it-works" className="font-mono text-xs text-textMuted tracking-wider uppercase hover:text-textPrimary transition">
              How it works
            </a>
            <a href="#faq" className="font-mono text-xs text-textMuted tracking-wider uppercase hover:text-textPrimary transition">
              FAQ
            </a>
          </div>
          <a
            href="#final-cta"
            className="bg-green text-black font-mono text-xs px-5 py-2.5 hover:opacity-85 transition-opacity md:ml-3 md:border-l md:border-border md:pl-10"
          >
            Join Waitlist
          </a>
        </div>
      </div>
    </nav>
  )
}
