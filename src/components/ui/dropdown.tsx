'use client'

import { Menu, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { cn } from '@/lib/utils'

type Item = { label: string; onSelect?: () => void; href?: string; danger?: boolean }
export default function Dropdown({ label = 'Menu', items, align = 'start' }: { label?: React.ReactNode; items: Item[]; align?: 'start' | 'end' }) {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="inline-flex items-center rounded-md border border-border bg-bg px-3 py-2 text-sm hover:bg-muted">
          {label}
        </Menu.Button>
      </div>
      <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95" enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75" leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
        <Menu.Items className={cn('absolute z-30 mt-2 w-44 origin-top-left rounded-md border border-border bg-bg p-1 text-sm shadow-md focus:outline-none', align === 'end' && 'right-0 origin-top-right')}>
          {items.map((it, i) => (
            <Menu.Item key={i}>
              {({ active }) => (
                <a href={it.href || '#'} onClick={(e) => { if (!it.href) e.preventDefault(); it.onSelect?.() }} className={cn('block rounded-sm px-3 py-2', it.danger ? 'text-error' : 'text-ink/90', active && 'bg-muted')}>
                  {it.label}
                </a>
              )}
            </Menu.Item>
          ))}
        </Menu.Items>
      </Transition>
    </Menu>
  )
}
