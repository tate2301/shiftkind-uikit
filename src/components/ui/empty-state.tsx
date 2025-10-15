'use client'

export default function EmptyState({ title = 'Nothing here yet', subtitle = 'Get started by creating your first item.', action }: { title?: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-bg p-10 text-center">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-1 text-ink/70">{subtitle}</div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
