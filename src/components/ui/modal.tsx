'use client'

import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import Button from './button'

type Props = { open: boolean; onClose: () => void; title?: string; children?: React.ReactNode }
export default function Modal({ open, onClose, title, children }: Props) {
  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child as={Fragment} enter="transition-opacity ease-out duration-150" enterFrom="opacity-0" enterTo="opacity-100" leave="transition-opacity ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-ink/50" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="transition-transform ease-out duration-150" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="transition-transform ease-in duration-100" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-bg p-6 text-left align-middle shadow-md border border-border">
                {title && <Dialog.Title className="text-lg font-semibold mb-2">{title}</Dialog.Title>}
                <div className="text-sm text-ink/80">{children}</div>
                <div className="mt-4 flex justify-end"><Button variant="outline" onClick={onClose}>Close</Button></div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
