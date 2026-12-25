import * as React from 'react'
import {
  ArrowRightIcon,
  CalendarIcon,
  CircleDotIcon,
  Columns2Icon,
  CopyIcon,
  FolderIcon,
  ItalicIcon,
  LayoutGridIcon,
  LinkIcon,
  PencilIcon,
  StarIcon,
  TagIcon,
  TextWrapIcon,
  Trash2Icon,
  TriangleAlertIcon,
  UnderlineIcon,
  UserIcon,
} from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '#/components/ui/context-menu'
import { BoardCard } from '#/components/app/board-card'
import { IssueRow } from '#/components/app/issue-row'
import { mockIssues } from '#/demo/issues'

const triggerClass =
  'rounded-md outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-2'

export default function ContextMenuDemo() {
  const [last, setLast] = React.useState('Right-click a target, or long-press it on touch.')
  const [status, setStatus] = React.useState('in-progress')
  const [priority, setPriority] = React.useState('high')
  const [subscribed, setSubscribed] = React.useState(true)
  const [compact, setCompact] = React.useState(false)
  const [favorite, setFavorite] = React.useState(false)
  const [spellcheck, setSpellcheck] = React.useState(true)
  const [textStyle, setTextStyle] = React.useState('paragraph')

  const issue = { ...mockIssues[0], labels: mockIssues[0].labels.slice(0, 1), dueDate: null }
  const card = mockIssues[4]
  const pick = (label: string) => setLast(label)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium text-fg-1">Issue, card and text actions</h3>
          <p className="text-xs text-fg-3">
            Base UI ContextMenu · pointer-anchored, keyboard (Shift+F10), long-press on touch.
          </p>
        </div>
        <Badge variant="secondary" size="sm">
          one menu grammar
        </Badge>
      </div>

      <div className="grid gap-3">
        <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip p-2">
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-2xs font-medium text-fg-3">Issue row</span>
            <span className="text-2xs text-fg-4">right-click</span>
          </div>
          <ContextMenu>
            <ContextMenuTrigger
              tabIndex={0}
              aria-label={`Actions for ${issue.identifier}`}
              className={triggerClass}
            >
              <IssueRow issue={issue} />
            </ContextMenuTrigger>
            <ContextMenuContent className="w-[232px]">
              <ContextMenuGroup>
                <ContextMenuLabel>{issue.identifier}</ContextMenuLabel>
                <ContextMenuItem onClick={() => pick('Open issue')}>
                  <ArrowRightIcon /> Open issue
                  <ContextMenuShortcut>↵</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem onClick={() => pick('Edit issue')}>
                  <PencilIcon /> Edit issue
                  <ContextMenuShortcut>⌘E</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem onClick={() => pick('Duplicate issue')}>
                  <CopyIcon /> Duplicate
                  <ContextMenuShortcut>⌘D</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem onClick={() => pick('Copy link')}>
                  <LinkIcon /> Copy link
                  <ContextMenuShortcut>⌘⇧C</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <CircleDotIcon /> Status
                  <ContextMenuShortcut>S</ContextMenuShortcut>
                </ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-[168px]">
                  <ContextMenuRadioGroup value={status} onValueChange={setStatus}>
                    <ContextMenuRadioItem value="backlog">Backlog</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="todo">Todo</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="in-progress">In Progress</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="in-review">In Review</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="done">Done</ContextMenuRadioItem>
                  </ContextMenuRadioGroup>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <TriangleAlertIcon /> Priority
                  <ContextMenuShortcut>P</ContextMenuShortcut>
                </ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-[160px]">
                  <ContextMenuRadioGroup value={priority} onValueChange={setPriority}>
                    <ContextMenuRadioItem value="urgent">Urgent</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="high">High</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="medium">Medium</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="low">Low</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="none">No priority</ContextMenuRadioItem>
                  </ContextMenuRadioGroup>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <UserIcon /> Assign to
                  <ContextMenuShortcut>A</ContextMenuShortcut>
                </ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-[190px]">
                  <ContextMenuItem onClick={() => pick('Assigned to Ana Petrov')}>
                    Ana Petrov
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => pick('Assigned to Leo Tanaka')}>
                    Leo Tanaka
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => pick('Assigned to Mia Okafor')}>
                    Mia Okafor
                  </ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem disabled>Invite teammate…</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuItem onClick={() => pick('Add label')}>
                <TagIcon /> Labels
                <ContextMenuShortcut>L</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem
                checked={subscribed}
                onCheckedChange={setSubscribed}
              >
                Subscribe to updates
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                checked={compact}
                onCheckedChange={setCompact}
              >
                Compact rows
                <ContextMenuShortcut>⌘⇧K</ContextMenuShortcut>
              </ContextMenuCheckboxItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                variant="destructive"
                onClick={() => pick('Delete issue')}
              >
                <Trash2Icon /> Delete issue
                <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </div>

        <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip p-2">
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-2xs font-medium text-fg-3">Board card</span>
            <span className="text-2xs text-fg-4">right-click</span>
          </div>
          <div className="flex flex-wrap items-start gap-3">
            <ContextMenu>
              <ContextMenuTrigger
                tabIndex={0}
                aria-label={`Actions for ${card.identifier}`}
                className={triggerClass}
              >
                <BoardCard issue={card} />
              </ContextMenuTrigger>
              <ContextMenuContent className="w-[220px]">
                <ContextMenuGroup>
                  <ContextMenuLabel>{card.identifier}</ContextMenuLabel>
                  <ContextMenuItem onClick={() => pick('Open card')}>
                    <ArrowRightIcon /> Open card
                    <ContextMenuShortcut>↵</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => pick('Move to project')}>
                    <FolderIcon /> Open project
                    <ContextMenuShortcut>⇧P</ContextMenuShortcut>
                  </ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuSub>
                  <ContextMenuSubTrigger>
                    <Columns2Icon /> Move to
                  </ContextMenuSubTrigger>
                  <ContextMenuSubContent className="w-[152px]">
                    <ContextMenuItem onClick={() => pick('Moved to Todo')}>Todo</ContextMenuItem>
                    <ContextMenuItem onClick={() => pick('Moved to In Progress')}>
                      In Progress
                    </ContextMenuItem>
                    <ContextMenuItem onClick={() => pick('Moved to Done')}>Done</ContextMenuItem>
                  </ContextMenuSubContent>
                </ContextMenuSub>
                <ContextMenuItem onClick={() => pick('Set due date')}>
                  <CalendarIcon /> Due date
                  <ContextMenuShortcut>⇧D</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuCheckboxItem checked={favorite} onCheckedChange={setFavorite}>
                  <StarIcon /> Favorite
                </ContextMenuCheckboxItem>
                <ContextMenuSeparator />
                <ContextMenuItem disabled>
                  <LayoutGridIcon /> Archive (board only)
                </ContextMenuItem>
                <ContextMenuItem variant="destructive" onClick={() => pick('Delete card')}>
                  <Trash2Icon /> Delete card
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
            <p className="max-w-64 text-xs text-fg-3">
              Right-click the card for board actions: move, due date, favorite, archive
              (disabled) and delete.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip p-2">
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-2xs font-medium text-fg-3">Text block</span>
            <span className="text-2xs text-fg-4">right-click the paragraph</span>
          </div>
          <ContextMenu>
            <ContextMenuTrigger
              tabIndex={0}
              aria-label="Actions for this paragraph"
              className={`${triggerClass} block`}
            >
              <div className="rounded-md bg-raised p-3">
                <p className="text-sm text-fg-2">
                  Ticket triage happens every morning at 9:30. Anything without an owner
                  gets one before the stand-up, and anything older than two weeks is either
                  scheduled or closed.
                </p>
                <p className="mt-2 text-xs text-fg-3">
                  Long-press selects the paragraph on touch devices; right-click opens the
                  text menu at the pointer.
                </p>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-[224px]">
              <ContextMenuGroup>
                <ContextMenuLabel>Selection</ContextMenuLabel>
                <ContextMenuItem onClick={() => pick('Copy')}>
                  <CopyIcon /> Copy
                  <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem disabled>
                  <TextWrapIcon /> Cut
                  <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem disabled>Paste</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuSub>
                <ContextMenuSubTrigger>Turn into</ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-[150px]">
                  <ContextMenuRadioGroup value={textStyle} onValueChange={setTextStyle}>
                    <ContextMenuRadioItem value="heading-1">Heading 1</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="heading-2">Heading 2</ContextMenuRadioItem>
                    <ContextMenuRadioItem value="paragraph">Paragraph</ContextMenuRadioItem>
                  </ContextMenuRadioGroup>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSub>
                <ContextMenuSubTrigger>Format</ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-[168px]">
                  <ContextMenuItem onClick={() => pick('Bold')}>
                    <span className="font-semibold">B</span> Bold
                    <ContextMenuShortcut>⌘B</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => pick('Italic')}>
                    <ItalicIcon /> Italic
                    <ContextMenuShortcut>⌘I</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => pick('Underline')}>
                    <UnderlineIcon /> Underline
                    <ContextMenuShortcut>⌘U</ContextMenuShortcut>
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem checked={spellcheck} onCheckedChange={setSpellcheck}>
                Check spelling
              </ContextMenuCheckboxItem>
            </ContextMenuContent>
          </ContextMenu>
        </div>

        <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip p-2">
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-2xs font-medium text-fg-3">Touch target</span>
            <span className="text-2xs text-fg-4">hold 500ms</span>
          </div>
          <ContextMenu>
            <ContextMenuTrigger
              tabIndex={0}
              aria-label="Long-press card actions"
              className={`${triggerClass} flex h-[142px] w-full select-none flex-col justify-between rounded-md border-[0.5px] border-dashed border-line-chip bg-control p-3 focus-visible:outline-offset-2`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xs font-medium text-fg-3">MAH-12</span>
                <Badge variant="outline" size="sm">
                  hold me
                </Badge>
              </div>
              <p className="text-sm font-medium text-fg-1">
                Long-press this card on touch
              </p>
              <p className="text-xs text-fg-3">
                Right-click works on a mouse; Shift+F10 opens it from the keyboard.
              </p>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-[192px]">
              <ContextMenuGroup>
                <ContextMenuLabel>Quick actions</ContextMenuLabel>
                <ContextMenuItem onClick={() => pick('Shared card')}>
                  <LinkIcon /> Share
                </ContextMenuItem>
                <ContextMenuItem onClick={() => pick('Duplicated card')}>
                  <CopyIcon /> Duplicate
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" onClick={() => pick('Deleted card')}>
                <Trash2Icon /> Delete
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-md border-[0.5px] border-line-chip px-2.5 py-2 text-2xs text-fg-3">
        <Badge variant="outline" size="sm">
          status {status}
        </Badge>
        <Badge variant="outline" size="sm">
          priority {priority}
        </Badge>
        <Badge variant={subscribed ? 'secondary' : 'outline'} size="sm">
          {subscribed ? 'subscribed' : 'muted'}
        </Badge>
        <Badge variant={favorite ? 'secondary' : 'outline'} size="sm">
          {favorite ? 'favorite' : 'not favorite'}
        </Badge>
        <span className="ml-auto min-w-0 truncate" role="status">
          {last}
        </span>
      </div>
    </div>
  )
}
