'use client'

import { Disclosure } from '@headlessui/react'

type Item = { title: string; content: React.ReactNode }
export default function Accordion({ items }: { items: Item[] }) {
  return (
    <div className="divide-y divide-border rounded-md border border-border">
      {items.map((it, i) => (
        <Disclosure key={i}>
          {({ open }) => (
            <div className="p-3">
              <Disclosure.Button className="flex w-full items-center justify-between text-left">
                <span className="font-medium">{it.title}</span>
                <span className={`transition ${open ? 'rotate-180' : ''}`}>⌄</span>
              </Disclosure.Button>
              <Disclosure.Panel className="pt-2 text-sm text-ink/80">{it.content}</Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  )
}
