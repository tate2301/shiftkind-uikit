'use client'

type Props = { label: string; value: string; delta?: { value: string; positive?: boolean } }
export default function Stat({ label, value, delta }: Props) {
  return (
    <div className="rounded-lg border border-border bg-bg p-4">
      <div className="text-sm text-ink/70">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
      {delta && <div className={`mt-1 text-xs ${delta.positive ? 'text-success' : 'text-error'}`}>{delta.positive ? '▲' : '▼'} {delta.value} vs last period</div>}
    </div>
  )
}
