/**
 * AiPrompt — inline composer for the editor's "Ask AI" bubble entry.
 *
 * Inline-toolbar grammar (floating surface, 13px, 24/28 controls,
 * role radius tokens), with the selection quoted above the input and
 * suggestion chips that submit immediately. Tone and Translate chips expand
 * into a second row instead of opening a nested popover. No model: the
 * "Sample AI" badge says so.
 *
 * Behaviour reference: Kobra Conversion / Image Generation prompt rows.
 */
import * as React from 'react'
import { cn } from 'cn'

import { Button } from './button'
import { Kbd } from './kbd'
import {
  ArrowRightIcon,
  ChevronRightIcon,
  SparklesIcon,
  XIcon,
} from '#/components/icons/icon'
import {
  ASK_SUGGESTIONS,
  EXPANDING_SUGGESTIONS,
  LANGUAGE_OPTIONS,
  SUGGESTIONS,
  TONE_OPTIONS,
  type AiMode,
  type AiSuggestion,
} from './ai-transform'

const chipClass =
  'inline-flex h-chip shrink-0 items-center gap-1 rounded-chip border-[0.5px] border-line-chip bg-transparent px-2 text-xs font-medium text-fg-2 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:bg-control-hover focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60'

export interface AiPromptProps
  extends Omit<React.ComponentProps<'div'>, 'onSubmit' | 'defaultValue' | 'onChange'> {
  /** Edit rewrites the selection; ask answers without touching the doc. */
  mode?: AiMode
  defaultMode?: AiMode
  onModeChange?: (mode: AiMode) => void
  /** Controlled prompt text. */
  value?: string
  defaultPrompt?: string
  onValueChange?: (value: string) => void
  onSubmit?: (prompt: string, mode: AiMode) => void
  onClose?: () => void
  suggestions?: AiSuggestion[]
  /** The selected text, shown as a quote above the input. */
  selection?: string
  /** Disables submit while a response is streaming. */
  pending?: boolean
  autoFocus?: boolean
  label?: string
}

function useControllableText(controlled: string | undefined, fallback: string) {
  const [internal, setInternal] = React.useState(fallback)
  const value = controlled ?? internal
  const setValue = React.useCallback(
    (next: string) => {
      if (controlled === undefined) setInternal(next)
    },
    [controlled],
  )
  return [value, setValue] as const
}

