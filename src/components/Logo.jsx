export default function Logo({ className = '' }) {
  return (
    <a href="#inicio" className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-ink-800" />
        <path
          d="M38 14v24a10 10 0 0 1-20 0"
          fill="none"
          className="stroke-accent"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="46" cy="14" r="4" className="fill-accent" />
      </svg>
      <span className="text-lg font-semibold tracking-tight">
        Jursa<span className="text-ink-300"> Technologies</span>
      </span>
    </a>
  )
}
