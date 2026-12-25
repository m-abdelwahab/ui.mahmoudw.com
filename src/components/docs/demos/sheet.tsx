import * as React from 'react'
import { PanelRightIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#/components/ui/sheet'
import { StatusIcon } from '#/components/app/status-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import { PriorityIcon } from '#/components/app/priority-icon'
import { Separator } from '#/components/ui/separator'
import { mockIssues } from '#/demo/issues'

const issue = mockIssues[0]

export default function SheetDemo() {
  const [open, setOpen] = React.useState(false)
  const [note, setNote] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="outline" size="sm" />}>
          <PanelRightIcon /> Open issue sheet
        </SheetTrigger>
        <SheetContent side="right" className="w-[360px] sm:max-w-[360px]">
          <SheetHeader>
            <div className="flex items-center gap-2">
              <StatusIcon status={issue.status} />
              <IdentifierText>{issue.identifier}</IdentifierText>
              <PriorityIcon priority={issue.priority} />
              <Badge variant="secondary" size="sm" className="ml-auto">In cycle</Badge>
            </div>
            <SheetTitle>{issue.title}</SheetTitle>
            <SheetDescription>
              Keep the token table and the two intensity steps in one place, then
              close the issue with the audit attached.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-3 px-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md border-[0.5px] border-line-chip p-2">
                <span className="block text-2xs text-fg-3">Assignee</span>
                <span className="mt-1 flex items-center gap-1.5 text-fg-2">
                  <Avatar className="size-4">
                    <AvatarFallback className="text-[8px]">
                      {issue.assignee?.initials}
                    </AvatarFallback>
                  </Avatar>
                  {issue.assignee?.name}
                </span>
              </div>
              <div className="rounded-md border-[0.5px] border-line-chip p-2">
                <span className="block text-2xs text-fg-3">Due</span>
                <span className="mt-1 block text-fg-2 tabular-nums">{issue.dueDate}</span>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-fg-1">Activity</span>
              {[
                'Ana attached the contrast report',
                'Leo checked the dark table',
                'Mia created the issue',
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-xs text-fg-3">
                  <span className="size-1.5 rounded-dot bg-fg-4" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <SheetFooter>
            <Button variant="secondary" onClick={() => setNote('Added to the cycle.')}>
              Add to cycle
            </Button>
            <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2 text-xs text-fg-3">
        Edge-attached sheet: full height, flush corners, a 0.5px leading hairline
        and the same scrim as a dialog.
      </div>

      <p className="text-xs text-fg-3" role="status">
        {note ?? 'Open the sheet to see the issue summary, properties and footer actions.'}
      </p>
    </div>
  )
}
