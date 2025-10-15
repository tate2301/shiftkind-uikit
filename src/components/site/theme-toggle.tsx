'use client'

import { useTheme } from './theme-provider'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-2 text-sm hover:bg-muted transition"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <span className="inline-block h-3 w-3 rounded-full bg-ink/70" />
      {theme === 'dark' ? 'Dark' : 'Light'}
    </button>
  )
}
