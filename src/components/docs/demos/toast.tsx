import * as React from 'react'
import {
  CircleCheckIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { toast } from '#/components/ui/toast'

function ToastCard({
  icon,
  title,
  description,
  action,
  tone,
}: {
  icon: React.ReactNode
  title: string
  description: string
  action?: string
  tone?: 'destructive'
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border-[0.5px] border-line-floating bg-floating p-3 shadow-menu">
      <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center ${tone === 'destructive' ? 'text-destructive' : 'text-fg-3'}`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-fg-1">{title}</p>
        <p className="mt-0.5 text-xs text-fg-3">{description}</p>
      </div>
      {action ? (
        <button type="button" className="shrink-0 text-xs text-fg-2 underline underline-offset-2">
          {action}
        </button>
      ) : null}
    </div>
  )
}

export default function ToastDemo() {
  const [fired, setFired] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        <ToastCard
          icon={<CircleCheckIcon className="text-success" />}
          title="Issue created"
          description="MAH-42 · Fix board card shadow in light theme"
          action="View issue"
        />
        <ToastCard
          icon={<TriangleAlertIcon />}
          title="Offline"
          description="Changes are queued and will sync when the connection returns."
        />
        <ToastCard
          icon={<OctagonXIcon />}
          title="Could not save issue"
          description="Check your connection and try again."
          tone="destructive"
          action="Retry"
        />
        <ToastCard
          icon={<Loader2Icon className="animate-spin" />}
          title="Importing issues"
          description="1,240 of 2,950 rows · about 40 seconds left"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="xs"
          onClick={() => {
            toast.add({
              type: 'success',
              title: 'Saved',
              description: 'The project name was updated.',
            })
            setFired('success')
          }}
        >
          Fire success
        </Button>
        <Button
          size="xs"
          variant="outline"
          onClick={() => {
            toast.add({
              type: 'error',
              title: 'Could not save',
              description: 'Check your connection and try again.',
            })
            setFired('error')
          }}
        >
          Fire error
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            toast.add({
              title: 'Reminder set',
              description: 'You will be reminded tomorrow at 9:00 AM.',
              actionProps: { children: 'View' },
            })
            setFired('reminder')
          }}
        >
          Fire reminder
        </Button>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {fired
          ? `Fired a ${fired} toast through the app manager — it appears bottom-right with a four-second dwell.`
          : '384-wide floating card: status icon at 16, text at 48, action link and close.'}
      </p>
    </div>
  )
}
