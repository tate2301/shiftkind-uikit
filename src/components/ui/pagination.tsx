'use client'

type Props = { page: number; totalPages: number; onChange: (page: number) => void }
export default function Pagination({ page, totalPages, onChange }: Props) {
  const prev = () => onChange(Math.max(1, page - 1))
  const next = () => onChange(Math.min(totalPages, page + 1))
  const disabled = (cond: boolean) => cond ? 'opacity-50 pointer-events-none' : ''
  return (
    <div className="inline-flex items-center gap-2">
      <button className={`rounded-md border border-border px-3 py-2 text-sm ${disabled(page === 1)}`} onClick={prev}>Previous</button>
      <span className="text-sm text-ink/70">Page {page} of {totalPages}</span>
      <button className={`rounded-md border border-border px-3 py-2 text-sm ${disabled(page === totalPages)}`} onClick={next}>Next</button>
    </div>
  )
}
