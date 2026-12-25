import * as React from 'react'
import { CircleDotIcon, HashIcon, PlusIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '#/components/ui/dropdown-menu'
import { Input } from '#/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/ui/select'
import { Switch } from '#/components/ui/switch'
import {
  CategoryHeader,
  InlineCreateRow,
  SettingsCard,
  SettingsLayout,
  SettingsListRow,
  SettingsRow,
  SettingsSection,
} from '#/components/app/settings'
import {
  labels as mockLabels,
  settingsNav,
  settingsPages,
  statuses as mockStatuses,
} from '#/demo/workspace'

const HOME_VIEWS = { agent: 'Assistant', inbox: 'Inbox', issues: 'My issues' }
const FIRST_DAY = { monday: 'Monday', sunday: 'Sunday' }

function PreferencesPage() {
  const [digest, setDigest] = React.useState(true)
  return (
    <div className="flex flex-col gap-6">
      <SettingsSection title="General">
        <SettingsCard>
          <SettingsRow label="Default home view" description="What you see when you open the app">
            <Select defaultValue="agent" items={HOME_VIEWS}>
              <SelectTrigger className="w-[180px]" aria-label="Default home view">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="agent">Assistant</SelectItem>
                <SelectItem value="inbox">Inbox</SelectItem>
                <SelectItem value="issues">My issues</SelectItem>
              </SelectContent>
            </Select>
          </SettingsRow>
          <SettingsRow label="First day of the week" description="Used by calendars and cycle dates">
            <Select defaultValue="monday" items={FIRST_DAY}>
              <SelectTrigger className="w-[180px]" aria-label="First day of the week">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monday">Monday</SelectItem>
                <SelectItem value="sunday">Sunday</SelectItem>
              </SelectContent>
            </Select>
          </SettingsRow>
          <SettingsRow label="Display names" description="Show full names instead of display names">
            <Switch defaultChecked aria-label="Display names" />
          </SettingsRow>
          <SettingsRow label="Emoticon conversion" description="Convert :-) to an emoji">
            <Switch aria-label="Emoticon conversion" />
          </SettingsRow>
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="Notifications" description="Choose what deserves your attention.">
        <SettingsCard>
          <SettingsRow label="Inbox notifications" description="Assignments, mentions and subscriptions">
            <Switch defaultChecked aria-label="Inbox notifications" />
          </SettingsRow>
          <SettingsRow label="Email digests" description="A daily summary of unread activity">
            <Switch checked={digest} onCheckedChange={setDigest} aria-label="Email digests" />
          </SettingsRow>
          <SettingsRow label="Desktop notifications" description="Only when the app is in the background">
            <Switch aria-label="Desktop notifications" />
          </SettingsRow>
        </SettingsCard>
      </SettingsSection>
    </div>
  )
}

function LabelsPage() {
  const [applied, setApplied] = React.useState<string | null>(null)
  const [query, setQuery] = React.useState('')
  const visible = mockLabels.filter((label) =>
    label.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="lg"><HashIcon /> New group</Button>
          <Button variant="secondary" size="lg"><PlusIcon /> New label</Button>
        </div>
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter labels…"
          aria-label="Filter labels"
          className="h-control w-[220px]"
        />
      </div>
      <SettingsCard className="px-1 py-1">
        {visible.map((label) => (
          <SettingsListRow
            key={label.id}
            icon={<HashIcon aria-hidden="true" />}
            iconColor={label.color}
            name={label.name}
            tag={
              label.usedIn > 3 ? (
                <Badge variant="outline" size="sm">
                  {label.usedIn} teams
                </Badge>
              ) : null
            }
            count={<span className="tabular-nums">{label.issues} issues</span>}
            menu={
              <>
                <DropdownMenuItem onClick={() => setApplied(`Renaming ${label.name}`)}>
                  Edit label name…
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setApplied(`Merged ${label.name}`)}>
                  Merge into…
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setApplied(`Archived ${label.name}`)}>
                  Archive
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => setApplied(`Deleted ${label.name}`)}
                >
                  Delete
                </DropdownMenuItem>
              </>
            }
          />
        ))}
        {!visible.length ? (
          <p className="px-3 py-6 text-sm text-fg-3">No label matches “{query}”.</p>
        ) : null}
      </SettingsCard>
      <p className="px-3 text-xs text-fg-3" role="status">
        {applied ?? `${visible.length} labels · use a row menu to merge, archive or delete.`}
      </p>
    </div>
  )
}

