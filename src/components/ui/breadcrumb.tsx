'use client'

import Link from 'next/link'

type Crumb = { label: string; href?: string }
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="text-sm text-ink/70" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {c.href ? <Link href={c.href} className="hover:text-ink">{c.label}</Link> : <span>{c.label}</span>}
            {i < items.length - 1 && <span className="text-ink/40">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
