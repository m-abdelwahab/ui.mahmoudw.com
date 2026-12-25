import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "#/components/ui/dialog.tsx"
import {
  FilePlusIcon,
  FileTextIcon,
  FolderIcon,
  FolderInputIcon,
  FolderPlusIcon,
  InboxIcon,
  BellIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SunMoonIcon,
  TagIcon,
  TrashIcon,
  UserPlusIcon,
} from "#/components/icons/icon"

import { cn } from "cn"
import {
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "#/components/ui/command.tsx"
import { Kbd } from "#/components/ui/kbd.tsx"
import { COMMAND_GROUPS } from "#/demo/commands.ts"

/* --------------------------------------------------------------------------
   Header strip — issue context chip ("MAH-28 · Title" in an r10 pill, 12/500
   + 12/400, spec §4c.1). Shared by the command menu and every picker.
   -------------------------------------------------------------------------- */

export interface IssueContext {
  id: string
  title: string
}

export function ContextChip({
  context,
  className,
}: {
  context: IssueContext
  className?: string
}) {
  return (
    <span
      data-slot="command-context-chip"
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-chip border-[0.5px] border-line-chip px-1.5 py-0.5 text-xs",
        className
      )}
    >
      <span className="font-medium text-fg-2">{context.id}</span>
      <span className="truncate text-fg-3">· {context.title}</span>
    </span>
  )
}

/* --------------------------------------------------------------------------
   Picker shell — the shared 720×450 command-menu geometry (spec §4c.1 /
   §5.3): top 117, input row 46 (pad 6 6 0 6) with a 40h r12 input, context
   chip strip 34 below it, list pad 0 6, rows 46.
   -------------------------------------------------------------------------- */

