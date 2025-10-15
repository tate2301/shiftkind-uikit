'use client'

import * as React from 'react'

type Props = { onFiles?: (files: FileList) => void; label?: string }
export default function Upload({ onFiles, label = 'Upload files' }: Props) {
  const [drag, setDrag] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDrag(false)
    if (e.dataTransfer.files?.length) onFiles?.(e.dataTransfer.files)
  }

  return (
    <div className={`rounded-md border border-dashed p-6 text-center ${drag ? 'bg-muted' : 'bg-bg'}`}
         onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={onDrop} role="region" aria-label="File uploader">
      <p className="text-sm text-ink/70">{label}</p>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button className="rounded-md border border-border bg-bg px-3 py-2 text-sm hover:bg-muted" onClick={() => inputRef.current?.click()}>Choose files</button>
        <span className="text-xs text-ink/60">or drag & drop</span>
      </div>
      <input ref={inputRef} type="file" className="hidden" multiple onChange={(e) => e.target.files && onFiles?.(e.target.files)} />
    </div>
  )
}
