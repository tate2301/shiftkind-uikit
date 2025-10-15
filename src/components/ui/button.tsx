'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import React from 'react'

const buttonStyles = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      intent: { primary: 'bg-primary text-white hover:bg-primary-700' },
      variant: {
        solid: '',
        secondary: 'bg-muted text-ink hover:bg-ink/10 border border-border',
        outline: 'border border-border hover:bg-muted',
        ghost: 'hover:bg-muted',
        destructive: 'bg-error text-white hover:bg-error/90',
      },
      size: { sm: 'h-9 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-11 px-5 text-base', icon: 'h-10 w-10 p-0' },
    },
    compoundVariants: [{ intent: 'primary', variant: 'solid', className: '' }],
    defaultVariants: { intent: 'primary', variant: 'solid', size: 'md' },
  }
)

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles>

export default function Button({ className, intent, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonStyles({ intent, variant, size }), className)} {...props} />
}
