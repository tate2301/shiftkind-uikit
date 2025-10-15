'use client'

import Image from 'next/image'

type Props = { src?: string; name?: string; size?: number }
export default function Avatar({ src, name = 'U', size = 36 }: Props) {
  const initials = (name || 'U').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase()
  if (src) return <Image src={src} alt={name} width={size} height={size} className="rounded-full object-cover" />
  return <div style={{ width: size, height: size }} className="inline-flex items-center justify-center rounded-full bg-primary text-white text-xs font-semibold">{initials}</div>
}
