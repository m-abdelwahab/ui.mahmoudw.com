import * as React from 'react'
import { ChevronDownIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/ui/accordion'
import { Badge } from '#/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '#/components/ui/collapsible'
import { Separator } from '#/components/ui/separator'

const FAQ = [
  {
    value: 'tokens',
    question: 'What is a role token?',
    answer:
      'A named value that resolves per theme. A control is always “control fill”, and the theme decides which grey that is in light or dark.',
  },
  {
    value: 'radius',
    question: 'Why does radius follow object size?',
    answer:
      'Actions get a corner that follows their height; containers take a scale value. Nothing is fully rounded, so a 24px button and a 12px chip share one family resemblance.',
  },
  {
    value: 'motion',
    question: 'How do panels animate?',
    answer:
      'Menus pop in at 90ms from the trigger origin; dialogs scale from .95. Exit is slightly slower, and every duration collapses to zero under reduced motion.',
  },
  {
    value: 'review',
    question: 'What does a theme review check?',
    answer:
      'Contrast in both themes, that every corner and colour resolves to a role token, and that no component contract changed while the values did.',
  },
]

export default function DisclosureDemo() {
  const [open, setOpen] = React.useState<string[]>(['tokens'])
  const [advanced, setAdvanced] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <Accordion value={open} onValueChange={(next) => setOpen(next as string[])}>
        {FAQ.map((item, index) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>
              <span className="flex items-center gap-2 text-left">
                <span className="text-2xs text-fg-4 tabular-nums">0{index + 1}</span>
                {item.question}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-xs leading-5 text-fg-3">{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Separator />

      <Collapsible open={advanced} onOpenChange={setAdvanced}>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="w-full justify-between" />}>
          <span className="flex items-center gap-2">
            Advanced theme options
            <Badge variant="outline" size="sm">3</Badge>
          </span>
          <ChevronDownIcon
            className={advanced ? 'size-3.5 rotate-180 transition-transform duration-quick' : 'size-3.5 transition-transform duration-quick'}
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mt-2 flex flex-col gap-1.5 rounded-md border-[0.5px] border-line-chip p-2 text-xs text-fg-3">
            <p>Base radius 10 · action corners follow height · chips follow height.</p>
            <p>Gray: slate · Accent: indigo · Primary: blue.</p>
            <p>Export writes only role variables; component classes never change.</p>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <p className="text-xs text-fg-3" role="status">
        {open.length} section{open.length === 1 ? '' : 's'} open · advanced is{' '}
        {advanced ? 'expanded' : 'collapsed'}. Height animates on the quick duration.
      </p>
    </div>
  )
}
