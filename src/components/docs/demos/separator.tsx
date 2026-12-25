import { CircleDotIcon, ClockIcon, FileTextIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Kbd } from '#/components/ui/kbd'
import { Separator } from '#/components/ui/separator'
import { Switch } from '#/components/ui/switch'

export default function SeparatorDemo() {
  return (
    <div className="flex flex-col gap-3 text-xs text-fg-2">
      <div className="rounded-lg border-[0.5px] border-line-chip p-1.5">
        <div className="flex items-center justify-between px-2 py-1.5">
          <span>Public workspace</span>
          <Switch defaultChecked aria-label="Public workspace" />
        </div>
        <Separator />
        <div className="flex items-center justify-between px-2 py-1.5">
          <span>Guest access</span>
          <Switch aria-label="Guest access" />
        </div>
        <Separator />
        <div className="flex items-center justify-between px-2 py-1.5">
          <span>Invite links</span>
          <Badge variant="outline" size="sm">Off</Badge>
        </div>
      </div>

      <div className="flex h-8 items-center gap-2 rounded-md border-[0.5px] border-line-chip px-2 text-fg-3">
        <span className="text-fg-2">Filter</span>
        <Separator orientation="vertical" className="h-4" />
        <span>Display</span>
        <Separator orientation="vertical" className="h-4" />
        <span>Group</span>
        <span className="ml-auto flex items-center gap-1">
          <Kbd>⌘</Kbd>
          <Kbd>F</Kbd>
        </span>
      </div>

      <div className="flex flex-col">
        {[
          { who: 'Ana Petrov', initials: 'AP', text: 'moved MAH-41 to In Progress', when: '2h' },
          { who: 'Leo Tanaka', initials: 'LT', text: 'commented on the token audit', when: '5h' },
          { who: 'Mia Okafor', initials: 'MO', text: 'created 4 issues in Cycle 24', when: '1d' },
        ].map((item, index) => (
          <div key={item.initials}>
            {index > 0 ? <Separator /> : null}
            <div className="flex items-center gap-2 py-2">
              <Avatar className="size-5">
                <AvatarFallback className="text-[8px]">{item.initials}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium text-fg-1">{item.who}</span> {item.text}
              </span>
              <span className="text-2xs text-fg-3 tabular-nums">{item.when}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-fg-3">
          <CircleDotIcon /> 12 open
        </span>
        <Separator orientation="vertical" className="h-3" />
        <span className="inline-flex items-center gap-1.5 text-fg-3">
          <FileTextIcon /> 3 docs
        </span>
        <Separator orientation="vertical" className="h-3" />
        <span className="inline-flex items-center gap-1.5 text-fg-3">
          <ClockIcon /> 2 due
        </span>
        <Button variant="ghost" size="xs" className="ml-auto">
          View all
        </Button>
      </div>
    </div>
  )
}
