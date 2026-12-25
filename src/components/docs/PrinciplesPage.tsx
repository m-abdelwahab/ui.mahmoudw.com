import type { ReactNode } from 'react'

import {
  CheckIcon,
  SearchIcon,
  SettingsIcon,
  TargetIcon,
  XIcon,
} from '#/components/icons/icon'
import { Alert, AlertDescription, AlertTitle } from '#/components/ui/alert'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Checkbox } from '#/components/ui/checkbox'
import { Input } from '#/components/ui/input'
import { Kbd } from '#/components/ui/kbd'
import { Switch } from '#/components/ui/switch'

import { PRINCIPLES, PRINCIPLE_AUDIT } from './principles'

function Demo({ children }: { children: ReactNode }) {
  return <div className="flex min-h-20 w-full flex-col justify-center gap-2">{children}</div>
}

export const PAIR_DEMOS: Record<string, { do: ReactNode; dont: ReactNode }> = {
  'colour-is-an-event': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Create issue</Button>
          <Button size="sm" variant="secondary">
            Cancel
          </Button>
          <Badge variant="outline">Backlog</Badge>
        </div>
        <p className="text-2xs text-fg-3">One act, everything else neutral.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Create</Button>
          <Button size="sm">Assign</Button>
          <Badge className="bg-primary text-primary-foreground">Design</Badge>
        </div>
        <p className="text-2xs text-fg-3">Three things claiming to be the action.</p>
      </Demo>
    ),
  },
  'one-channel': {
    do: (
      <Demo>
        <div className="flex h-7 items-center rounded-md bg-row-hover px-2 text-xs text-fg-2">
          Hover row · same weight
        </div>
        <div className="flex h-7 items-center rounded-md bg-selected px-2 text-xs text-fg-1">
          Selected row · same weight
        </div>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex h-7 items-center rounded-md bg-control px-2 text-xs font-semibold text-primary shadow-menu">
          Selected · bold, blue and lifted
        </div>
        <p className="text-2xs text-fg-3">Three changes for one state.</p>
      </Demo>
    ),
  },
  'ink-by-value': {
    do: (
      <Demo>
        <p className="text-sm font-medium text-fg-1">Quarterly report</p>
        <p className="text-xs text-fg-2">Updated by Mina · 12 files</p>
        <p className="text-2xs text-fg-3">Edited 4 minutes ago</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <p className="text-sm font-medium text-primary">Quarterly report</p>
        <p className="text-xs text-c-green">Updated by Mina · 12 files</p>
        <p className="text-2xs text-c-red">Edited 4 minutes ago</p>
      </Demo>
    ),
  },
  'depth-from-alpha': {
    do: (
      <Demo>
        <div className="grid w-full grid-cols-2 gap-2">
          <div className="rounded-md bg-panel p-2">
            <div className="h-6 rounded-sm bg-row-hover" />
          </div>
          <div className="rounded-md bg-raised p-2">
            <div className="h-6 rounded-sm bg-row-hover" />
          </div>
        </div>
        <p className="text-2xs text-fg-3">One alpha tint, readable on both surfaces.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="grid w-full grid-cols-2 gap-2">
          <div className="rounded-md bg-panel p-2">
            <div className="h-6 rounded-sm bg-control" />
          </div>
          <div className="rounded-md bg-raised p-2">
            <div className="h-6 rounded-sm bg-control" />
          </div>
        </div>
        <p className="text-2xs text-fg-3">A solid grey that vanishes on the raised card.</p>
      </Demo>
    ),
  },
  'light-shadow-dark-value': {
    do: (
      <Demo>
        <div className="rounded-lg bg-panel p-3">
          <div className="rounded-lg border-[0.5px] border-line-floating bg-floating p-2 text-xs text-fg-2 shadow-menu">
            Menu · value step + shadow
          </div>
        </div>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="rounded-lg bg-panel p-3">
          <div className="rounded-lg bg-panel p-2 text-xs text-fg-2 shadow-menu">
            Menu · same value as the page
          </div>
        </div>
      </Demo>
    ),
  },
  'radius-follows-height': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs">24</Button>
          <Button size="default">28</Button>
          <Button size="lg">32</Button>
        </div>
        <p className="text-2xs text-fg-3">6 → 8 → 10 as the control grows.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs" className="rounded-full">
            24
          </Button>
          <Button size="default" className="rounded-full">
            28
          </Button>
          <Button size="lg" className="rounded-full">
            32
          </Button>
        </div>
        <p className="text-2xs text-fg-3">Pill actions ignore height.</p>
      </Demo>
    ),
  },
  'nested-corners': {
    do: (
      <Demo>
        <div className="w-full rounded-xl border-[0.5px] border-line-floating bg-floating p-1.5 shadow-menu">
          <div className="rounded-menu-item bg-highlight px-2 py-1.5 text-xs text-fg-1">
            Duplicate issue
          </div>
          <div className="px-2 py-1.5 text-xs text-fg-2">Copy link</div>
        </div>
        <p className="text-2xs text-fg-3">14 outer − 6 padding = 8 inner.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="w-full rounded-xl border-[0.5px] border-line-floating bg-floating p-1.5 shadow-menu">
          <div className="rounded-xl bg-highlight px-2 py-1.5 text-xs text-fg-1">
            Duplicate issue
          </div>
        </div>
        <p className="text-2xs text-fg-3">Equal corners pinch the outer edge.</p>
      </Demo>
    ),
  },
  'nothing-fully-round': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-3">
          <Checkbox defaultChecked aria-label="Checked example" />
          <Switch defaultChecked aria-label="Switch example" />
          <Avatar size="lg">
            <AvatarFallback>MW</AvatarFallback>
          </Avatar>
          <Badge variant="secondary">Chip 6</Badge>
        </div>
        <p className="text-2xs text-fg-3">Squares and soft corners; radio is the exception.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex flex-wrap items-center gap-3">
          <Checkbox defaultChecked className="rounded-full" aria-label="Round checkbox example" />
          <Switch defaultChecked className="rounded-full" aria-label="Pill switch example" />
          <Avatar size="lg" className="rounded-full">
            <AvatarFallback>MW</AvatarFallback>
          </Avatar>
          <Badge variant="secondary" className="rounded-full">
            Pill
          </Badge>
        </div>
        <p className="text-2xs text-fg-3">Everything round; nothing left to distinguish a radio.</p>
      </Demo>
    ),
  },
  'floating-owns-shadow': {
    do: (
      <Demo>
        <div className="rounded-xl border-[0.5px] border-line-floating bg-floating p-3 text-xs text-fg-2 shadow-menu">
          Popover · line + shadow + floating surface
        </div>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="rounded-xl border-[0.5px] border-line-chip bg-raised p-3 text-xs text-fg-2 shadow-modal">
          Static card wearing a modal shadow
        </div>
      </Demo>
    ),
  },
  'hover-in-instant': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            Hover me
          </Button>
          <Button variant="ghost" size="sm">
            And me
          </Button>
        </div>
        <p className="text-2xs text-fg-3">In 0ms, out 150ms.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="transition-all duration-300 hover:-translate-y-0.5 hover:shadow-menu">
          <Button variant="secondary" size="sm">
            Slow, lifting hover
          </Button>
        </div>
        <p className="text-2xs text-fg-3">300ms in, movement, and a shadow appear.</p>
      </Demo>
    ),
  },
  'two-density-ladders': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs" variant="outline">
            Chip 24
          </Button>
          <Button size="default" variant="outline">
            Control 28
          </Button>
          <Button size="lg" variant="outline">
            Large 32
          </Button>
        </div>
        <p className="text-2xs text-fg-3">Three heights, three paddings, three radii.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="lg" variant="outline" className="h-chip px-2">
            Chip 32
          </Button>
          <Button size="default" variant="outline" className="h-control-lg px-3">
            Control stretched
          </Button>
        </div>
        <p className="text-2xs text-fg-3">One ladder forced into the other.</p>
      </Demo>
    ),
  },
  'field-border-trade-off': {
    do: (
      <Demo>
        <Input placeholder="Workspace name" aria-label="Workspace name" />
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline">
            Outline button
          </Button>
          <span className="text-2xs text-fg-3">Same Slate 6 rest border.</span>
        </div>
      </Demo>
    ),
    dont: (
      <Demo>
        <Input
          placeholder="Workspace name"
          aria-label="Workspace name with dark border"
          className="border-line-inline"
        />
        <p className="text-2xs text-fg-3">A heavier border makes the field a different object.</p>
      </Demo>
    ),
  },
  'contrast-floors': {
    do: (
      <Demo>
        <p className="text-sm text-fg-1">Readable title</p>
        <p className="text-xs text-fg-3">Readable metadata at the lowest ink step.</p>
        <Button size="sm" variant="outline" className="w-fit">
          Tab to me
        </Button>
      </Demo>
    ),
    dont: (
      <Demo>
        <p className="text-sm text-fg-1">Readable title</p>
        <p className="text-xs text-fg-3/40">Faded metadata below 4.5:1.</p>
        <div className="flex items-center gap-2 text-xs text-fg-2">
          <span className="size-2 rounded-dot bg-destructive" /> Colour-only status
        </div>
      </Demo>
    ),
  },
  'one-icon-family': {
    do: (
      <Demo>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline">
            <SearchIcon /> Search
          </Button>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </div>
        <p className="text-2xs text-fg-3">Hugeicons 14 in the control, stroke 2, label ink.</p>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="flex items-center gap-2">
          <SearchIcon className="size-5 text-primary" />
          <SettingsIcon className="size-6 text-c-green" />
          <span className="text-xs text-fg-2">Two sizes, two colours</span>
        </div>
        <p className="text-2xs text-fg-3">Icons introduce colour and weight the label does not have.</p>
      </Demo>
    ),
  },
  'write-states': {
    do: (
      <Demo>
        <Alert>
          <AlertTitle>Could not save issue</AlertTitle>
          <AlertDescription>
            Check your connection and try again. Your draft is still here.
          </AlertDescription>
        </Alert>
        <Button size="xs" variant="secondary" className="w-fit">
          Retry
        </Button>
      </Demo>
    ),
    dont: (
      <Demo>
        <div className="rounded-md border-[0.5px] border-line-chip bg-raised p-3">
          <p className="text-sm font-medium text-fg-1">Oops! Something went wrong.</p>
          <p className="mt-1 text-xs text-fg-3">Error 500</p>
          <Button size="xs" variant="secondary" className="mt-2">
            OK
          </Button>
        </div>
      </Demo>
    ),
  },
}

