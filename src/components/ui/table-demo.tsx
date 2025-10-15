'use client'

type Row = { name: string; role: string; status: 'Valid' | 'Expiring' | 'Blocked' }
const rows: Row[] = [
  { name: 'Alex Okoye', role: 'HCA', status: 'Valid' },
  { name: 'Maria Khan', role: 'Support', status: 'Expiring' },
  { name: 'Grace Lee', role: 'RGN', status: 'Blocked' },
]
export default function TableDemo() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border border-border rounded-md overflow-hidden">
        <thead className="bg-muted/60">
          <tr className="text-left">
            <th className="px-3 py-2">Name</th>
            <th className="px-3 py-2">Role</th>
            <th className="px-3 py-2">Compliance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border/80">
              <td className="px-3 py-2">{r.name}</td>
              <td className="px-3 py-2">{r.role}</td>
              <td className="px-3 py-2">
                {r.status === 'Valid' && <span className="text-success">●</span>}
                {r.status === 'Expiring' && <span className="text-warning">●</span>}
                {r.status === 'Blocked' && <span className="text-error">●</span>}
                <span className="ml-2">{r.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
