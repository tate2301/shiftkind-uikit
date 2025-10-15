'use client'

import { Switch as HSwitch } from '@headlessui/react'
import { useState } from 'react'

type Props = { label?: string; defaultChecked?: boolean; onChange?: (v: boolean) => void }

export default function Switch({ label, defaultChecked, onChange }: Props) {
  const [enabled, setEnabled] = useState(!!defaultChecked)
  return (
    <div className="flex items-center gap-3">
      <HSwitch checked={enabled} onChange={(v) => { setEnabled(v); onChange?.(v) }} className={`${enabled ? 'bg-primary' : 'bg-muted'} relative inline-flex h-6 w-11 items-center rounded-full transition`}>
        <span className={`${enabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition`} />
      </HSwitch>
      {label && <span className="text-sm text-ink/80">{label}</span>}
    </div>
  )
}
