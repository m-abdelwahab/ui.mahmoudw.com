import * as React from 'react'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Button } from '#/components/ui/button'
import { Textarea } from '#/components/ui/textarea'

const MAX = 280

export default function TextareaDemo() {
  const [value, setValue] = React.useState(
    'The dark table passes now. I would check the two intensity steps before closing MAH-41.',
  )
  const [comments, setComments] = React.useState<string[]>([
    'Pinned the contrast report to the issue.',
  ])

  const over = value.length > MAX

  function send() {
    if (!value.trim() || over) return
    setComments((items) => [value.trim(), ...items])
    setValue('')
  }

  return (
    <div className="flex flex-col gap-2">
      {comments.map((comment, index) => (
        <div key={`${comment}-${index}`} className="flex gap-2">
          <Avatar className="mt-0.5 size-5">
            <AvatarFallback className="text-[8px]">MW</AvatarFallback>
          </Avatar>
          <p className="min-w-0 flex-1 rounded-md bg-raised px-2 py-1.5 text-xs text-fg-2">
            {comment}
          </p>
        </div>
      ))}

      <div className="flex flex-col gap-1.5 rounded-lg border-[0.5px] border-line-chip p-2">
        <Textarea
          aria-label="Comment"
          placeholder="Leave a comment…  Use @ to mention someone."
          value={value}
          rows={3}
          aria-invalid={over || undefined}
          onChange={(event) => setValue(event.target.value)}
          className="border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
        />
        <div className="flex items-center gap-1.5">
          <span className={`text-2xs tabular-nums ${over ? 'text-destructive' : 'text-fg-3'}`}>
            {value.length} / {MAX}
          </span>
          <span className="text-2xs text-fg-4">**bold** · `code`</span>
          <Button
            size="xs"
            className="ml-auto"
            disabled={!value.trim() || over}
            onClick={send}
          >
            Comment
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Textarea
          aria-label="Invalid comment"
          aria-invalid
          defaultValue="Too short."
          rows={2}
          className="w-32"
        />
        <Textarea
          aria-label="Disabled comment"
          disabled
          defaultValue="Locked while saving."
          rows={2}
          className="w-32"
        />
        <span className="text-xs text-fg-3">
          {over ? 'Over the limit by ' + (value.length - MAX) + ' characters.' : 'Field-sizing content; min height 64.'}
        </span>
      </div>
    </div>
  )
}
