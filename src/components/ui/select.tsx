'use client'

import { Listbox, Transition } from '@headlessui/react'
import { Fragment, useState } from 'react'

type Props = { label?: string; options: string[]; value?: string; onChange?: (v: string) => void }

export default function Select({ label, options, value, onChange }: Props) {
  const [internal, setInternal] = useState(options[0])
  const val = value ?? internal
  const handle = (v: string) => { setInternal(v); onChange?.(v) }
  return (
    <div className="grid gap-1">
      {label && <span className="text-sm text-ink/80">{label}</span>}
      <Listbox value={val} onChange={handle}>
        <div className="relative">
          <Listbox.Button className="relative w-full cursor-default rounded-md border border-border bg-bg py-2 pl-3 pr-10 text-left shadow-sm focus:outline-none focus:ring-1 focus:ring-primary text-sm">
            <span className="block truncate">{val}</span>
          </Listbox.Button>
          <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
            <Listbox.Options className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-md bg-bg py-1 text-sm shadow-md border border-border">
              {options.map((opt) => (
                <Listbox.Option key={opt} className="relative cursor-default select-none py-2 pl-3 pr-4 text-ink/90 hover:bg-muted" value={opt}>
                  {opt}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  )
}
