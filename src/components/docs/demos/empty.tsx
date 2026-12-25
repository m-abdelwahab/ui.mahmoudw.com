import * as React from 'react'

import { Button } from '#/components/ui/button'
import {
  IssuesEmpty,
  PinnedDocsEmpty,
} from '#/components/app/empty-states'

export default function EmptyDemo() {
  const [note, setNote] = React.useState<string | null>(null)
  const [pinnedVisible, setPinnedVisible] = React.useState(true)

  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-lg border-[0.5px] border-line-chip bg-raised">
        {pinnedVisible ? (
          <PinnedDocsEmpty
            onPinRecent={() => setNote('Pinned the most recent document.')}
            onChooseDocuments={() => setNote('Document picker opened.')}
            onDismiss={() => {
              setPinnedVisible(false)
              setNote('Dismissed the pinned zone.')
            }}
          />
        ) : (
          <div className="flex items-center justify-between gap-2 p-3">
            <p className="text-xs text-fg-3">Pinned zone dismissed.</p>
            <Button variant="outline" size="xs" onClick={() => setPinnedVisible(true)}>
              Restore
            </Button>
          </div>
        )}
      </div>

      <IssuesEmpty
        onCreateIssue={() => setNote('New issue composer opened.')}
        onOpenDocumentation={() => setNote('Documentation opened.')}
      />

      <p className="text-xs text-fg-3" role="status">
        {note ?? 'Two empty screens: the dashed pinned-docs zone and the issues illustration.'}
      </p>
    </div>
  )
}