export function PickerShell({
  open,
  onOpenChange,
  context,
  placeholder,
  value,
  onValueChange,
  inputValue,
  onInputValueChange,
  onKeyDown,
  askMode = false,
  children,
  title,
  description,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: IssueContext
  placeholder: string
  value?: string
  onValueChange?: (value: string) => void
  inputValue?: string
  onInputValueChange?: (value: string) => void
  onKeyDown?: (event: React.KeyboardEvent) => void
  askMode?: boolean
  children: React.ReactNode
  title?: string
  description?: string
}) {
  return (
    // Dialog shell directly (not ui CommandDialog): the Command below is the
    // single cmdk root — nesting it inside CommandDialog's root breaks the
    // command store (items/input register to the nearest root).
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[117px] translate-y-0 h-[450px] max-w-[720px] w-[calc(100%-2rem)] sm:max-w-[720px] overflow-hidden p-0"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title ?? "Picker"}</DialogTitle>
          <DialogDescription>{description ?? "Pick an option"}</DialogDescription>
        </DialogHeader>
        <Command
          open={open}
          value={value}
          onValueChange={onValueChange}
          inputValue={inputValue}
          onInputValueChange={onInputValueChange}
          onKeyDown={onKeyDown}
          askMode={askMode}
          placeholder={placeholder}
          contextChip={context ? <ContextChip context={context} /> : null}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function Command({
  open,
  askMode,
  placeholder,
  contextChip,
  inputValue,
  onInputValueChange,
  onKeyDown,
  children,
  ...props
}: {
  open: boolean
  askMode: boolean
  placeholder: string
  contextChip?: React.ReactNode
  inputValue?: string
  onInputValueChange?: (value: string) => void
  onKeyDown?: (event: React.KeyboardEvent) => void
  children?: React.ReactNode
} & Omit<React.ComponentProps<typeof CommandPrimitive>, "children" | "onKeyDown">) {
  return (
    <CommandPrimitive
      loop
      className="flex size-full flex-col overflow-hidden rounded-xl bg-floating"
      onKeyDown={onKeyDown}
      {...props}
    >
      {/* input row 46h (pad 6 6 0 6) with 40h r12 input — first row, per
          screenshot 11-command-menu (context chip sits BELOW the input) */}
      <div className="flex h-[46px] shrink-0 items-start px-1.5 pt-1.5">
        <div className="flex h-10 w-full items-center gap-2 rounded-md border-[0.5px] border-line-block bg-raised px-3">
          <SearchIcon className="size-4 shrink-0 text-fg-4" />
          <CommandPrimitive.Input
            value={inputValue}
            onValueChange={onInputValueChange}
            placeholder={placeholder}
            className="h-full w-full bg-transparent text-sm text-fg-1 outline-hidden placeholder:text-fg-4"
          />
          <span className="ml-auto flex shrink-0 items-center gap-1.5 text-xs text-fg-3">
            Ask assistant
            <Kbd>Tab</Kbd>
          </span>
        </div>
      </div>
      {/* context chip strip 34h — below the input (screenshot 11-command-menu) */}
      <div className="flex h-[34px] shrink-0 items-center px-3.5">
        {askMode ? (
          <span className="inline-flex items-center gap-1.5 rounded-chip bg-control px-1.5 py-0.5 text-xs font-medium text-fg-2">
            Ask
          </span>
        ) : (
          contextChip
        )}
      </div>
      {/* list (pad 0 6) */}
      <CommandList className="flex-1 p-0 px-1.5">{children}</CommandList>
    </CommandPrimitive>
  )
}

/* --------------------------------------------------------------------------
   Command menu rows — 708×46, pad 0 12, gap 8, 16px icon, 13/450 label,
   right-aligned keycaps (spec §4c.1).
   -------------------------------------------------------------------------- */

export const ROW_CLASS =
  "h-[46px] gap-2 rounded-md px-3 font-ui text-sm text-fg-2 data-selected:bg-highlight data-selected:text-fg-1"

function CommandIcon({ name }: { name: string }) {
  switch (name) {
    case "plus":
      return <PlusIcon />
    case "folder-plus":
      return <FolderPlusIcon />
    case "file-plus":
      return <FilePlusIcon />
    case "user-plus":
      return <UserPlusIcon />
    case "tag":
      return <TagIcon />
    case "folder-input":
      return <FolderInputIcon />
    case "trash":
      return <TrashIcon />
    case "inbox":
      return <InboxIcon />
    case "folder":
      return <FolderIcon />
    case "file-text":
      return <FileTextIcon />
    case "bell":
      return <BellIcon />
    case "search":
      return <SearchIcon />
    case "settings":
      return <SettingsIcon />
    case "sun-moon":
      return <SunMoonIcon />
    default:
      return <SearchIcon />
  }
}

/* --------------------------------------------------------------------------
   CommandMenu — ⌘K palette. `Tab` toggles the secondary "Ask…" mode
   (placeholder + empty state swap). Contextual to a hovered/selected issue
   via the `context` prop.
   -------------------------------------------------------------------------- */

export function CommandMenu({
  open,
  onOpenChange,
  context,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: IssueContext
}) {
  const [askMode, setAskMode] = React.useState(false)

  return (
    <PickerShell
      open={open}
      onOpenChange={(next) => {
        if (!next) setAskMode(false)
        onOpenChange(next)
      }}
      context={context}
      placeholder={askMode ? "Ask…" : "Type a command or search…"}
      askMode={askMode}
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          event.preventDefault()
          setAskMode((mode) => !mode)
        }
      }}
      title="Command menu"
      description="Search for a command to run…"
    >
      {askMode ? (
        <CommandEmpty className="py-12 text-center text-sm text-fg-3">
          Ask anything about {context ? context.id : "the workspace"}…
        </CommandEmpty>
      ) : (
        COMMAND_GROUPS.map((group) => (
          <CommandGroup key={group.heading} heading={group.heading}>
            {group.items.map((item) => (
              <CommandItem
                key={item.id}
                value={`${item.label} ${item.id}`}
                onSelect={() => onOpenChange(false)}
                className={ROW_CLASS}
              >
                <CommandIcon name={item.icon} />
                <span className="truncate">{item.label}</span>
                {item.shortcut && (
                  <span
                    data-slot="command-shortcut"
                    className="ml-auto flex items-center gap-1"
                  >
                    <Kbd>{item.shortcut}</Kbd>
                  </span>
                )}
              </CommandItem>
            ))}
          </CommandGroup>
        ))
      )}
      <CommandEmpty className="py-12 text-center text-sm text-fg-3">
        No results
      </CommandEmpty>
    </PickerShell>
  )
}

/* --------------------------------------------------------------------------
   useCommandMenuHotkey — global ⌘K / Ctrl+K. Pass `enabled: false` while an
   overlay is open or the user is typing in a field that needs ⌘K.
   -------------------------------------------------------------------------- */

export function useCommandMenuHotkey(onOpen: () => void, enabled = true) {
  React.useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        onOpen()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [enabled, onOpen])
}
