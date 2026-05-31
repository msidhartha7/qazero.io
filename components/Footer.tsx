export default function Footer() {
  return (
    <footer className="py-7 border-t border-border">
      <div className="max-w-5xl mx-auto px-7 flex flex-col md:flex-row items-center justify-between gap-2.5 md:gap-0 text-center md:text-left">
        <p className="font-mono text-[11px] text-textFaint tracking-wide">
          © 2026 QA Zero — hello@qazero.io
        </p>
        <p className="font-mono text-[11px] text-textFaint tracking-wide">
          Built for mobile teams. Not for everyone.
        </p>
      </div>
    </footer>
  )
}
