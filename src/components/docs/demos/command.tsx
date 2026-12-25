import * as React from 'react'
import {
  AlarmClockIcon,
  ArrowRightIcon,
  CircleDotIcon,
  CopyIcon,
  FileTextIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  SquareKanbanIcon,
  UserPlusIcon,
} from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '#/components/ui/command'
import { Kbd } from '#/components/ui/kbd'
import { CommandMenu } from '#/components/app/command-menu'

const ACTIONS = [
  { id: 'new', label: 'Create new issue', shortcut: 'C', icon: <PlusIcon /> },
  { id: 'status', label: 'Change status…', shortcut: 'S', icon: <CircleDotIcon /> },
  { id: 'assign', label: 'Assign to…', shortcut: 'A', icon: <UserPlusIcon /> },
  { id: 'duplicate', label: 'Duplicate issue', shortcut: '⌘D', icon: <CopyIcon /> },
  { id: 'remind', label: 'Remind me…', shortcut: 'H', icon: <AlarmClockIcon /> },
]

const NAVIGATION = [
  { id: 'inbox', label: 'Go to Inbox', shortcut: 'G I', icon: <InboxIcon /> },
  { id: 'issues', label: 'Go to My issues', shortcut: 'G M', icon: <SquareKanbanIcon /> },
  { id: 'docs', label: 'Search documents', shortcut: 'G D', icon: <FileTextIcon /> },
]

const RECENT = [
  { id: 'mah-41', label: 'MAH-41 · Tighten the design-token docs', shortcut: 'MAH-41' },
  { id: 'mah-33', label: 'MAH-33 · Reminder flow for the new issue form', shortcut: 'MAH-33' },
  { id: 'mah-28', label: 'MAH-28 · Command menu focus after query change', shortcut: 'MAH-28' },
]

export default function CommandDemo() {
  const [picked, setPicked] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-fg-1">Command palette</h3>
        <span className="text-2xs text-fg-3">
          ⌘K anywhere · Tab switches to Ask
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <Button variant="outline" size="xs" onClick={() => setOpen(true)}>
            <SearchIcon /> Open 720-wide menu
          </Button>
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border-[0.5px] border-line-floating bg-floating shadow-menu">
        <Command
          className="max-w-none rounded-none bg-transparent p-0 [&_[data-slot=command-input-wrapper]]:border-b-[0.5px] [&_[data-slot=command-input-wrapper]]:border-line-floating"
          loop
        >
          <CommandInput placeholder="Type a command or search…" />
          <CommandList className="max-h-none px-1.5 pb-1.5">
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Actions">
              {ACTIONS.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`${item.label} ${item.id}`}
                  onSelect={() => setPicked(item.label)}
                  className="h-9 gap-2 px-2"
                >
                  <span className="text-fg-3 [&_svg]:size-4">{item.icon}</span>
                  <span>{item.label}</span>
                  <CommandShortcut>
                    <Kbd>{item.shortcut}</Kbd>
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Navigation">
              {NAVIGATION.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`${item.label} ${item.id}`}
                  onSelect={() => setPicked(item.label)}
                  className="h-9 gap-2 px-2"
                >
                  <span className="text-fg-3 [&_svg]:size-4">{item.icon}</span>
                  <span>{item.label}</span>
                  <CommandShortcut>
                    <Kbd>{item.shortcut}</Kbd>
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Recent issues">
              {RECENT.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`${item.label} ${item.id}`}
                  onSelect={() => setPicked(item.label)}
                  className="h-9 gap-2 px-2"
                >
                  <span className="text-fg-3 [&_svg]:size-4">
                    <ArrowRightIcon />
                  </span>
                  <span className="min-w-0 truncate">{item.label}</span>
                  <CommandShortcut>
                    <span className="text-2xs tabular-nums">{item.shortcut}</span>
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <div className="flex items-center gap-3 border-t-[0.5px] border-line-floating px-3 py-2 text-2xs text-fg-3">
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> navigate
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd> run
            </span>
            <span className="flex items-center gap-1">
              <Kbd>Tab</Kbd> ask
            </span>
            <span className="ml-auto">Type to filter every group</span>
          </div>
        </Command>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {picked
          ? `Ran: ${picked}`
          : 'Filter the inline menu, or open the real 720×450 command dialog.'}
      </p>

      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        context={{ id: 'MAH-41', title: 'Tighten the design-token docs' }}
      />
    </div>
  )
}
