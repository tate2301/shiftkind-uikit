'use client'

type Props = { name: string; options: string[]; defaultValue?: string }

export default function RadioGroup({ name, options, defaultValue }: Props) {
  return (
    <div className="flex gap-4">
      {options.map((opt) => (
        <label key={opt} className="inline-flex items-center gap-2">
          <input type="radio" name={name} value={opt} defaultChecked={opt === defaultValue} className="h-4 w-4 border-border text-primary focus:ring-primary" />
          <span className="text-sm text-ink/80">{opt}</span>
        </label>
      ))}
    </div>
  )
}
