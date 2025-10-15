'use client'

type Props = { title?: string; subtitle?: string; children?: React.ReactNode; actions?: React.ReactNode }
export default function Card({ title, subtitle, children, actions }: Props) {
  return (
    <section className="rounded-lg border border-border bg-bg p-5 shadow-sm">
      {(title || subtitle || actions) && (
        <header className="mb-3 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-base font-semibold">{title}</h3>}
            {subtitle && <p className="text-sm text-ink/70">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className="text-sm">{children}</div>
    </section>
  )
}
