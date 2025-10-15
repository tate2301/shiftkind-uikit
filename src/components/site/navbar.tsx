'use client'

import Link from 'next/link'
import ThemeToggle from './theme-toggle'
import Dropdown from '@/components/ui/dropdown'

export default function Navbar() {
  return (
    <header className="border-b border-border bg-bg/80 backdrop-blur">
      <div className="container-tight h-14 flex items-center justify-between">
        <Link href="/" className="font-extrabold tracking-tight text-lg">
          ShiftKind
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/ui" className="text-ink/80 hover:text-ink">UI</Link>
          <Dropdown label="More" items={[{label:'Docs',href:'#'},{label:'GitHub',href:'#'}]} align="end" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