function Pair({ principleId }: { principleId: string }) {
  const pair = PAIR_DEMOS[principleId]
  if (!pair) return null
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip bg-panel p-2.5">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-fg-1">
          <CheckIcon className="size-3.5 text-success" />
          Do
        </div>
        {pair.do}
      </div>
      <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip bg-panel p-2.5">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-fg-1">
          <XIcon className="size-3.5 text-destructive" />
          Don&rsquo;t
        </div>
        {pair.dont}
      </div>
    </div>
  )
}

export function PrinciplesPage() {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <header className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-display text-fg-1">Principles</h2>
            <p className="mt-1 max-w-2xl text-sm text-fg-3">
              The rules behind the tokens, in our own words. Each one names the rule, the
              concrete values, a do/don&rsquo;t pair built from our components, and a quick
              test. When a component and a principle disagree, the principle wins.
            </p>
          </div>
          <Badge variant="outline">{PRINCIPLES.length} principles</Badge>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRINCIPLES.map((principle, index) => (
            <a
              key={principle.id}
              href={`#${principle.id}`}
              className="inline-flex h-6 items-center gap-1 rounded-chip border-[0.5px] border-line-chip px-2 text-2xs text-fg-2 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
            >
              <span className="tabular-nums text-fg-3">{index + 1}</span>
              {principle.title}
            </a>
          ))}
        </div>
      </header>

      {PRINCIPLES.map((principle, index) => (
        <section
          key={principle.id}
          id={principle.id}
          aria-labelledby={`${principle.id}-title`}
          className="scroll-mt-20 rounded-xl border-[0.5px] border-line-panel bg-panel p-4"
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-2xs tabular-nums text-fg-3">{String(index + 1).padStart(2, '0')}</span>
            <h3 id={`${principle.id}-title`} className="text-base font-semibold text-fg-1">
              {principle.title}
            </h3>
          </div>
          <p className="mt-1 max-w-3xl text-sm text-fg-2">{principle.rule}</p>

          <div className="mt-3 grid gap-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="min-w-0 rounded-lg border-[0.5px] border-line-chip bg-raised p-2.5">
              <h4 className="mb-1.5 text-2xs font-medium tracking-wide text-fg-3 uppercase">
                Values
              </h4>
              <ul className="flex flex-col gap-1">
                {principle.values.map((value) => (
                  <li key={value} className="flex gap-1.5 text-xs leading-snug text-fg-2">
                    <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-dot bg-fg-3" />
                    <span className="min-w-0">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Pair principleId={principle.id} />
          </div>

          <div className="mt-2 flex items-start gap-2 rounded-md border-[0.5px] border-line-chip px-2.5 py-2">
            <TargetIcon className="mt-0.5 size-3.5 shrink-0 text-fg-3" />
            <p className="text-xs text-fg-2">
              <span className="font-medium text-fg-1">Quick test: </span>
              {principle.test}
            </p>
          </div>
        </section>
      ))}

      <section className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
        <h3 className="text-base font-semibold text-fg-1">The 12-question audit</h3>
        <p className="mt-1 text-sm text-fg-3">
          Run this on a screen before calling it done. Each question maps to one of the
          principles above.
        </p>
        <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {PRINCIPLE_AUDIT.map((question, index) => (
            <li key={question} className="flex gap-2 text-xs text-fg-2">
              <span className="shrink-0 tabular-nums text-fg-3">{String(index + 1).padStart(2, '0')}</span>
              <span>{question}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
