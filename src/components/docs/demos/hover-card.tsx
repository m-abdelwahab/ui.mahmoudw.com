import { AtSignIcon, MailIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Separator } from '#/components/ui/separator'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '#/components/ui/hover-card'

export default function HoverCardDemo() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-6 text-fg-2">
        Send the draft to{' '}
        <HoverCard>
          <HoverCardTrigger
            render={
              <button
                type="button"
                className="inline cursor-default font-medium text-fg-1 underline-offset-3 hover:underline"
              />
            }
          >
            @Ana Petrov
          </HoverCardTrigger>
          <HoverCardContent className="w-72">
            <div className="flex items-center gap-3">
              <Avatar className="size-9">
                <AvatarFallback className="text-xs">AP</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-fg-1">Ana Petrov</div>
                <div className="truncate text-xs text-fg-3">Design engineer · Atlas</div>
              </div>
              <Badge variant="secondary" size="sm" className="ml-auto">Online</Badge>
            </div>
            <Separator className="my-2" />
            <div className="flex flex-col gap-1 text-xs text-fg-3">
              <span className="flex items-center gap-1.5">
                <MailIcon className="size-3.5" /> ana@mahmoudw.com
              </span>
              <span className="flex items-center gap-1.5">
                <AtSignIcon className="size-3.5" /> @ana
              </span>
            </div>
            <div className="mt-2 flex flex-col gap-1 rounded-md bg-raised p-2 text-2xs text-fg-3">
              <span className="font-medium text-fg-2">Recently active</span>
              <span>MAH-41 · token coverage · 2h ago</span>
              <span>Atlas cycle review · yesterday</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <Button size="xs" variant="secondary">Assign issue</Button>
              <Button size="xs" variant="ghost">Open profile</Button>
            </div>
          </HoverCardContent>
        </HoverCard>{' '}
        before Friday.
      </p>

      <p className="text-sm leading-6 text-fg-2">
        The cycle lives in{' '}
        <HoverCard>
          <HoverCardTrigger
            render={
              <button
                type="button"
                className="inline cursor-default font-medium text-fg-1 underline-offset-3 hover:underline"
              />
            }
          >
            Atlas Design System
          </HoverCardTrigger>
          <HoverCardContent side="top" className="w-64">
            <div className="text-sm font-medium text-fg-1">Atlas Design System</div>
            <p className="mt-1 text-xs text-fg-3">
              Cycle 24 · 18 of 25 issues done · 72% complete.
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <Badge variant="outline" size="sm">Design</Badge>
              <Badge variant="outline" size="sm">Docs</Badge>
              <span className="ml-auto text-2xs text-fg-4">Due Dec 1</span>
            </div>
          </HoverCardContent>
        </HoverCard>{' '}
        with the docs.
      </p>

      <p className="text-xs text-fg-3">
        Hover or focus a mention; the card opens after a short delay and closes on
        Esc. Two examples: a person and a project.
      </p>
    </div>
  )
}
