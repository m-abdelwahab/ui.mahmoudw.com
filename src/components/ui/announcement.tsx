"use client"

/**
 * Dismissible announcement bar / pill.
 *
 * Behaviour adapted from BoardUI's Announcement
 * (https://www.boardui.com/components/announcement).
 * Copyright (c) 2026 Mertcan Dundar Esmergul (BoardUI) — MIT licence.
 * Rebuilt as a banner with tag, message, link and dismiss.
 */

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

import { ArrowUpRightIcon, XIcon } from "#/components/icons/icon"
import { Badge } from "#/components/ui/badge"

export interface AnnouncementAction {
  label: string
  href?: string
  onClick?: () => void
}

export interface AnnouncementProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "id" | "title"> {
  /** Stable identity used to remember a dismissal. */
  id: string
  /** Small label before the message, such as "New" or "Changelog". */
  tag?: React.ReactNode
  /** The announcement copy. */
  message: React.ReactNode
  /** Optional inline link or action. */
  action?: AnnouncementAction
  /** Status colour carried by the hairline, tag and glyph. */
  variant?: "info" | "success" | "warning"
  /** Full-width bar, inline strip, or compact floating pill. */
  appearance?: "bar" | "inline" | "pill"
  /** Shows the close button. */
  dismissible?: boolean
  /** Controlled dismissed state. */
  dismissed?: boolean
  /** Called after a dismissal. */
  onDismiss?: () => void
  /** localStorage prefix; the id is appended to it. */
  storageKey?: string
  /** Accessible name for the region. */
  label?: string
}

const DEFAULT_STORAGE_PREFIX = "demo:announcement"

function storage() {
  try {
    if (typeof window === "undefined") return null
    return window.localStorage
  } catch {
    return null
  }
}

export function announcementKey(
  id: string,
  prefix: string = DEFAULT_STORAGE_PREFIX
) {
  return `${prefix}:${id}`
}

export function isAnnouncementDismissed(
  id: string,
  prefix: string = DEFAULT_STORAGE_PREFIX
) {
  return storage()?.getItem(announcementKey(id, prefix)) === "1"
}

export function dismissAnnouncement(
  id: string,
  prefix: string = DEFAULT_STORAGE_PREFIX
) {
  storage()?.setItem(announcementKey(id, prefix), "1")
}

export function restoreAnnouncement(
  id: string,
  prefix: string = DEFAULT_STORAGE_PREFIX
) {
  storage()?.removeItem(announcementKey(id, prefix))
}

function Announcement({
  id,
  tag,
  message,
  action,
  variant = "info",
  appearance = "inline",
  dismissible = true,
  dismissed,
  onDismiss,
  storageKey = DEFAULT_STORAGE_PREFIX,
  label = "Announcement",
  className,
  ...props
}: AnnouncementProps) {
  const reduced = useReducedMotion() ?? false
  const controlled = dismissed !== undefined
  const [hidden, setHidden] = React.useState(false)

  React.useEffect(() => {
    if (controlled) return
    setHidden(isAnnouncementDismissed(id, storageKey))
  }, [controlled, id, storageKey])

  const visible = controlled ? !dismissed : !hidden

  function dismiss() {
    if (!controlled) {
      setHidden(true)
      dismissAnnouncement(id, storageKey)
    }
    onDismiss?.()
  }

  const tone =
    variant === "success"
      ? "border-success/40 bg-success/10"
      : variant === "warning"
        ? "border-status-in-progress/50 bg-status-in-progress/10"
        : "border-line-chip bg-raised"

  const shape =
    appearance === "bar"
      ? "rounded-none border-x-0 border-t-0 px-3"
      : appearance === "pill"
        ? "inline-flex w-fit max-w-full rounded-lg border-[0.5px] bg-floating px-2.5 shadow-button"
        : "rounded-lg border-[0.5px] px-2.5"

  const actionNode = action ? (
    action.href ? (
      <a
        href={action.href}
        onClick={action.onClick}
        className="inline-flex shrink-0 items-center gap-0.5 rounded-xs text-xs font-medium text-fg-1 underline-offset-3 outline-none hover:underline focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-2"
      >
        {action.label}
        <ArrowUpRightIcon className="size-3" />
      </a>
    ) : (
      <button
        type="button"
        onClick={action.onClick}
        className="inline-flex shrink-0 items-center gap-0.5 rounded-xs text-xs font-medium text-fg-1 underline-offset-3 outline-none hover:underline focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-2"
      >
        {action.label}
        <ArrowUpRightIcon className="size-3" />
      </button>
    )
  ) : null

  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.div
          initial={false}
          exit={{
            opacity: 0,
            height: 0,
            marginTop: 0,
            marginBottom: 0,
          }}
          transition={{ duration: reduced ? 0 : 0.18, ease: [0.2, 0.8, 0.2, 1] }}
          className="overflow-hidden"
        >
          <div
            data-slot="announcement"
            data-variant={variant}
            data-appearance={appearance}
            role="region"
            aria-label={label}
            className={cn(
              "flex min-h-8 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-[0.5px] border-line-chip py-1.5 text-xs",
              tone,
              shape,
              className
            )}
            {...props}
          >
            {tag ? (
              <Badge
                size="sm"
                variant="outline"
                className={cn(
                  "shrink-0",
                  variant === "success" && "border-success/40 text-success",
                  variant === "warning" &&
                    "border-status-in-progress/50 text-status-in-progress"
                )}
              >
                {tag}
              </Badge>
            ) : null}
            <p className="min-w-0 flex-1 text-fg-2">{message}</p>
            {actionNode}
            {dismissible ? (
              <button
                type="button"
                aria-label="Dismiss announcement"
                onClick={dismiss}
                className="-mr-1 inline-flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 outline-none transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:duration-instant"
              >
                <XIcon className="size-3.5" />
              </button>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export { Announcement }
