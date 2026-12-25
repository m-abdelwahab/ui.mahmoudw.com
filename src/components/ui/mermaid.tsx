'use client'

import * as React from 'react'
import { cn } from 'cn'

import {
  CodeBlockContent,
} from '#/components/ui/code-block'
import { IconButton } from '#/components/ui/icon-button'
import {
  CheckIcon,
  CopyIcon,
  FileCodeIcon,
  FlowchartIcon,
  TriangleAlertIcon,
} from '#/components/icons/icon'

import { renderMermaid, type RenderMermaidOptions } from '#/lib/mermaid/render'
import { peleStyle } from '#/lib/mermaid/theme'

/**
 * Mermaid diagrams rendered with Pele (https://pele.run, MIT).
 *
 * Pele escapes label text, ignores JavaScript `click` callbacks, filters link
 * schemes (http/https/mailto/tel) and refuses oversized sources — see
 * https://pele.run/security — so the SVG string is inserted as the docs
 * prescribe. We never pass an `icons` or `math` resolver and never execute
 * anything from the source.
 *
 * The SVG is rendered synchronously during SSR (Pele works in Node), with a
 * deterministic text measurer so the client hydrates byte-identical markup.
 * Diagrams follow the theme through `--pele-*` → our role tokens (theme.ts).
 *
 * Anatomy mirrors the code block: raised `rounded-sm` frame with a 0.5px
 * line-block border; a floating actions pill in the top-right on hover/focus
 * with view-source and copy-source. The source pane uses the code block
 * content styling and line numbers.
 */
export type MermaidProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** Mermaid source. */
  code: string
  /** Draw the raised frame + border (off when embedded in the editor). */
  frame?: boolean
  /** Show the floating actions pill. */
  actions?: boolean
  /** Controlled source-pane visibility. */
  showSource?: boolean
  /** Initial source-pane visibility for an uncontrolled diagram. */
  defaultShowSource?: boolean
  onShowSourceChange?: (show: boolean) => void
  /** Accessible name; defaults to "Mermaid <type> diagram". */
  label?: string
  /** Base label size in px. */
  fontSize?: number
  /** Available width passed to Pele for layout adaptation. */
  maxWidth?: number
  /** Render options forwarded to Pele. */
  renderOptions?: RenderMermaidOptions
}

function Mermaid({
  code,
  frame = true,
  actions = true,
  showSource: showSourceProp,
  defaultShowSource = false,
  onShowSourceChange,
  className,
  label,
  fontSize,
  maxWidth,
  renderOptions,
  ref,
  ...props
}: MermaidProps) {
  const reactId = React.useId()
  const idPrefix = React.useMemo(
    () => `mermaid-${reactId.replace(/[^A-Za-z0-9_-]/g, '') || 'diagram'}`,
    [reactId]
  )

  const result = React.useMemo(
    () => renderMermaid(code, { ...renderOptions, idPrefix, fontSize, maxWidth }),
    [code, renderOptions, idPrefix, fontSize, maxWidth]
  )

  const [sourceState, setSourceState] = React.useState(defaultShowSource)
  const showSource = showSourceProp ?? sourceState
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const setSource = React.useCallback(
    (next: boolean) => {
      setSourceState(next)
      onShowSourceChange?.(next)
    },
    [onShowSourceChange]
  )

  const type = result.status === 'ok' ? result.type : result.status === 'error' ? result.type : null

  return (
    <div
      ref={ref}
      data-slot="mermaid"
      data-status={result.status}
      data-type={type ?? undefined}
      data-view={showSource ? 'source' : 'diagram'}
      style={peleStyle}
      className={cn(
        'group/mermaid relative flex w-full min-w-0 flex-col overflow-hidden text-xs',
        frame
          ? 'rounded-sm border-[0.5px] border-line-block bg-raised'
          : 'rounded-none border-0 bg-transparent',
        className
      )}
      {...props}
    >
      {showSource ? (
        <CodeBlockContent
          data-slot="mermaid-source"
          lineNumbers
          aria-label="Diagram source"
          className="max-h-[420px]"
        >
          {code}
        </CodeBlockContent>
      ) : result.status === 'ok' ? (
        <div
          role="img"
          aria-label={label ?? `Mermaid ${result.type} diagram`}
          data-slot="mermaid-canvas"
          className="flex min-h-24 w-full min-w-0 flex-1 items-center justify-center overflow-x-auto px-4 py-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: result.svg }}
        />
      ) : result.status === 'empty' ? (
        <div
          data-slot="mermaid-empty"
          className="flex min-h-24 items-center justify-center gap-2 px-4 py-6 text-xs text-fg-3"
        >
          <FlowchartIcon className="size-4 shrink-0" aria-hidden="true" />
          <span>Empty diagram — add Mermaid syntax to see it.</span>
        </div>
      ) : (
        <div
          data-slot="mermaid-error"
          role="alert"
          className="flex min-w-0 flex-col gap-2 px-4 py-4"
        >
          <div className="flex items-start gap-2 text-xs text-fg-2">
            <TriangleAlertIcon
              className="mt-0.5 size-3.5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-medium text-fg-1">Diagram syntax error</p>
              <p className="mt-1 font-mono whitespace-pre-wrap break-words text-fg-2">
                {result.message}
              </p>
              {result.line > 0 ? (
                <p className="mt-1 text-fg-3">
                  Line {result.line}
                  {result.column > 0 ? `, column ${result.column}` : ''}
                </p>
              ) : null}
            </div>
          </div>
          <CodeBlockContent
            data-slot="mermaid-error-source"
            lineNumbers
            aria-label="Diagram source"
            className="max-h-40 rounded-xs border-[0.5px] border-line-block"
          >
            {code}
          </CodeBlockContent>
        </div>
      )}

      {actions ? (
        <div
          data-slot="mermaid-actions"
          className="absolute end-1.5 top-1.5 z-10 flex items-center gap-0.5 rounded-toolbar border-[0.5px] border-line-floating bg-floating p-0.5 opacity-0 shadow-inline transition-opacity duration-hover-out group-focus-within/mermaid:opacity-100 group-hover/mermaid:opacity-100 pointer-coarse:opacity-100"
        >
          <IconButton
            size="sm"
            aria-label={showSource ? 'View diagram' : 'View source'}
            tooltip={showSource ? 'View diagram' : 'View source'}
            selected={showSource}
            aria-pressed={showSource}
            onClick={() => setSource(!showSource)}
          >
            {showSource ? (
              <FlowchartIcon className="size-3.5" />
            ) : (
              <FileCodeIcon className="size-3.5" />
            )}
          </IconButton>
          <IconButton
            size="sm"
            aria-label={copied ? 'Copied' : 'Copy diagram source'}
            tooltip={copied ? 'Copied' : 'Copy diagram source'}
            onClick={() => {
              navigator.clipboard
                ?.writeText(code)
                .then(() => setCopied(true))
                .catch(() => {})
            }}
          >
            {copied ? (
              <CheckIcon className="size-3.5" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
          </IconButton>
        </div>
      ) : null}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}

export { Mermaid }
