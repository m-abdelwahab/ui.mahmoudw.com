import * as React from 'react'
import { ChevronRightIcon, PlusIcon, UserPlusIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Input } from '#/components/ui/input'
import { Progress } from '#/components/ui/progress'

const MEMBERS = ['AP', 'LT', 'MO', 'SW']

export default function CardDemo() {
  const [notes, setNotes] = React.useState(3)
  const [invites, setInvites] = React.useState<string[]>([])
  const [email, setEmail] = React.useState('')

  function invite() {
    const value = email.trim()
    if (!value) return
    setInvites((items) => [...items, value])
    setEmail('')
  }

  return (
    <div className="flex flex-col gap-2">
      <Card size="sm">
        <CardHeader>
          <CardTitle>Weekly review</CardTitle>
          <CardDescription>Every Friday at 4pm · Design team</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="Open weekly review">
              <ChevronRightIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary" size="sm">Recurring</Badge>
            <Badge variant="outline" size="sm">Team</Badge>
            <Badge variant="outline" size="sm">{notes} notes</Badge>
          </div>
          <p className="mt-2 text-xs text-fg-3">
            Review the open decisions, then pick the one thing shipping next week.
          </p>
        </CardContent>
        <CardFooter className="justify-between text-xs text-fg-4">
          Updated 2h ago
          <Button variant="ghost" size="xs" onClick={() => setNotes((n) => n + 1)}>
            <PlusIcon data-icon="inline-start" /> Add note
          </Button>
        </CardFooter>
      </Card>

      <Card size="sm">
        <CardHeader>
          <CardTitle>Atlas Design System</CardTitle>
          <CardDescription>Cycle 24 · 18 of 25 issues done</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Progress value={72} aria-label="Atlas progress">
            <span className="text-xs text-fg-3">Cycle progress</span>
          </Progress>
          <div className="flex items-center justify-between gap-2">
            <div className="flex -space-x-1.5">
              {MEMBERS.map((initials) => (
                <Avatar key={initials} className="size-6 ring-1 ring-line-panel">
                  <AvatarFallback className="text-[9px]">{initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-2xs text-fg-3">Due Dec 1</span>
          </div>
        </CardContent>
        <CardFooter className="text-xs text-fg-3">
          <span className="truncate">
            {invites.length ? `Invited ${invites.join(', ')}` : '4 members · 2 waiting on review'}
          </span>
        </CardFooter>
      </Card>

      <div className="flex items-center gap-1.5">
        <Input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') invite()
          }}
          placeholder="teammate@mahmoudw.com"
          aria-label="Invite by email"
          className="h-7"
        />
        <Button size="xs" variant="secondary" disabled={!email.trim()} onClick={invite}>
          <UserPlusIcon /> Invite
        </Button>
      </div>
    </div>
  )
}
