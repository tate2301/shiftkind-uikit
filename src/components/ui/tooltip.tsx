'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

type Props = { content: React.ReactNode; children: React.ReactNode; side?: 'top' | 'bottom' | 'left' | 'right' }
export default function Tooltip({ content, children, side = 'top' }: Props) {
  const [open, setOpen] = React.useState(false)
  return (
    <span className="relative inline-flex group" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      <span role="tooltip" className={cn('pointer-events-none absolute z-40 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-white shadow-sm group-hover:block', open ? 'block' : 'hidden', side === 'top' && 'bottom-full left-1/2 -translate-x-1/2 mb-2', side === 'bottom' && 'top-full left-1/2 -translate-x-1/2 mt-2', side === 'left' && 'right-full top-1/2 -translate-y-1/2 mr-2', side === 'right' && 'left-full top-1/2 -translate-y-1/2 ml-2')}>
        {content}
      </span>
    </span>
  )
}
