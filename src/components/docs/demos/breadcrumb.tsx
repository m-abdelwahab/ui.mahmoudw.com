import * as React from 'react'
import { PlusIcon, SettingsIcon, StarIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/ui/breadcrumb'
import { DropdownMenuItem, DropdownMenuSeparator } from '#/components/ui/dropdown-menu'
import { PageHeader, PillTabs } from '#/components/app/page-header'

export default function BreadcrumbDemo() {
  const [favorite, setFavorite] = React.useState(true)
  const [view, setView] = React.useState('list')
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-md border-[0.5px] border-line-chip">
        <PageHeader
          crumbs={[
            { label: 'Workspace' },
            { label: 'Projects' },
            { label: 'Atlas Design System' },
          ]}
          favorite={favorite}
          onFavoriteToggle={() => setFavorite((value) => !value)}
          options={
            <>
              <DropdownMenuItem onClick={() => setLast('Rename project')}>Rename project</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLast('Copy link')}>Copy link</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setLast('Archive project')}>Archive</DropdownMenuItem>
            </>
          }
          actions={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Project settings"
              onClick={() => setLast('Project settings')}
            >
              <SettingsIcon />
            </Button>
          }
          newIssue
          onNewIssue={() => setLast('New issue')}
        />
        <div className="flex items-center justify-between gap-2 border-t-[0.5px] border-line-panel px-2 py-1.5">
          <PillTabs
            items={[
              { id: 'list', label: 'List' },
              { id: 'board', label: 'Board' },
              { id: 'timeline', label: 'Timeline' },
            ]}
            value={view}
            onChange={setView}
          />
          <Button variant="secondary" size="xs" onClick={() => setLast('Filter')}>
            Filter
          </Button>
        </div>
      </div>

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#breadcrumb">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#breadcrumb">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Atlas Design System</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-1.5">
        <StarIcon className="size-3.5 text-fg-3" />
        <span className="text-xs text-fg-3">
          {favorite ? 'Favorited' : 'Not favorited'} · {view} view
        </span>
        <Button variant="ghost" size="xs" className="ml-auto" onClick={() => setLast('New issue')}>
          <PlusIcon /> New
        </Button>
      </div>
      <p className="text-xs text-fg-3" role="status">
        {last ? `Action: ${last}` : 'Star toggles, ⋯ opens project options, tabs switch the view.'}
      </p>
    </div>
  )
}
