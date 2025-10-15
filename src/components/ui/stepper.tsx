'use client'

type Step = { label: string }
export default function Stepper({ steps, current = 0 }: { steps: Step[]; current?: number }) {
  return (
    <ol className="flex items-center gap-4">
      {steps.map((s, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${i <= current ? 'bg-primary text-white' : 'bg-muted text-ink/60'}`}>{i+1}</span>
          <span className={`text-sm ${i <= current ? 'text-ink' : 'text-ink/60'}`}>{s.label}</span>
          {i < steps.length - 1 && <span className="mx-2 h-px w-8 bg-border" />}
        </li>
      ))}
    </ol>
  )
}
