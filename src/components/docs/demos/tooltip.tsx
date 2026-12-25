import { CopyIcon, InfoIcon, LinkIcon, Trash2Icon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { Kbd } from '#/components/ui/kbd'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip'

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger render={<Button variant="secondary" size="icon-sm" aria-label="Copy link" />}>
              <LinkIcon />
            </TooltipTrigger>
            <TooltipContent>Copy link to issue</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger render={<Button variant="secondary" size="icon-sm" aria-label="Duplicate issue" />}>
              <CopyIcon />
            </TooltipTrigger>
            <TooltipContent>
              Duplicate issue <Kbd>⌘D</Kbd>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Delete issue" />}>
              <Trash2Icon />
            </TooltipTrigger>
            <TooltipContent side="bottom">Delete issue</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="secondary" size="sm" />
              }
            >
              <InfoIcon /> Why this matters
            </TooltipTrigger>
            <TooltipContent side="right" className="max-w-56">
              Hover and focus both open it; the label never carries a click target
              of its own.
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="flex items-center gap-2 rounded-lg border-[0.5px] border-line-chip px-2 py-2 text-xs text-fg-3">
          <span>Tooltip delay</span>
          <Kbd>≈440ms</Kbd>
          <span aria-hidden="true">·</span>
          <span>closes instantly</span>
          <span aria-hidden="true">·</span>
          <span>Esc dismisses</span>
        </div>

        <p className="text-xs text-fg-3">
          Four placements: top, top with a keycap, bottom and right. Trigger with
          hover or keyboard focus, then Tab away to close.
        </p>
      </div>
    </TooltipProvider>
  )
}
