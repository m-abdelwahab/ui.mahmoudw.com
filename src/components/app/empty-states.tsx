import { cn } from "cn"
import { PinIcon, XIcon } from "#/components/icons/icon"

import { Button } from "#/components/ui/button.tsx"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "#/components/ui/empty.tsx"
import { Kbd } from "#/components/ui/kbd.tsx"

/* ==========================================================================
   Empty states (spec §5.5):

   - centred outline illustration (stroke = fg-3) → title 13/500 →
     explanation (12/450 fg-3, ≈340 measure) → primary pill with shortcut
     keycaps + secondary "Documentation"
   - pinned-docs: dashed container (pad 32 40, gap 16, pin icon, two pills,
     dismiss ✕)
   - inbox detail empty ("N unread notifications") and search empty
   ========================================================================== */

/* --------------------------------------------------------------------------
   Illustrations — simple outline SVGs, stroke follows text-fg-3
   -------------------------------------------------------------------------- */

const illustrationProps = {
  width: 88,
  height: 88,
  viewBox: "0 0 88 88",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "text-fg-3",
} as const

/** Issues: stacked list card with a done check. */
function IssuesIllustration() {
  return (
    <svg {...illustrationProps}>
      <rect x="16" y="18" width="56" height="52" rx="8" />
      <path d="M28 34h24" />
      <path d="M28 44h32" />
      <path d="M28 54h18" />
      <circle cx="64" cy="54" r="9" />
      <path d="m60.5 54 2.5 2.5 4.5-4.5" />
    </svg>
  )
}

/** Inbox detail: tray with a notification dot. */
function InboxIllustration() {
  return (
    <svg {...illustrationProps}>
      <path d="M18 24a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v40a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" />
      <path d="M18 52h14l5 7h14l5-7h14" />
      <circle cx="66" cy="22" r="5" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Search: magnifier over tiles. */
function SearchIllustration() {
  return (
    <svg {...illustrationProps}>
      <rect x="14" y="14" width="24" height="24" rx="5" />
      <rect x="50" y="14" width="24" height="24" rx="5" />
      <rect x="14" y="50" width="24" height="24" rx="5" />
      <rect x="50" y="50" width="24" height="24" rx="5" />
      <circle cx="44" cy="44" r="13" className="text-fg-2" />
      <path d="m53.5 53.5 8 8" className="text-fg-2" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Variants
   -------------------------------------------------------------------------- */

/** Team issues empty: primary "Create new issue" pill with the C keycap. */
function IssuesEmpty({
  onCreateIssue,
  onOpenDocumentation,
  title = "Nothing here yet",
  description = "Issues you create for this team will show up here.",
  className,
}: {
  onCreateIssue?: () => void
  onOpenDocumentation?: () => void
  title?: string
  description?: string
  className?: string
}) {
  return (
    <Empty className={className}>
      <EmptyHeader>
        <EmptyMedia>
          <IssuesIllustration />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row items-center justify-center gap-2">
        <Button variant="default" size="sm" onClick={onCreateIssue}>
          Create new issue
          <Kbd className="border-none bg-current/20 text-current">C</Kbd>
        </Button>
        <Button variant="secondary" size="sm" onClick={onOpenDocumentation}>
          Documentation
        </Button>
      </EmptyContent>
    </Empty>
  )
}

/** Documents pinned zone: dashed container, pad 32 40, gap 16. */
function PinnedDocsEmpty({
  onPinRecent,
  onChooseDocuments,
  onDismiss,
  className,
}: {
  onPinRecent?: () => void
  onChooseDocuments?: () => void
  onDismiss?: () => void
  className?: string
}) {
  return (
    <div className={cn("relative", className)}>
      <Empty variant="dashed" className="gap-4 px-10 py-8">
        <EmptyHeader>
          <EmptyMedia>
            <PinIcon className="size-3.5" aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>Pinned documents will show up here</EmptyTitle>
          <EmptyDescription>
            Keep the documents you go back to most at the top
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row items-center justify-center gap-2">
          <Button variant="secondary" size="sm" onClick={onPinRecent}>
            Pin most recent
          </Button>
          <Button variant="secondary" size="sm" onClick={onChooseDocuments}>
            Choose documents
          </Button>
        </EmptyContent>
      </Empty>
      {onDismiss ? (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant outline-none focus-visible:outline-1 focus-visible:outline-ring"
        >
          <XIcon className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}

/**
 * Inbox detail pane empty: "N unread notifications" illustration
 * (spec §7.5 — triage variant passes onCreateTriage for
 * "+ Create triage issue").
 */
function InboxDetailEmpty({
  unreadCount = 0,
  onCreateTriage,
  title,
  description,
  className,
}: {
  unreadCount?: number
  onCreateTriage?: () => void
  title?: string
  description?: string
  className?: string
}) {
  const resolvedTitle =
    title ??
    (unreadCount > 0 ? `${unreadCount} unread notifications` : "You're all caught up")
  const resolvedDescription =
    description ??
    (unreadCount > 0
      ? "Select a notification on the left to see what it's about."
      : "New notifications will appear in the list on the left.")
  return (
    <Empty className={cn("h-full", className)}>
      <EmptyHeader>
        <EmptyMedia>
          <InboxIllustration />
        </EmptyMedia>
        <EmptyTitle>{resolvedTitle}</EmptyTitle>
        <EmptyDescription>{resolvedDescription}</EmptyDescription>
      </EmptyHeader>
      {onCreateTriage ? (
        <EmptyContent className="flex-row items-center justify-center gap-2">
          <Button variant="secondary" size="sm" onClick={onCreateTriage}>
            Create triage issue
          </Button>
        </EmptyContent>
      ) : null}
    </Empty>
  )
}

/** Search page empty: magnifier over tiles. */
function SearchEmpty({
  query,
  className,
}: {
  query?: string
  className?: string
}) {
  return (
    <Empty className={className}>
      <EmptyHeader>
        <EmptyMedia>
          <SearchIllustration />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          {query
            ? `Nothing matches “${query}”. Try a different search or check the spelling.`
            : "Try a different search or check the spelling."}
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export { IssuesEmpty, PinnedDocsEmpty, InboxDetailEmpty, SearchEmpty }
