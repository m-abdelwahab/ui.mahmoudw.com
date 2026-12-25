import * as React from 'react'
import { ActivityIcon, CircleDotIcon, ListFilterIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { IdentifierText } from '#/components/app/identifier-text'
import { StatusIcon } from '#/components/app/status-icon'
import { mockIssues } from '#/demo/issues'

const TABS = [
  { value: 'all', label: 'All', icon: <ListFilterIcon /> },
  { value: 'active', label: 'Active', icon: <CircleDotIcon /> },
  { value: 'done', label: 'Done', icon: <ActivityIcon /> },
]

export default function TabsDemo() {
  const [value, setValue] = React.useState('active')

  const visible = mockIssues
    .filter((issue) =>
      value === 'active'
        ? issue.status === 'in-progress' || issue.status === 'todo'
        : value === 'done'
          ? issue.status === 'done'
          : true,
    )
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-3">
      <Tabs value={value} onValueChange={(next) => setValue(String(next))}>
        <TabsList>
          {TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              <span data-icon="inline-start" className="[&_svg]:size-3.5">{tab.icon}</span>
              {tab.label}
            </TabsTrigger>
          ))}
          <TabsTrigger value="archived" disabled>
            Archived
          </TabsTrigger>
        </TabsList>
        {TABS.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="pt-2">
            <div className="flex flex-col">
              {visible.map((issue) => (
                <div
                  key={issue.id}
                  className="flex h-8 items-center gap-2 rounded-md px-1.5 text-xs text-fg-2 hover:bg-row-hover"
                >
                  <StatusIcon status={issue.status} />
                  <IdentifierText>{issue.identifier}</IdentifierText>
                  <span className="min-w-0 flex-1 truncate">{issue.title}</span>
                  <Badge variant="outline" size="sm">
                    {issue.project.icon} {issue.project.name.split(' ')[0]}
                  </Badge>
                </div>
              ))}
              {!visible.length ? (
                <p className="px-2 py-4 text-xs text-fg-3">No issues in this tab.</p>
              ) : null}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="border-t-[0.5px] border-line-panel pt-3">
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="pt-2 text-xs text-fg-3">
            24 issues · 4 projects · 2 members on leave this cycle.
          </TabsContent>
          <TabsContent value="activity" className="pt-2 text-xs text-fg-3">
            Ana moved MAH-41 to In Progress · 2 hours ago.
          </TabsContent>
          <TabsContent value="settings" className="pt-2 text-xs text-fg-3">
            Cycle length 14 days · starts on Monday · auto-rollover off.
          </TabsContent>
        </Tabs>
      </div>

      <p className="text-xs text-fg-3" role="status">
        Selected “{value}”. The line variant sits on a 1px underline instead of a
        pill fill; the disabled tab stays focusable but not selectable.
      </p>
    </div>
  )
}
