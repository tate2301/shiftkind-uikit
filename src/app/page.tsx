import Link from 'next/link'
import Button from '@/components/ui/button'
import Card from '@/components/ui/card'
import Accordion from '@/components/ui/accordion'
import Badge from '@/components/ui/badge'

export default function Landing() {
  return (
    <div className="bg-bg">
      <section className="container-tight py-16 md:py-24">
        <div className="grid gap-6 max-w-3xl">
          <Badge>New</Badge>
          <h1 className="font-[var(--font-display)] text-5xl md:text-6xl font-extrabold tracking-tight">
            Compliance‑first staffing for health & social care.
          </h1>
          <p className="text-lg text-ink/80">
            ShiftKind helps providers fill short‑notice shifts with fully‑vetted staff — and keeps every placement audit‑ready.
            Carers manage documents and book work in one app. NHS‑ready controls enforce price caps and bank‑first rules.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/ui"><Button intent="primary" className="h-11 px-6">Explore the UI kit</Button></Link>
            <Link href="#features"><Button variant="outline" className="h-11 px-6">See features</Button></Link>
          </div>
          <div className="flex items-center gap-6 pt-2 text-sm text-ink/60">
            <div>✓ Instant audit packs</div>
            <div>✓ Cap guardrails (NHS)</div>
            <div>✓ Weekly & instant pay</div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/50">
        <div className="container-tight py-10 grid md:grid-cols-4 gap-6 text-center">
          {['Elysium','Cygnet','Care‑Home Group','Private Hospital'].map((n, i) => (
            <div key={i} className="rounded-md border border-border bg-bg py-8 text-ink/70">Logo {i+1}</div>
          ))}
        </div>
      </section>

      <section id="features" className="container-tight py-16 grid md:grid-cols-3 gap-6">
        <Card title="Compliance Wallet" subtitle="Docs that stay valid">
          <p>Identity, RTW, DBS, references, training, and OH — tracked with expiry alerts and on‑shift blocking.</p>
        </Card>
        <Card title="Shift Marketplace" subtitle="Book in minutes">
          <p>Managers post shifts; vetted workers accept instantly. Digital timesheets, approvals, and payroll.</p>
        </Card>
        <Card title="NHS‑ready controls" subtitle="Price caps & bank‑first">
          <p>Built‑in cap guardrails and bank‑first logic so trusts stay compliant while reducing agency spend.</p>
        </Card>
      </section>

      <section className="container-tight py-10 grid md:grid-cols-2 gap-6 items-center">
        <div className="rounded-lg border border-border bg-bg p-6">
          <h3 className="text-xl font-semibold">Why ShiftKind</h3>
          <ul className="mt-3 space-y-2 text-ink/80">
            <li>• Compliance by design (NHS standards mirrored)</li>
            <li>• Strong worker UX keeps vetted carers engaged</li>
            <li>• Integrates with rostering via import/export</li>
            <li>• Weekly & instant pay options</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-bg p-6">
          <h3 className="text-xl font-semibold">FAQ</h3>
          <Accordion items={[
            { title: 'Do you enforce NHS caps?', content: 'Yes, our cap guardrails block above‑cap postings.' },
            { title: 'Who pays workers?', content: 'We run weekly payroll; invoice finance bridges cashflow.' },
            { title: 'How do audits work?', content: 'Download audit packs (NHS checks, DBS, training) in one click.' },
          ]} />
        </div>
      </section>

      <section className="container-tight py-16 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight">Ready to see it in action?</h2>
        <p className="mt-2 text-ink/80">Open the component gallery, then tailor tokens to your product.</p>
        <div className="mt-6">
          <Link href="/ui"><Button intent="primary" className="h-11 px-6">Open UI components</Button></Link>
        </div>
      </section>
    </div>
  )
}
