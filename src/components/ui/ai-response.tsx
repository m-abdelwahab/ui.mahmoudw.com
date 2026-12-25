/**
 * AiResponse — preview panel for the inline AI flow.
 *
 * Conversion grammar: a source/result pair with a
 * hairline divider, one word-level diff (removed = struck + danger tint,
 * added = success tint) so "Replace selection" is always reviewed before it
 * applies. Thinking and streaming are explicit states with a 1px progress
 * rail; the copy is streaming word by word, not a real model.
 */
import * as React from 'react'
import { cn } from 'cn'

import { Button } from './button'
import { Progress } from './progress'
import { Spinner } from './spinner'
import {
  CircleAlertIcon,
  CopyIcon,
  RotateCcwIcon,
  SparklesIcon,
  Trash2Icon,
  XIcon,
} from '#/components/icons/icon'
import {
  diffWords,
  streamChunks,
  type AiMode,
  type DiffPart,
} from './ai-transform'

export type AiResponseStatus = 'thinking' | 'streaming' | 'done' | 'error'

export interface AiResponseProps extends Omit<React.ComponentProps<'div'>, 'onCopy'> {
  status: AiResponseStatus
  mode?: AiMode
  /** The request that produced this response (shown as context). */
  prompt?: string
  original: string
  result?: string
  /** Streamed prefix; falls back to `result` when done. */
  visibleText?: string
  /** 0–100. Used by the thinking/streaming rail. */
  progress?: number
  stage?: string
  error?: string
  /** Pre-computed diff (otherwise derived word by word). */
  diff?: DiffPart[]
  onReplace?: () => void
  onInsert?: () => void
  onCopy?: (text: string) => void
  onRetry?: () => void
  onDiscard?: () => void
  onClose?: () => void
  autoFocus?: boolean
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard?.writeText(text)
    return true
  } catch {
    return false
  }
}

function DiffPane({
  title,
  kind,
  parts,
}: {
  title: string
  kind: 'removed' | 'added'
  parts: DiffPart[]
}) {
  return (
    <section
      data-slot={kind === 'removed' ? 'ai-diff-before' : 'ai-diff-after'}
      className="flex min-w-0 flex-col gap-1.5"
    >
      <h4 className="text-2xs font-medium tracking-wide text-fg-3 uppercase">{title}</h4>
      <p className="min-w-0 text-sm leading-relaxed whitespace-pre-wrap text-fg-2">
        {parts.map((part, index) => {
          if (part.kind === kind) {
            if (kind === 'removed') {
              return (
                <del
                  key={index}
                  className="rounded-xs bg-destructive/10 px-0.5 text-fg-2 line-through decoration-destructive/60"
                >
                  {part.text}
                </del>
              )
            }
            return (
              <ins
                key={index}
                className="rounded-xs bg-success/15 px-0.5 text-fg-1 no-underline"
              >
                {part.text}
              </ins>
            )
          }
          if (part.kind !== 'same') return null
          return <React.Fragment key={index}>{part.text}</React.Fragment>
        })}
      </p>
    </section>
  )
}

