export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-tight h-16 flex items-center justify-between text-sm text-ink/70">
        <p>© {new Date().getFullYear()} ShiftKind</p>
        <p>Built with Next.js 15 & Tailwind</p>
      </div>
    </footer>
  )
}
