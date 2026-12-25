import * as React from 'react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EllipsisIcon,
  PlusIcon,
  SearchIcon,
} from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { Kbd, KbdGroup } from '#/components/ui/kbd'

const ROWS = [
  { label: 'Create issue', keys: ['C'] },
  { label: 'Search', keys: ['⌘', 'K'] },
  { label: 'Move to cycle', keys: ['⇧', 'M'] },
  { label: 'Assign to…', keys: ['A'] },
  { label: 'Set priority', keys: ['P'] },
  { label: 'Remind me', keys: ['⇧', 'H'] },
]

export default function KeycapDemo() {
  const [picked, setPicked] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-xl border-[0.5px] border-line-floating bg-floating p-1.5 shadow-menu">
        <div className="px-2 pb-1 text-xs font-medium text-fg-3">Issue actions</div>
        {ROWS.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={() => setPicked(`${row.label} (${row.keys.join('')})`)}
            className="flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-xs text-fg-2 hover:bg-highlight hover:text-fg-1"
          >
            <span>{row.label}</span>
            <span className="ml-auto flex items-center gap-1">
              {row.keys.length > 1 ? (
                <KbdGroup>
                  {row.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
              ) : (
                <Kbd>{row.keys[0]}</Kbd>
              )}
            </span>
          </button>
        ))}
        <div className="my-1.5 h-px bg-line-floating" />
        <button
          type="button"
          onClick={() => setPicked('More actions (⌘⇧M)')}
          className="flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-xs text-fg-2 hover:bg-highlight hover:text-fg-1"
        >
          <EllipsisIcon className="size-4 text-fg-3" />
          More actions
          <Kbd className="ml-auto">⌘⇧M</Kbd>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-fg-3">
        <span className="flex items-center gap-1">
          <Kbd>Esc</Kbd> close
        </span>
        <span className="flex items-center gap-1">
          <Kbd>↵</Kbd> open
        </span>
        <span className="flex items-center gap-1">
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd> modifiers
        </span>
        <span className="flex items-center gap-1">
          <Kbd>Space</Kbd> select
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t-[0.5px] border-line-panel pt-2">
        <Button variant="outline" size="xs">
          <SearchIcon /> Search
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <Button variant="secondary" size="xs">
          <PlusIcon /> New issue
          <Kbd>C</Kbd>
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Previous">
          <ArrowLeftIcon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Next">
          <ArrowRightIcon />
        </Button>
      </div>

      <div className="flex flex-col gap-2 border-t-[0.5px] border-line-panel pt-2">
        <p className="text-xs font-medium text-fg-1">Media keycaps</p>
        <div className="relative flex flex-wrap items-center gap-3 overflow-hidden rounded-xl bg-[radial-gradient(120%_90%_at_50%_30%,#3c414b_0%,#21242a_48%,#121316_100%)] p-4">
          <span className="flex items-center gap-1 text-xs text-on-solid">
            <Kbd tone="media">Esc</Kbd> close
          </span>
          <span className="flex items-center gap-1 text-xs text-on-solid-2">
            <Kbd tone="media">⌘</Kbd>
            <Kbd tone="media">↵</Kbd> run
          </span>
          <span className="text-2xs text-on-solid-3">
            built from the ramp, not hand-overridden borders
          </span>
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {picked
          ? `Last shortcut: ${picked}.`
          : 'Caps are 17 high with a 0.5px hairline and 10px text. Click a row to try its combo.'}
      </p>
    </div>
  )
}
