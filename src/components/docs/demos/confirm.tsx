import * as React from 'react'
import { FolderInputIcon, Trash2Icon } from '#/components/icons/icon'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '#/components/ui/alert-dialog'
import { Button } from '#/components/ui/button'
import { ConfirmDialog } from '#/components/app/confirm-dialog'
import { mockIssues } from '#/demo/issues'

const AFFECTED = mockIssues.slice(0, 4)

export default function ConfirmDemo() {
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [archiveOpen, setArchiveOpen] = React.useState(false)
  const [note, setNote] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button variant="destructive" size="sm" onClick={() => setDeleteOpen(true)}>
          <Trash2Icon /> Delete issue
        </Button>
        <Button variant="outline" size="sm" onClick={() => setArchiveOpen(true)}>
          <FolderInputIcon /> Archive project
        </Button>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title='Delete "MAH-33 ‒ Reminder flow"?'
        description="This issue will be removed from the project. You can restore it from the archive."
        confirmLabel="Delete issue"
        onConfirm={() => setNote('Deleted MAH-33. It stays in the archive for 30 days.')}
      />

      <AlertDialog open={archiveOpen} onOpenChange={setArchiveOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive “Atlas Design System”?</AlertDialogTitle>
            <AlertDialogDescription>
              Four open issues will move to the archive with the project. Nothing is
              deleted, and you can restore the whole project later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            {/* Content block inside the dialog inset: r6 (the 12px surface
               radius derived down to the block), chip hairline, 4px row inset. */}
            <div className="flex flex-col overflow-hidden rounded-sm border-[0.5px] border-line-block bg-raised p-1">
              {AFFECTED.map((issue) => (
                <div
                  key={issue.id}
                  className="flex h-7 items-center gap-2 px-1.5 text-xs text-fg-2"
                >
                  <span className="text-2xs text-fg-3 tabular-nums">{issue.identifier}</span>
                  <span className="min-w-0 flex-1 truncate">{issue.title}</span>
                </div>
              ))}
            </div>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => setNote('Archived Atlas Design System with 4 open issues.')}
            >
              Archive project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <p className="text-xs text-fg-3" role="status">
        {note ?? 'Both dialogs name the object, state recoverability and keep Cancel first in focus order.'}
      </p>
    </div>
  )
}
