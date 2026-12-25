import * as React from 'react'
import {
  ArrowRightIcon,
  CircleDotIcon,
  CopyIcon,
  EllipsisIcon,
  PencilIcon,
  Trash2Icon,
} from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'

export default function MenuDemo() {
  const [picked, setPicked] = React.useState<string | null>(null)
  const [compact, setCompact] = React.useState(true)
  const [showDone, setShowDone] = React.useState(false)
  const [status, setStatus] = React.useState('in-progress')

  return (
    <div className="flex flex-col gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
          <EllipsisIcon /> Issue actions
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>MAH-41</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setPicked('Edit issue')}>
              <PencilIcon /> Edit issue
              <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setPicked('Duplicate issue')}>
              <CopyIcon /> Duplicate
              <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setPicked('Copy link')}>
              <ArrowRightIcon /> Copy link
              <DropdownMenuShortcut>⌘⇧C</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <CircleDotIcon /> Status
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-44">
              <DropdownMenuRadioGroup value={status} onValueChange={setStatus}>
                <DropdownMenuRadioItem value="todo">Todo</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="in-progress">In Progress</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="done">Done</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Assign to</DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-48">
              {['Ana Petrov', 'Leo Tanaka', 'Mia Okafor'].map((name) => (
                <DropdownMenuItem key={name} onClick={() => setPicked(`Assigned to ${name}`)}>
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuCheckboxItem
              checked={compact}
              onCheckedChange={setCompact}
            >
              Compact rows
              <DropdownMenuShortcut>⌘⇧K</DropdownMenuShortcut>
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={showDone}
              onCheckedChange={setShowDone}
            >
              Show completed
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setPicked('Delete issue')}
          >
            <Trash2Icon /> Delete issue
            <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex flex-wrap items-center gap-1.5 text-2xs text-fg-3">
        <Badge variant="outline" size="sm">status: {status}</Badge>
        <Badge variant={compact ? 'secondary' : 'outline'} size="sm">compact</Badge>
        <Badge variant={showDone ? 'secondary' : 'outline'} size="sm">completed</Badge>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2 text-xs text-fg-3">
        <p className="font-medium text-fg-2">What the menu demonstrates</p>
        <ul className="mt-1 flex list-disc flex-col gap-1 pl-4">
          <li>Nested submenus for Status and Assignee</li>
          <li>Checkbox rows for view toggles, kept open on click</li>
          <li>Trailing keycaps on the same line as the chevron</li>
          <li>One destructive row, after its own separator</li>
        </ul>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {picked
          ? `Picked: ${picked}`
          : 'Open the menu: arrows move, → opens a submenu, Space toggles a checkbox row.'}
      </p>
    </div>
  )
}
