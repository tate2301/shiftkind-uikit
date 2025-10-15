'use client'

import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'

export default function Tabs({ tabs }: { tabs: string[] }) {
  return (
    <Tab.Group>
      <Tab.List className="flex gap-2 border-b border-border">
        {tabs.map((t) => (
          <Tab key={t} className={({ selected }) => cn('px-3 py-2 text-sm rounded-t-md', selected ? 'bg-muted text-ink font-medium' : 'text-ink/70 hover:text-ink')}>
            {t}
          </Tab>
        ))}
      </Tab.List>
      <Tab.Panels className="p-4 border border-t-0 border-border rounded-b-md">
        {tabs.map((t) => (<Tab.Panel key={t}><p className="text-ink/80">This is the <strong>{t}</strong> panel.</p></Tab.Panel>))}
      </Tab.Panels>
    </Tab.Group>
  )
}
