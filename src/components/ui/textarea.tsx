'use client'

import React from 'react'
import { cn } from '@/lib/utils'

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }

export default function Textarea({ label, className, rows = 4, ...props }: Props) {
  return (
    <label className="grid gap-1">
      {label && <span className="text-sm text-ink/80">{label}</span>}
      <textarea rows={rows} className={cn('rounded-md border border-border bg-bg px-3 py-2 text-sm shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary', className)} {...props} />
    </label>
  )
}
