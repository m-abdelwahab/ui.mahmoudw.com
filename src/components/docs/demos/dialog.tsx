import * as React from 'react'
import { FolderPlusIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog'
import { Field, FieldDescription, FieldLabel } from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { Switch } from '#/components/ui/switch'

export default function DialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState('Atlas Design System')
  const [summary, setSummary] = React.useState('Tokens, primitives and the component gallery.')
  const [isPrivate, setIsPrivate] = React.useState(false)
  const [saved, setSaved] = React.useState<string | null>(null)

  function save() {
    setSaved(`${name} · ${isPrivate ? 'private' : 'workspace-wide'}`)
    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-2">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button size="sm" />} className="self-start">
          <FolderPlusIcon /> New project
        </DialogTrigger>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Create a project</DialogTitle>
            <DialogDescription>
              Projects group issues into a cycle and keep the docs beside the work.
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="flex flex-col gap-3">
            <Field>
              <FieldLabel htmlFor="dialog-name">Project name</FieldLabel>
              <Input
                id="dialog-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <FieldDescription>Shown in the sidebar and the page header.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="dialog-summary">Summary</FieldLabel>
              <Input
                id="dialog-summary"
                value={summary}
                onChange={(event) => setSummary(event.target.value)}
              />
            </Field>
            <div className="flex items-center justify-between gap-3 rounded-md border-[0.5px] border-line-chip px-2.5 py-2">
              <div>
                <p className="text-xs font-medium text-fg-1">Private project</p>
                <p className="text-2xs text-fg-3">Only invited members can open it.</p>
              </div>
              <Switch
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
                aria-label="Private project"
              />
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose render={<Button variant="ghost" size="lg" />}>
              Cancel
            </DialogClose>
            <Button size="lg" disabled={!name.trim()} onClick={save}>
              Create project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p className="text-xs text-fg-3" role="status">
        {saved
          ? `Created ${saved}.`
          : 'Open the dialog: focus is trapped, Esc closes, and the footer holds one primary action.'}
      </p>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2 text-xs text-fg-3">
        Dialog surface r12 · one 24px inset shared by header, body and footer · 0.5px floating hairline · neutral scrim.
      </div>
    </div>
  )
}
