/**
 * Error screen.
 *
 * Behaviour adapted from Limeplay's ErrorScreen
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors): replaces the frame with a role="alert" message, the native
 * MediaError code and a retry action. Native <video>/<audio> only, so no
 * Shaka categories.
 */
import * as React from "react"
import { AlertCircleIcon as AlertGlyph } from "@hugeicons/core-free-icons"
import { cn } from "cn"

import { Icon } from "#/components/icons/icon"
import { Button } from "#/components/ui/button"

import { describeMediaError, type MediaErrorInfo } from "./error"
import { useMediaPlayer } from "./media-player"

export interface ErrorScreenProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overrides the title derived from the MediaError code. */
  title?: string
  /** Overrides the description derived from the MediaError code. */
  description?: string
  /** Replaces the default retry button; `null` hides it. */
  action?: React.ReactNode
  /** Custom error details (e.g. an API failure), used when the element has none. */
  details?: MediaErrorInfo
}

const ErrorScreen = React.forwardRef<HTMLDivElement, ErrorScreenProps>(
  function ErrorScreen(
    { action, className, description, details, title, ...props },
    ref
  ) {
    const { error, reload, tone } = useMediaPlayer()
    if (!error && !details) return null

    const info = details ?? describeMediaError(error)
    const mediaTone = tone === "media"

    return (
      <div
        ref={ref}
        role="alert"
        aria-live="assertive"
        data-slot="error-screen"
        className={cn(
          "absolute inset-0 z-30 flex items-center justify-center p-4",
          mediaTone ? "bg-(--media-scrim-strong) text-on-solid" : "bg-panel text-fg-1",
          className
        )}
        {...props}
      >
        <div className="flex max-w-sm flex-col items-center gap-2 text-center">
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-md border-[0.5px]",
              mediaTone
                ? "border-on-solid/20 bg-on-solid/10 text-on-solid"
                : "border-line-chip bg-control text-fg-2"
            )}
          >
            <Icon icon={AlertGlyph} size={16} />
          </span>
          <p data-slot="error-title" className="text-sm font-medium">
            {title ?? info.title}
          </p>
          <p
            className={cn(
              "text-xs leading-relaxed",
              mediaTone ? "text-on-solid/70" : "text-fg-3"
            )}
          >
            {description ?? info.description}
          </p>
          <span
            className={cn(
              "font-mono text-2xs font-medium tracking-wide",
              mediaTone ? "text-on-solid/50" : "text-fg-4"
            )}
          >
            {info.code}
          </span>
          {action !== undefined ? (
            action
          ) : info.retryable ? (
            <Button
              className={cn(
                "mt-1",
                mediaTone &&
                  "border-on-solid/25 bg-transparent text-on-solid hover:bg-on-solid/15 hover:text-on-solid"
              )}
              onClick={reload}
              size="sm"
              variant={mediaTone ? "outline" : "secondary"}
            >
              Retry
            </Button>
          ) : null}
        </div>
      </div>
    )
  }
)

ErrorScreen.displayName = "ErrorScreen"

export { ErrorScreen }
