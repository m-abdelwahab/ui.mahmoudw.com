import * as React from 'react'

import { ChevronDownIcon, CopyIcon, MoreHorizontalIcon, PlusIcon } from '#/components/icons/icon'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { ButtonGroup, SplitButton } from '#/components/ui/button-group'

export default function ButtonGroupDemo() {
  const [log, setLog] = React.useState('Ready')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Issue actions</h3>
        <Badge variant="secondary" size="sm">
          4 splits · 1 group
        </Badge>
      </div>

      <p className="text-2xs text-fg-3">
        One joined control: shared outer corners, no gap, a 1px seam (border
        colour on outline, contrasting hairline on filled variants).
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <SplitButton
          label="New issue"
          menuLabel="More ways to create an issue"
          onAction={() => setLog('Created ENG-128 · Command menu geometry')}
          items={[
            { label: 'New issue', shortcut: 'C', onSelect: () => setLog('New issue') },
            { label: 'New sub-issue', shortcut: '⌥C', onSelect: () => setLog('New sub-issue') },
            { label: 'Add to cycle', shortcut: '⇧C', onSelect: () => setLog('Added to Cycle 24') },
            { label: 'Delete draft', destructive: true, onSelect: () => setLog('Draft deleted') },
          ]}
        />
        <SplitButton
          variant="secondary"
          label="Assign"
          menuLabel="More assignment options"
          onAction={() => setLog('Assigned to Ana Petrov')}
          items={[
            { label: 'Assign to me', shortcut: 'I', onSelect: () => setLog('Assigned to me') },
            { label: 'Assign to Ana', onSelect: () => setLog('Assigned to Ana Petrov') },
            { label: 'Remove assignee', onSelect: () => setLog('Assignee removed') },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SplitButton
          variant="outline"
          size="lg"
          label="Publish release"
          menuLabel="More publish options"
          onAction={() => setLog('Release v4.2 published')}
          items={[
            { label: 'Publish as draft', onSelect: () => setLog('Published as draft') },
            { label: 'Schedule for Monday', onSelect: () => setLog('Scheduled for Monday') },
            { label: 'Cancel release', destructive: true, onSelect: () => setLog('Release cancelled') },
          ]}
        />
        <SplitButton
          label="Save view"
          menuLabel="More view options"
          disabled
          items={[{ label: 'Save as new view' }, { label: 'Discard changes' }]}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3">Attached group — one shared edge</span>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              <CopyIcon data-icon="inline-start" />
              Copy
            </Button>
            <Button variant="outline" size="sm">
              Move
            </Button>
            <Button variant="outline" size="sm">
              <MoreHorizontalIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup orientation="vertical">
            <Button variant="secondary" size="xs" aria-label="Add row">
              <PlusIcon />
            </Button>
            <Button variant="secondary" size="xs" aria-label="More row actions">
              <ChevronDownIcon />
            </Button>
          </ButtonGroup>
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {log}
      </p>
    </div>
  )
}