export const AiResponse = React.forwardRef<HTMLDivElement, AiResponseProps>(
  function AiResponse(
    {
      status,
      mode = 'edit',
      prompt,
      original,
      result = '',
      visibleText,
      progress,
      stage,
      error,
      diff,
      onReplace,
      onInsert,
      onCopy,
      onRetry,
      onDiscard,
      onClose,
      autoFocus = false,
      className,
      ...props
    },
    ref,
  ) {
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [copied, setCopied] = React.useState(false)
    const text = status === 'done' ? result : (visibleText ?? '')
    const parts = React.useMemo(
      () => (diff && diff.length ? diff : diffWords(original, result)),
      [diff, original, result],
    )
    const percent =
      progress ?? (status === 'done' ? 100 : status === 'thinking' ? 8 : 0)
    const busy = status === 'thinking' || status === 'streaming'
    const stageLabel =
      stage ?? (status === 'thinking' ? 'Reading the selection' : 'Writing a revision')

    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement, [])

    React.useEffect(() => {
      if (!autoFocus) return
      const id = window.setTimeout(() => rootRef.current?.focus(), 20)
      return () => window.clearTimeout(id)
    }, [autoFocus])

    React.useEffect(() => {
      if (copied) {
        const id = window.setTimeout(() => setCopied(false), 1600)
        return () => window.clearTimeout(id)
      }
    }, [copied])

    const copy = async () => {
      const value = text || result
      if (onCopy) onCopy(value)
      else await writeClipboard(value)
      setCopied(true)
    }

    const chunks = React.useMemo(() => streamChunks(text), [text])

    return (
      <div
        {...props}
        ref={rootRef}
        data-slot="ai-response"
        data-status={status}
        data-mode={mode}
        role="region"
        aria-label="Sample AI response"
        aria-busy={busy || undefined}
        tabIndex={-1}
        className={cn(
          'flex w-full min-w-0 flex-col overflow-hidden rounded-xl border-[0.5px] border-line-floating bg-floating text-left shadow-menu outline-none',
          className,
        )}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onClose?.()
          }
          props.onKeyDown?.(event)
        }}
      >
        <header className="flex min-w-0 items-center gap-1.5 px-2.5 pt-2.5">
          <SparklesIcon className="size-3.5 shrink-0 text-fg-3" />
          <span className="text-xs font-medium text-fg-1">Sample AI</span>
          <span className="inline-flex h-5 shrink-0 items-center rounded-chip border-[0.5px] border-line-chip px-1.5 text-2xs font-medium text-fg-3">
            {mode === 'edit' ? 'Rewrite' : 'Answer'}
          </span>
          {prompt ? (
            <span className="min-w-0 truncate text-2xs text-fg-3">· {prompt}</span>
          ) : null}
          <span className="ml-auto shrink-0 text-2xs tabular-nums text-fg-3">
            {status === 'done' ? 'Done' : status === 'error' ? 'Failed' : `${Math.round(percent)}%`}
          </span>
          {onClose ? (
            <button
              type="button"
              aria-label="Close AI response"
              onClick={onClose}
              className="-mr-0.5 flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </header>

        {busy ? (
          <Progress
            value={percent}
            aria-label="Sample AI progress"
            className="mt-2 w-full px-2.5 [&_[data-slot=progress-track]]:h-1"
          />
        ) : null}

        <div className="min-w-0 px-2.5 py-2.5">
          {status === 'thinking' ? (
            <div
              data-slot="ai-thinking"
              role="status"
              aria-live="polite"
              className="flex min-w-0 flex-col gap-2"
            >
              <div className="flex items-center gap-1.5 text-xs text-fg-3">
                <Spinner className="size-3" />
                <span>{stageLabel}</span>
                <span className="ml-auto text-2xs text-fg-4">local rules</span>
              </div>
              <div className="flex flex-col gap-1.5" aria-hidden="true">
                {[100, 92, 68].map((width, index) => (
                  <div
                    key={width}
                    className="h-2.5 animate-pulse rounded-check bg-control"
                    style={{ width: `${width}%`, animationDelay: `${index * 90}ms` }}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {status === 'streaming' ? (
            <div className="flex min-w-0 flex-col gap-2">
              <div
                className="flex items-center gap-1.5 text-xs text-fg-3"
                role="status"
                aria-live="polite"
              >
                <span className="size-1.5 rounded-dot bg-primary" aria-hidden="true" />
                <span>{stageLabel}</span>
              </div>
              <p
                data-slot="ai-stream"
                className="min-w-0 text-sm leading-relaxed whitespace-pre-wrap text-fg-1"
              >
                {chunks.map((chunk, index) => (
                  <span key={index} className="animate-pop-in motion-reduce:animate-none">
                    {chunk}
                  </span>
                ))}
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse rounded-none bg-fg-3 align-text-bottom motion-reduce:animate-none"
                />
              </p>
            </div>
          ) : null}

          {status === 'done' ? (
            <div className="flex min-w-0 flex-col gap-3">
              {mode === 'ask' ? (
                <section data-slot="ai-answer" className="flex min-w-0 flex-col gap-1.5">
                  <h4 className="text-2xs font-medium tracking-wide text-fg-3 uppercase">
                    Answer
                  </h4>
                  <p className="min-w-0 text-sm leading-relaxed whitespace-pre-wrap text-fg-1">
                    {result}
                  </p>
                </section>
              ) : (
                <div
                  data-slot="ai-diff"
                  className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-0 sm:divide-x-[0.5px] sm:divide-line-chip sm:[&>*:last-child]:pl-3 sm:[&>*:first-child]:pr-3"
                >
                  <DiffPane title="Selection" kind="removed" parts={parts} />
                  <DiffPane title="Revision" kind="added" parts={parts} />
                </div>
              )}
              {mode === 'edit' && !parts.some((part) => part.kind !== 'same') ? (
                <p className="text-xs text-fg-3">No changes suggested — the text already reads cleanly.</p>
              ) : null}
            </div>
          ) : null}

          {status === 'error' ? (
            <div
              data-slot="ai-error"
              role="alert"
              className="flex min-w-0 items-start gap-2 rounded-md border-[0.5px] border-destructive/30 bg-destructive/10 px-2 py-2"
            >
              <CircleAlertIcon className="mt-px size-3.5 shrink-0 text-destructive" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-fg-1">Couldn’t finish that request</p>
                <p className="mt-0.5 text-xs text-fg-2">
                  {error ?? 'The local sample stopped before it produced a revision.'}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <footer className="flex min-w-0 flex-wrap items-center gap-1 border-t-[0.5px] border-line-chip px-2 py-1.5">
          <span className="mr-1 hidden text-2xs text-fg-4 min-[440px]:inline">Sample AI · local</span>
          {status !== 'error' ? (
            <>
              {mode === 'edit' ? (
                <Button
                  size="xs"
                  onClick={onReplace}
                  disabled={status !== 'done'}
                  aria-label="Replace selection with revision"
                >
                  Replace selection
                </Button>
              ) : null}
              <Button
                size="xs"
                variant={mode === 'ask' ? 'default' : 'secondary'}
                onClick={onInsert}
                disabled={status !== 'done'}
                aria-label="Insert response below the selection"
              >
                Insert below
              </Button>
              <Button
                size="icon-xs"
                variant="ghost"
                onClick={() => void copy()}
                disabled={status !== 'done'}
                aria-label={copied ? 'Copied' : 'Copy response'}
                title={copied ? 'Copied' : 'Copy'}
              >
                {copied ? (
                  <span className="text-2xs font-medium text-fg-1">✓</span>
                ) : (
                  <CopyIcon className="size-3.5" />
                )}
              </Button>
            </>
          ) : null}
          <span className="ml-auto flex items-center gap-1">
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={onRetry}
              aria-label="Try again"
              title="Try again"
            >
              <RotateCcwIcon className="size-3.5" />
            </Button>
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={onDiscard ?? onClose}
              aria-label="Discard response"
              title="Discard"
            >
              <Trash2Icon className="size-3.5" />
            </Button>
          </span>
        </footer>
      </div>
    )
  },
)
