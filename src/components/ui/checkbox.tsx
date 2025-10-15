'use client'

import React, { useId } from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string }

export default function Checkbox({ label, ...props }: Props) {
  const id = useId()
  return (
    <div className="flex items-center gap-2">
      <input id={id} type="checkbox" className="h-4 w-4 rounded border border-border text-primary focus:ring-primary" {...props} />
      {label && <label htmlFor={id} className="text-sm text-ink/80">{label}</label>}
    </div>
  )
}
