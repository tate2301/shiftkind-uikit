'use client'

import React from 'react'
import { cn } from '@/lib/utils'

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string }

export default function Input({ label, className, ...props }: Props) {
  return (
    <label className="grid gap-1">
      {label && <span className="text-sm text-ink/80">{label}</span>}
      <input
        className={cn('h-10 rounded-md border border-border bg-bg px-3 text-sm shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary', className)}
        {...props}
      />
    </label>
  )
}
