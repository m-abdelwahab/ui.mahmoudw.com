import * as React from 'react'
import { FilterIcon, PlusIcon, SlidersHorizontalIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '#/components/ui/dropdown-menu'
import { AppShell } from '#/components/app/app-shell'
import { IssueList, type IssueGroup } from '#/components/app/issue-list'
import { NavSidebar } from '#/components/app/nav-sidebar'
import { PageHeader, PillTabs, SubToolbar } from '#/components/app/page-header'
import { mockIssues } from '#/demo/issues'

const TABS = [
  { id: 'active', label: 'Active' },
  { id: 'backlog', label: 'Backlog' },
  { id: 'all', label: 'All issues' },
]

export default function ShellDemo() {
  const [tab, setTab] = React.useState('active')
  const [favorite, setFavorite] = React.useState(true)
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  const groups = React.useMemo<IssueGroup[]>(() => {
    const visible = mockIssues.filter((issue) =>
      tab === 'active'
        ? issue.status === 'todo' || issue.status === 'in-progress'
        : tab === 'backlog'
          ? issue.status === 'backlog'
          : true,
    )
    return [
      {
        key: 'all',
        label: `${visible.length} issues`,
        issues: visible,
      },
    ]
  }, [tab])

  return (
    <div className="flex flex-col gap-2">
      <div className="h-[500px] w-full overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-window shadow-panel">
        <AppShell sidebar={<NavSidebar activeId="issues" />}>
          <PageHeader
            crumbs={[{ label: 'mahmoudw', href: '#' }, { label: 'Issues' }]}
            favorite={favorite}
            onFavoriteToggle={() => setFavorite((value) => !value)}
            options={
              <>
                <DropdownMenuItem onClick={() => setLastAction('Imported 4 issues')}>
                  Import issues…
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLastAction('View settings opened')}>
                  View settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setLastAction('View archived')}>
                  Archive view
                </DropdownMenuItem>
              </>
            }
            newIssue
            onNewIssue={() => setLastAction('New issue composer opened')}
            subToolbar={
              <SubToolbar
                left={
                  <PillTabs items={TABS} value={tab} onChange={setTab} />
                }
                right={
                  <>
                    <span className="text-2xs text-fg-3 tabular-nums">
                      {groups[0]?.issues.length ?? 0} issues
                    </span>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Filter issues"
                      onClick={() => setLastAction('Filter menu opened')}
                    >
                      <FilterIcon />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Display options"
                      onClick={() => setLastAction('Display options opened')}
                    >
                      <SlidersHorizontalIcon />
                    </Button>
                    <Button
                      variant="secondary"
                      size="xs"
                      onClick={() => setLastAction('New issue composer opened')}
                    >
                      <PlusIcon /> New issue
                    </Button>
                  </>
                }
              />
            }
          />
          <div className="min-h-0 flex-1 overflow-y-auto px-1 pt-1 pb-6">
            <IssueList groups={groups} defaultSelectedIds={['1', '2']} />
          </div>
        </AppShell>
      </div>
      <p className="text-xs text-fg-3" role="status">
        {lastAction
          ? `Last action: ${lastAction}.`
          : 'Sidebar 244 · panel inset 8 · 44px header and sub-toolbar. J/K moves, X selects, Enter opens.'}
      </p>
    </div>
  )
}
