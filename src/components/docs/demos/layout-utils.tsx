import * as React from 'react'
import { cn } from 'cn'

import {
  CheckIcon,
  ChevronDownIcon,
  SearchIcon,
} from '#/components/icons/icon'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '#/components/ui/popover'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '#/components/ui/resizable'
import { ScrollArea, ScrollBar } from '#/components/ui/scroll-area'
import { Separator } from '#/components/ui/separator'
import { companies, deals, videoProduction } from '#/demo/sample-data'

const DEAL_TONE: Record<string, string> = {
  Won: 'bg-c-green',
  Negotiating: 'bg-c-yellow',
  Lead: 'bg-c-slate',
  Pitched: 'bg-c-indigo',
  Lost: 'bg-c-red',
}

function CompanyPicker() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [value, setValue] = React.useState(companies[0].id)

  const selected = companies.find((company) => company.id === value)
  const filtered = companies.filter((company) =>
    `${company.name} ${company.domain}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="max-w-[170px] justify-between gap-2"
            aria-label="Company"
          />
        }
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-c-indigo/15 text-[9px] font-semibold text-c-indigo"
          >
            {selected?.name.slice(0, 1)}
          </span>
          <span className="truncate">{selected?.name}</span>
        </span>
        <ChevronDownIcon className="size-3.5 shrink-0 text-fg-3" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[260px] gap-0 p-0">
        <div className="relative border-b-[0.5px] border-line-floating p-1.5">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-fg-3" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search companies…"
            aria-label="Search companies"
            className="h-control border-transparent pl-7"
          />
        </div>
        <ScrollArea
          className="max-h-44"
          maskHeight={16}
          maskClassName="[--scroll-mask:var(--floating)]"
        >
          <div className="flex flex-col gap-0.5 p-1">
            {filtered.map((company) => {
              const isSelected = company.id === value
              return (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => {
                    setValue(company.id)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-xs outline-none transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring',
                    isSelected
                      ? 'bg-highlight text-fg-1'
                      : 'text-fg-2 hover:bg-highlight',
                  )}
                >
                  <span className="min-w-0 flex-1 truncate">
                    {company.name}
                  </span>
                  <span className="truncate text-2xs text-fg-3">
                    {company.domain}
                  </span>
                  {isSelected ? (
                    <CheckIcon className="size-3.5 shrink-0 text-fg-3" />
                  ) : null}
                </button>
              )
            })}
            {filtered.length === 0 ? (
              <p className="px-2 py-3 text-center text-xs text-fg-3">
                No companies match.
              </p>
            ) : null}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}

function DealList() {
  const [selected, setSelected] = React.useState(deals[0].id)

  return (
    <ScrollArea
      className="min-h-0 flex-1"
      maskHeight={18}
      maskClassName="[--scroll-mask:var(--panel)]"
      aria-label="Deals"
    >
      <div className="flex flex-col gap-0.5 p-1">
        {deals.map((deal) => {
          const isSelected = deal.id === selected
          return (
            <button
              key={deal.id}
              type="button"
              onClick={() => setSelected(deal.id)}
              aria-pressed={isSelected}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left outline-none transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1',
                isSelected ? 'bg-selected' : 'hover:bg-row-hover',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-1.5 shrink-0 rounded-dot',
                  DEAL_TONE[deal.stage] ?? 'bg-c-neutral',
                )}
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-xs font-medium text-fg-1">
                  {deal.name}
                </span>
                <span className="truncate text-2xs text-fg-3">
                  {deal.stage} · ${deal.valueUsd.toLocaleString('en-US')}
                </span>
              </span>
              {isSelected ? (
                <CheckIcon className="size-3 shrink-0 text-fg-3" />
              ) : null}
            </button>
          )
        })}
      </div>
    </ScrollArea>
  )
}

function ProductionStrip() {
  return (
    <ScrollArea
      className="min-h-0 flex-1"
      maskHeight={18}
      maskClassName="[--scroll-mask:var(--panel)]"
      aria-label="Production queue"
    >
      <div className="flex w-max gap-2 p-2">
        {videoProduction.entries.map((video) => (
          <div
            key={video.id}
            className="flex w-32 shrink-0 flex-col gap-1.5 rounded-md border-[0.5px] border-line-chip bg-raised p-2"
          >
            <span className="flex items-center justify-between gap-1">
              <span className="text-2xs text-fg-3">{video.stage}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'size-1.5 rounded-dot',
                  video.stage === 'Published' ? 'bg-c-green' : 'bg-c-yellow',
                )}
              />
            </span>
            <span className="line-clamp-2 text-xs font-medium text-fg-1">
              {video.title}
            </span>
            <span className="text-2xs text-fg-3">{video.publishDate}</span>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export default function LayoutUtilsDemo() {
  const won = deals.filter((deal) => deal.stage === 'Won').length

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-medium text-fg-1">Deal workspace</span>
          <span className="text-xs text-fg-3">
            Resize the split, scroll both ways, search a picker.
          </span>
        </div>
        <CompanyPicker />
      </div>

      <Separator />

      <div className="h-60 w-full overflow-hidden rounded-md border-[0.5px] border-line-chip bg-panel">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="46" minSize="30">
            <div className="flex h-full min-w-0 flex-col">
              <div className="flex h-8 shrink-0 items-center gap-1.5 border-b-[0.5px] border-line-chip px-2">
                <span className="text-xs font-medium text-fg-2">Pipeline</span>
                <Badge variant="secondary" size="sm">
                  {deals.length}
                </Badge>
                <span className="ml-auto text-2xs text-fg-3">{won} won</span>
              </div>
              <DealList />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize="54" minSize="24">
            <div className="flex h-full min-w-0 flex-col">
              <div className="flex h-8 shrink-0 items-center gap-1.5 border-b-[0.5px] border-line-chip px-2">
                <span className="text-xs font-medium text-fg-2">
                  Production
                </span>
                <Badge variant="secondary" size="sm">
                  {videoProduction.entries.length}
                </Badge>
                <span className="ml-auto text-2xs text-fg-3">Sideways</span>
              </div>
              <ProductionStrip />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <Separator />

      <div className="flex items-center justify-between gap-2 text-2xs text-fg-3">
        <span>Fades appear only on edges with hidden content.</span>
        <span className="text-fg-4">Drag the divider</span>
      </div>
    </div>
  )
}
