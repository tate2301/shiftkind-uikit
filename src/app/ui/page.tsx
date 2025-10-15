'use client'

import { useState } from 'react'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import Textarea from '@/components/ui/textarea'
import Select from '@/components/ui/select'
import Checkbox from '@/components/ui/checkbox'
import RadioGroup from '@/components/ui/radio-group'
import Switch from '@/components/ui/switch'
import Badge from '@/components/ui/badge'
import Card from '@/components/ui/card'
import Tabs from '@/components/ui/tabs'
import Modal from '@/components/ui/modal'
import Tooltip from '@/components/ui/tooltip'
import Dropdown from '@/components/ui/dropdown'
import Accordion from '@/components/ui/accordion'
import Breadcrumb from '@/components/ui/breadcrumb'
import Progress from '@/components/ui/progress'
import Skeleton from '@/components/ui/skeleton'
import Pagination from '@/components/ui/pagination'
import Avatar from '@/components/ui/avatar'
import Alert from '@/components/ui/alert'
import Stepper from '@/components/ui/stepper'
import Upload from '@/components/ui/upload'
import Stat from '@/components/ui/stat'
import EmptyState from '@/components/ui/empty-state'
import { toast } from 'sonner'
import TableDemo from '@/components/ui/table-demo'
import ThemeToggle from '@/components/site/theme-toggle'

export default function UIShowcase() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(1)

  return (
    <div className="container-tight py-10 space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">UI Components</h1>
          <p className="text-ink/70">Accessible, minimal components built with Tailwind.</p>
        </div>
        <ThemeToggle />
      </div>

      <section className="grid md:grid-cols-2 gap-6">
        <Card title="Buttons" subtitle="Variants & sizes">
          <div className="flex flex-wrap gap-3">
            <Button intent="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Tooltip content="Icon button">
              <Button size="icon" aria-label="icon button">★</Button>
            </Tooltip>
          </div>
        </Card>
        <Card title="Inputs" subtitle="Fields">
          <div className="grid gap-3">
            <Input label="Name" placeholder="Ada Lovelace" />
            <Textarea label="Notes" placeholder="Leave a note..." />
            <Select label="Role" options={['HCA', 'Support Worker', 'RGN']} />
          </div>
        </Card>
        <Card title="Controls" subtitle="Checkbox, radio, switch, dropdown">
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox label="I agree" />
            <RadioGroup name="role" options={['HCA','Support','RGN']} />
            <Switch label="Enabled" />
            <Dropdown label="Actions" items={[{label:'Edit'},{label:'Duplicate'},{label:'Delete', danger:true}]} />
          </div>
        </Card>
        <Card title="Badges & Tabs & Breadcrumbs" subtitle="Status and nav">
          <div className="flex items-center gap-2 mb-4">
            <Badge>New</Badge>
            <Badge tone="success">Valid</Badge>
            <Badge tone="warning">Expiring</Badge>
            <Badge tone="error">Blocked</Badge>
          </div>
          <Breadcrumb items={[{label:'Home',href:'/'},{label:'UI',href:'/ui'},{label:'Components'}]} />
          <div className="mt-4">
            <Tabs tabs={['Overview','Compliance','Shifts']} />
          </div>
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card title="Modal & Toasts" subtitle="Feedback">
          <div className="flex gap-3">
            <Button onClick={() => setOpen(true)}>Open modal</Button>
            <Button variant="outline" onClick={() => toast.success('Saved successfully')}>Show toast</Button>
          </div>
          <Modal open={open} onClose={() => setOpen(false)} title="Example modal">
            <p className="text-ink/80">This is a minimal, accessible modal window.</p>
          </Modal>
        </Card>
        <Card title="Progress & Skeleton" subtitle="Data loading">
          <div className="space-y-3">
            <Progress value={62} />
            <div className="flex items-center gap-3">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card title="Pagination & Stepper" subtitle="Navigation patterns">
          <div className="flex items-center gap-6">
            <Pagination page={page} totalPages={9} onChange={setPage} />
            <Stepper steps={[{label:'Onboard'},{label:'Verify'},{label:'Ready'}]} current={1} />
          </div>
        </Card>
        <Card title="Avatar & Alert" subtitle="Identity and messaging">
          <div className="flex items-center gap-4">
            <Avatar name="Alex Okoye" />
            <Alert title="Heads up!" tone="warning">Training expires soon; please renew within 7 days.</Alert>
          </div>
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card title="Accordion (FAQ)" subtitle="Disclosure pattern">
          <Accordion items={[
            {title:'What documents are required?', content:'Identity, Right‑to‑Work, DBS, references, training, and OH.'},
            {title:'How do I get paid?', content:'Weekly pay by default; instant pay available.'},
            {title:'Do you support NHS caps?', content:'Yes — cap guardrails are built into the platform.'},
          ]} />
        </Card>
        <Card title="Upload" subtitle="Drag & drop">
          <Upload onFiles={(files) => toast.message(`${files.length} file(s) selected`)} />
        </Card>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Stat label="Fill rate" value="93%" delta={{value:'2.1%', positive:true}} />
        <Stat label="Time‑to‑fill" value="1h 48m" delta={{value:'‑12m', positive:true}} />
        <Stat label="Within‑cap (NHS)" value="100%" />
      </section>

      <section>
        <Card title="Table" subtitle="Basic table">
          <TableDemo />
        </Card>
      </section>

      <section>
        <Card title="Empty State" subtitle="Prompt action">
          <EmptyState action={<Button intent="primary">Create your first shift</Button>} />
        </Card>
      </section>
    </div>
  )
}
