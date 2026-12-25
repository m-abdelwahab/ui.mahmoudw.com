import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Label } from '#/components/ui/label'
import { RadioGroup, RadioGroupItem } from '#/components/ui/radio-group'
import { Separator } from '#/components/ui/separator'

const PLANS = [
  { value: 'starter', name: 'Starter', price: '$8', hint: 'For one person and a few projects.' },
  { value: 'team', name: 'Team', price: '$14', hint: 'Shared cycles, labels and reviews.' },
  { value: 'scale', name: 'Scale', price: '$26', hint: 'SAML, audit log and priority support.' },
]

export default function RadioDemo() {
  const [plan, setPlan] = React.useState('team')
  const [cadence, setCadence] = React.useState('monthly')

  return (
    <div className="flex flex-col gap-3">
      <RadioGroup
        aria-label="Plan"
        value={plan}
        onValueChange={(next) => setPlan(String(next))}
        className="flex flex-col gap-1.5"
      >
        {PLANS.map((item) => (
          <label
            key={item.value}
            className="flex cursor-pointer items-start gap-2 rounded-md border-[0.5px] border-line-chip p-2.5 hover:bg-row-hover"
          >
            <RadioGroupItem value={item.value} id={`plan-${item.value}`} className="mt-0.5" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5">
                <Label htmlFor={`plan-${item.value}`}>{item.name}</Label>
                {item.value === 'team' ? (
                  <Badge variant="secondary" size="sm">Popular</Badge>
                ) : null}
                <span className="ml-auto text-xs font-medium text-fg-1 tabular-nums">
                  {item.price}
                </span>
              </span>
              <span className="mt-0.5 block text-2xs text-fg-3">{item.hint}</span>
            </span>
          </label>
        ))}
      </RadioGroup>

      <Separator />

      <RadioGroup
        aria-label="Billing cadence"
        value={cadence}
        onValueChange={(next) => setCadence(String(next))}
        className="flex items-center gap-4"
      >
        <span className="flex items-center gap-1.5 text-xs text-fg-2">
          <RadioGroupItem value="monthly" id="cadence-monthly" />
          <Label htmlFor="cadence-monthly">Monthly</Label>
        </span>
        <span className="flex items-center gap-1.5 text-xs text-fg-2">
          <RadioGroupItem value="yearly" id="cadence-yearly" />
          <Label htmlFor="cadence-yearly">Yearly · save 20%</Label>
        </span>
        <span className="flex items-center gap-1.5 text-xs text-fg-4">
          <RadioGroupItem value="invoice" id="cadence-invoice" disabled />
          <Label htmlFor="cadence-invoice">Invoice (Scale only)</Label>
        </span>
      </RadioGroup>

      <p className="text-xs text-fg-3" role="status">
        {PLANS.find((item) => item.value === plan)?.name} · billed {cadence}. The
        selected dot fills the edge; radios and their indicator stay fully round
        in every preset (allowed exception). Arrow keys move within a group.
      </p>
    </div>
  )
}
