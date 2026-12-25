import * as React from 'react'
import { FileTextIcon, ImageIcon, PaperclipIcon, PlusIcon, XIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from '#/components/ui/attachment'

interface PickedFile {
  id: number
  name: string
  size: string
  state: 'done' | 'uploading' | 'error'
}

const INITIAL: PickedFile[] = [
  { id: 1, name: 'token-audit.pdf', size: '2.4 MB', state: 'done' },
  { id: 2, name: 'contrast-report.csv', size: '184 KB', state: 'done' },
  { id: 3, name: 'hero-shot.png', size: '1.8 MB', state: 'uploading' },
  { id: 4, name: 'broken-export.zip', size: '0 KB', state: 'error' },
]

export default function FilePickerDemo() {
  const [files, setFiles] = React.useState(INITIAL)
  const [nextId, setNextId] = React.useState(5)

  function add() {
    setFiles((items) => [
      ...items,
      { id: nextId, name: `notes-${nextId}.md`, size: '12 KB', state: 'done' },
    ])
    setNextId((value) => value + 1)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">{files.length} attachments</span>
        <Button variant="outline" size="xs" onClick={add}>
          <PlusIcon /> Attach file
        </Button>
      </div>

      <AttachmentGroup className="flex-col items-stretch gap-2 overflow-visible">
        {files.map((file) => (
          <Attachment key={file.id} state={file.state} size="sm" aria-label={file.name} className="w-full">
            <AttachmentMedia variant={file.name.endsWith('.png') ? 'image' : 'icon'}>
              {file.name.endsWith('.png') ? <ImageIcon /> : <FileTextIcon />}
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{file.name}</AttachmentTitle>
              <AttachmentDescription>
                {file.state === 'uploading'
                  ? 'Uploading… 64%'
                  : file.state === 'error'
                    ? 'Upload failed. Try again.'
                    : `${file.size} · added just now`}
              </AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label={`Remove ${file.name}`}
                onClick={() => setFiles((items) => items.filter((item) => item.id !== file.id))}
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </AttachmentGroup>

      {!files.length ? (
        <button
          type="button"
          onClick={add}
          className="flex h-16 flex-col items-center justify-center gap-1 rounded-md border-[0.5px] border-dashed border-line-block text-xs text-fg-3 hover:bg-row-hover"
        >
          <PaperclipIcon />
          Drop files or click to attach
        </button>
      ) : null}

      <p className="text-xs text-fg-3" role="status">
        One row per file: title, size, state and a remove action. Uploading and
        error rows keep the same height.
      </p>
    </div>
  )
}