export const AiPrompt = React.forwardRef<HTMLDivElement, AiPromptProps>(
  function AiPrompt(
    {
      mode: controlledMode,
      defaultMode = 'edit',
      onModeChange,
      value: controlledValue,
      defaultPrompt = '',
      onValueChange,
      onSubmit,
      onClose,
      suggestions,
      selection,
      pending = false,
      autoFocus = true,
      label,
      className,
      ...props
    },
    ref,
  ) {
    const [internalMode, setInternalMode] = React.useState<AiMode>(defaultMode)
    const mode = controlledMode ?? internalMode
    const [value, setInternalValue] = useControllableText(controlledValue, defaultPrompt)
    const [expanded, setExpanded] = React.useState<'tone' | 'translate' | null>(null)
    const inputRef = React.useRef<HTMLTextAreaElement>(null)

    React.useEffect(() => {
      setExpanded(null)
    }, [mode])

    React.useEffect(() => {
      if (!autoFocus) return
      const id = window.setTimeout(() => inputRef.current?.focus(), 20)
      return () => window.clearTimeout(id)
    }, [autoFocus])

    const changeMode = (next: AiMode) => {
      if (controlledMode === undefined) setInternalMode(next)
      onModeChange?.(next)
    }

    const setValue = (next: string) => {
      setInternalValue(next)
      onValueChange?.(next)
    }

    const submit = (prompt: string) => {
      if (pending) return
      const text = prompt.trim()
      onSubmit?.(text, mode)
    }

    const onChip = (suggestion: AiSuggestion) => {
      if (EXPANDING_SUGGESTIONS.has(suggestion.id)) {
        setExpanded((current) => (current === suggestion.id ? null : (suggestion.id as 'tone' | 'translate')))
        return
      }
      setValue(suggestion.prompt)
      submit(suggestion.prompt)
    }

    const heading = label ?? (mode === 'edit' ? 'Ask AI to edit' : 'Ask about selection')
    const chips = suggestions ?? (mode === 'ask' ? ASK_SUGGESTIONS : SUGGESTIONS)

    return (
      <div
        {...props}
        ref={ref}
        data-slot="ai-prompt"
        data-mode={mode}
        role="dialog"
        aria-label={heading}
        className={cn(
          'flex w-full min-w-0 flex-col gap-2 rounded-xl border-[0.5px] border-line-floating bg-floating p-2.5 text-left shadow-menu',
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
        <div className="flex min-w-0 items-center gap-1.5">
          <SparklesIcon className="size-3.5 shrink-0 text-fg-3" />
          <span className="truncate text-xs font-medium text-fg-1">{heading}</span>
          <span className="inline-flex h-5 shrink-0 items-center rounded-chip border-[0.5px] border-line-chip px-1.5 text-2xs font-medium text-fg-3">
            Sample AI
          </span>
          <div
            role="group"
            aria-label="AI mode"
            className="ml-auto flex shrink-0 items-center gap-0.5 rounded-action-24 bg-control p-0.5"
          >
            {(['edit', 'ask'] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={mode === item}
                onClick={() => changeMode(item)}
                className={cn(
                  'flex h-5 items-center rounded-action-20 px-1.5 text-2xs font-medium transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1',
                  mode === item ? 'bg-raised text-fg-1 shadow-inline' : 'text-fg-3 hover:text-fg-1',
                )}
              >
                {item === 'edit' ? 'Edit' : 'Ask'}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Close AI composer"
            onClick={onClose}
            className="flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            <XIcon className="size-3.5" />
          </button>
        </div>

        {selection ? (
          <p
            data-slot="ai-selection-quote"
            className="line-clamp-2 rounded-md border-l-2 border-line-chip bg-raised px-2 py-1 text-xs leading-relaxed text-fg-3"
          >
            “{selection.replace(/\s+/g, ' ').trim()}”
          </p>
        ) : null}

        <textarea
          ref={inputRef}
          data-slot="ai-input"
          rows={2}
          value={value}
          aria-label={mode === 'edit' ? 'Describe the change' : 'Ask a question about the selection'}
          placeholder={
            mode === 'edit'
              ? 'Describe the change, or pick a suggestion…'
              : 'Ask a question about the selection…'
          }
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              submit(value)
            }
          }}
          className="min-h-14 w-full resize-none rounded-md bg-transparent px-1 py-0.5 text-sm leading-relaxed text-fg-1 outline-none placeholder:text-fg-4"
        />

        <div className="-mx-0.5 flex flex-wrap gap-1 overflow-visible">
          {chips.map((suggestion) => {
            const isExpanded = expanded === suggestion.id
            return (
              <button
                key={suggestion.id}
                type="button"
                disabled={pending}
                aria-expanded={EXPANDING_SUGGESTIONS.has(suggestion.id) ? isExpanded : undefined}
                onClick={() => onChip(suggestion)}
                className={cn(chipClass, isExpanded && 'bg-control-hover text-fg-1')}
              >
                {suggestion.label}
                {EXPANDING_SUGGESTIONS.has(suggestion.id) ? (
                  <ChevronRightIcon
                    className={cn('size-3 transition-transform duration-quick', isExpanded && 'rotate-90')}
                  />
                ) : null}
              </button>
            )
          })}
        </div>

        {expanded ? (
          <div
            data-slot="ai-suggestion-expansion"
            className="flex flex-wrap gap-1 rounded-md border-[0.5px] border-line-chip bg-raised p-1.5"
            aria-label={expanded === 'tone' ? 'Tone options' : 'Translate options'}
          >
            {(expanded === 'tone' ? TONE_OPTIONS : LANGUAGE_OPTIONS).map((option) => (
              <button
                key={option.id}
                type="button"
                disabled={pending}
                onClick={() => {
                  setValue(option.prompt)
                  submit(option.prompt)
                }}
                className={chipClass}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        <div className="flex items-center gap-2 border-t-[0.5px] border-line-chip pt-2">
          <span className="flex items-center gap-1 text-2xs text-fg-4">
            <Kbd>↵</Kbd>
            send
            <span aria-hidden="true">·</span>
            <Kbd>esc</Kbd>
            close
          </span>
          <span className="ml-auto text-2xs text-fg-4">Runs locally</span>
          <Button
            type="button"
            size="xs"
            disabled={pending}
            onClick={() => submit(value)}
            aria-label={mode === 'edit' ? 'Send edit request' : 'Send question'}
          >
            {mode === 'edit' ? 'Generate' : 'Ask'}
            <ArrowRightIcon data-icon="inline-end" className="size-3" />
          </Button>
        </div>
      </div>
    )
  },
)