function StatusesPage() {
  const [creating, setCreating] = React.useState(false)
  const [created, setCreated] = React.useState<string[]>([])
  return (
    <div className="flex flex-col gap-4">
      <SettingsCard className="px-1 py-1">
        {mockStatuses.map((group) => (
          <React.Fragment key={group.category}>
            <CategoryHeader
              label={group.category}
              onAdd={() => setCreating(true)}
            />
            {group.items.map((status) => (
              <SettingsListRow
                key={status.id}
                icon={<CircleDotIcon />}
                iconColor={status.color}
                name={status.name}
                tag={
                  status.isDefault ? (
                    <Badge variant="secondary" size="sm">Default</Badge>
                  ) : null
                }
                count={<span className="tabular-nums">{status.issueCount} issues</span>}
                menu={
                  <>
                    <DropdownMenuItem>Edit status…</DropdownMenuItem>
                    <DropdownMenuItem>Set as default</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">Delete status</DropdownMenuItem>
                  </>
                }
              />
            ))}
          </React.Fragment>
        ))}
        {created.map((name) => (
          <SettingsListRow
            key={name}
            icon={<CircleDotIcon />}
            iconColor="var(--c-indigo)"
            name={name}
            count={<span className="tabular-nums">0 issues</span>}
          />
        ))}
        {creating ? (
          <InlineCreateRow
            placeholderName="Status name"
            placeholderDescription="What this stage means"
            onCancel={() => setCreating(false)}
            onCreate={(name) => {
              setCreated((names) => [...names, name])
              setCreating(false)
            }}
          />
        ) : null}
      </SettingsCard>
      <div className="flex items-center gap-2 px-3">
        <Button variant="outline" size="xs" onClick={() => setCreating(true)}>
          <PlusIcon /> Add status
        </Button>
        <span className="text-xs text-fg-3 tabular-nums">
          {mockStatuses.reduce((total, group) => total + group.items.length, 0) + created.length}{' '}
          statuses across {mockStatuses.length} groups
        </span>
      </div>
    </div>
  )
}

function OtherPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-6">
      <SettingsSection title={title}>
        <SettingsCard>
          <SettingsRow label="Display name" description="How your name appears across the workspace">
            <Input defaultValue="Mahmoud" aria-label="Display name" className="h-control w-[180px]" />
          </SettingsRow>
          <SettingsRow label="Email" description="Used for mentions, digests and sign-in">
            <Input
              defaultValue="mahmoud@mahmoudw.com"
              aria-label="Email"
              className="h-control w-[220px]"
            />
          </SettingsRow>
          <SettingsRow label="Public profile" description="Show your role and recent activity">
            <Switch defaultChecked aria-label="Public profile" />
          </SettingsRow>
        </SettingsCard>
      </SettingsSection>
      <SettingsSection title="Workspace defaults">
        <SettingsCard>
          <SettingsRow label="Shared with the team" description="Inherit from the workspace unless overridden">
            <Switch defaultChecked aria-label="Shared with the team" />
          </SettingsRow>
          <SettingsRow label="Weekly summary" description="One email every Monday at 9am">
            <Switch aria-label="Weekly summary" />
          </SettingsRow>
        </SettingsCard>
      </SettingsSection>
    </div>
  )
}

export default function SettingsDemo() {
  const [active, setActive] = React.useState('preferences')
  const current = settingsNav
    .flatMap((group) => group.items)
    .find((item) => item.id === active)
  const info =
    settingsPages[active] ?? {
      title: current?.label ?? 'Settings',
      description: `Manage ${current?.label.toLowerCase() ?? 'workspace'} settings for this workspace.`,
    }

  return (
    <div className="flex flex-col gap-2">
      <div className="h-[520px] overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-window shadow-panel">
        <SettingsLayout
          title={info.title}
          description={info.description}
          nav={settingsNav}
          active={active}
          onNavigate={setActive}
          onBack={() => undefined}
        >
          {active === 'labels' ? (
            <LabelsPage />
          ) : active === 'statuses' ? (
            <StatusesPage />
          ) : active === 'preferences' ? (
            <PreferencesPage />
          ) : (
            <OtherPage title={info.title} />
          )}
        </SettingsLayout>
      </div>
      <p className="text-xs text-fg-3">
        A 220-wide settings sidebar and a 640 card column. Preferences, Labels and
        Statuses each render their own rows; edit a value and it stays.
      </p>
    </div>
  )
}
