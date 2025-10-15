'use client'

import { cn } from '@/lib/utils'
type Tone = 'info' | 'success' | 'warning' | 'error'
const styles: Record<Tone, string> = {
  info: 'bg-primary-50 border-primary-200 text-ink',
  success: 'bg-green-50 border-green-200 text-green-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  error: 'bg-rose-50 border-rose-200 text-rose-800',
}
export default function Alert({ tone = 'info', title, children }: { tone?: Tone; title?: string; children?: React.ReactNode }) {
  return (
    <div className={cn('rounded-md border p-3 text-sm', styles[tone])}>
      {title && <div className="font-medium mb-1">{title}</div>}
      {children}
    </div>
  )
}
