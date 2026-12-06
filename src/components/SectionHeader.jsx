export default function SectionHeader({ tag, title, children }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-sm text-accent-2">// {tag}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-ink-300">{children}</p>}
    </div>
  )
}
