'use client'

import { cn } from '@/lib/utils'

type Props = React.HTMLAttributes<HTMLSpanElement> & { tone?: 'default' | 'success' | 'warning' | 'error' }
export default function Badge({ className, tone = 'default', ...props }: Props) {
  const tones = {
    default: 'bg-primary-50 text-ink border border-primary-200',
    success: 'bg-green-50 text-green-800 border border-green-200',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200',
    error: 'bg-rose-50 text-rose-800 border border-rose-200',
  } as const
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone], className)} {...props} />
}
