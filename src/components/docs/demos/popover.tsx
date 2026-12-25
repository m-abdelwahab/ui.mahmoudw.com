import * as React from 'react'
import { CalendarIcon, CheckIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#/components/ui/popover'
import { Separator } from '#/components/ui/separator'

const PRESETS = ['Today', 'Tomorrow', 'Next Monday', 'In two weeks']

export default function PopoverDemo() {
  const [open, setOpen] = React.useState(false)
  const [picked, setPicked] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" size="sm" />}>
          <CalendarIcon />
          {picked ?? 'Set due date'}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[264px]">
          <PopoverHeader>
            <PopoverTitle>Due date</PopoverTitle>
            <PopoverDescription>
              Picking a day keeps the issue in the active cycle.
            </PopoverDescription>
          </PopoverHeader>
          <div className="mt-2 flex flex-col gap-0.5">
            {PRESETS.map((preset) => (
              <Button
                key={preset}
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setPicked(preset)
                  setOpen(false)
                }}
              >
                {preset}
                {picked === preset ? <CheckIcon className="ml-auto size-3.5" /> : null}
              </Button>
            ))}
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between gap-2 text-xs text-fg-3">
            <span>Custom date…</span>
            <kbd className="rounded-keycap border-[0.5px] border-line-chip bg-control px-1.5 text-2xs">
              C
            </kbd>
          </div>
        </PopoverContent>
      </Popover>

      <div className="flex flex-wrap items-center gap-1.5 text-xs text-fg-3">
        <span>{picked ? `Due ${picked.toLowerCase()}` : 'No due date'}</span>
        <span aria-hidden="true">·</span>
        <span>Esc closes</span>
        <span aria-hidden="true">·</span>
        <span>focus returns to the trigger</span>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2 text-xs text-fg-3">
        Anchored panel: header, description, four preset rows and a footer hint.
        The panel keeps its trigger origin for the pop-in.
      </div>

      <p className="text-xs text-fg-3" role="status">
        {picked ? `Reminder set for ${picked.toLowerCase()}.` : 'Open the popover and choose a preset.'}
      </p>
    </div>
  )
}
