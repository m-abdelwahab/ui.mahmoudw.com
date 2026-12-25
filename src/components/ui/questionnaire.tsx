"use client"

/*
 * Wraps @shadcn/react/questionnaire. The enhancements (keyboard shortcuts,
 * motion and card structure) follow the observed behaviour of
 * kobra.systems/components/question-card (paid, all rights reserved; no code
 * copied). Notes: docs/design-system/sources/questionnaire-compare.md.
 */

import * as React from "react"
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire"
import { cn } from "cn"

import { buttonVariants, type Button } from "#/components/ui/button.tsx"
import { Kbd } from "#/components/ui/kbd.tsx"
import { CheckIcon } from "#/components/icons/icon"

type QuestionnaireShortcutMode = "letters" | "numbers" | "both"

type QuestionnaireAnswerMap = Record<string, string[]>

interface QuestionnaireFormContextValue {
  formRef: React.RefObject<HTMLFormElement | null>
}

const QuestionnaireFormContext =
  React.createContext<QuestionnaireFormContextValue | null>(null)

function readFormAnswers(form: HTMLFormElement): QuestionnaireAnswerMap {
  const data = new FormData(form)
  const answers: QuestionnaireAnswerMap = {}
  for (const [name, raw] of data.entries()) {
    if (!name || name.startsWith("$") || typeof raw !== "string") continue
    const value = raw.trim()
    if (!value) continue
    const list = (answers[name] ??= [])
    if (!list.includes(value)) list.push(value)
  }
  return answers
}

function sameAnswers(
  a: QuestionnaireAnswerMap,
  b: QuestionnaireAnswerMap
): boolean {
  const aKeys = Object.keys(a)
  const bKeys = Object.keys(b)
  if (aKeys.length !== bKeys.length) return false
  return aKeys.every(
    (key) =>
      b[key] &&
      b[key].length === a[key].length &&
      b[key].every((value, index) => value === a[key][index])
  )
}

/**
 * Observe the enclosing form without re-rendering the primitive questionnaire.
 * Progress and Summary own this state; answers stay the form's job.
 */
function useLiveAnswers(
  formRef: React.RefObject<HTMLFormElement | null> | null | undefined,
  enabled = true
): QuestionnaireAnswerMap {
  const [answers, setAnswers] = React.useState<QuestionnaireAnswerMap>({})

  React.useEffect(() => {
    if (!enabled) return
    const form = formRef?.current
    if (!form) return

    const read = () => {
      const next = readFormAnswers(form)
      setAnswers((previous) => (sameAnswers(previous, next) ? previous : next))
    }

    read()
    form.addEventListener("input", read)
    form.addEventListener("change", read)
    return () => {
      form.removeEventListener("input", read)
      form.removeEventListener("change", read)
    }
  }, [enabled, formRef])

  return answers
}

/**
 * Callers usually write `items={[...]}` inline. The primitive keys several
 * layout effects off that array, so keep a structurally equal array stable
 * across parent re-renders (the design system re-renders on measurement ticks).
 */
function useStableItems<T>(items: readonly T[] | undefined) {
  const key = items ? JSON.stringify(items) : ""
  const cache = React.useRef({ key, items })
  if (cache.current.key !== key) cache.current = { key, items }
  return cache.current.items
}

function Questionnaire({
  className,
  shortcuts,
  items,
  onKeyDown,
  ref,
  ...props
}: Omit<React.ComponentProps<typeof QuestionnairePrimitive.Root>, "shortcuts"> & {
  shortcuts?: QuestionnaireShortcutMode
}) {
  const stableItems = useStableItems(items)
  const formRef = React.useRef<HTMLFormElement | null>(null)

  const setFormRef = React.useCallback(
    (node: HTMLFormElement | null) => {
      formRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  const context = React.useMemo(() => ({ formRef }), [])

  const bothShortcuts = shortcuts === "both"

  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    onKeyDown?.(event)
    if (
      event.defaultPrevented ||
      !bothShortcuts ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    ) {
      return
    }
    const target = event.target as HTMLElement
    if (
      target.closest("textarea, select, [contenteditable='true']") ||
      (target instanceof HTMLInputElement &&
        !["button", "checkbox", "radio", "reset", "submit"].includes(
          target.type
        ))
    ) {
      return
    }
    if (!/^[1-9]$/.test(event.key)) return

    const active = event.currentTarget.querySelector<HTMLElement>(
      '[data-slot="questionnaire-item"][data-active]'
    )
    if (!active) return
    const choices = [
      ...active.querySelectorAll<HTMLInputElement>(
        '[data-slot="questionnaire-choice-input"]'
      ),
    ].filter((choice) => !choice.disabled)
    const choice = choices[Number(event.key) - 1]
    if (!choice) return
    event.preventDefault()
    choice.focus()
    choice.click()
  }

  return (
    <QuestionnaireFormContext.Provider value={context}>
      <QuestionnairePrimitive.Root
        {...props}
        ref={setFormRef}
        data-slot="questionnaire"
        items={stableItems}
        shortcuts={bothShortcuts ? "letters" : shortcuts}
        onKeyDown={handleKeyDown}
        className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      />
    </QuestionnaireFormContext.Provider>
  )
}

type QuestionnaireProgressVariant = "text" | "bar" | "steps"

function QuestionnaireProgress({
  className,
  children,
  variant = "text",
  showAnswered = variant !== "text",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Progress> & {
  variant?: QuestionnaireProgressVariant
  showAnswered?: boolean
}) {
  const formContext = React.useContext(QuestionnaireFormContext)
  const liveAnswers = useLiveAnswers(
    formContext?.formRef,
    Boolean(formContext)
  )
  const answered = Object.keys(liveAnswers).length

  if (variant === "text" && !showAnswered && children === undefined) {
    return (
      <QuestionnairePrimitive.Progress
        data-slot="questionnaire-progress"
        className={cn(
          "min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-fg-3 tabular-nums",
          className
        )}
        {...props}
      />
    )
  }

  return (
    <QuestionnairePrimitive.Progress
      {...props}
      data-slot="questionnaire-progress"
      data-variant={variant}
      className={cn(
        variant === "text"
          ? "min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-fg-3 tabular-nums"
          : "w-full",
        className
      )}
      render={(renderProps, state) => {
        const current = Number(state.current ?? 1)
        const total = Number(state.total ?? 0)
        const position = total > 0 ? `Question ${current} of ${total}` : "Questionnaire"
        const count = `${answered} of ${total} answered`
        const value = showAnswered ? answered : current
        const percent = total > 0 ? Math.min(100, (value / total) * 100) : 0
        const merged = renderProps as React.HTMLAttributes<HTMLDivElement> & {
          className?: string
        }

        if (variant === "bar") {
          return (
            <div
              {...merged}
              aria-valuemin={0}
              aria-valuemax={total || undefined}
              aria-valuenow={value}
              aria-valuetext={`${count} · ${position}`}
              className={cn(merged.className, "flex w-full flex-col gap-1.5")}
            >
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="font-medium text-fg-2">{position}</span>
                {showAnswered ? (
                  <span className="text-fg-3 tabular-nums">{count}</span>
                ) : null}
              </div>
              <div
                aria-hidden="true"
                className="h-1 w-full overflow-hidden rounded-progress bg-control"
              >
                <div
                  className="h-full rounded-progress bg-primary transition-[width] duration-regular ease-out-expo motion-reduce:transition-none"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          )
        }

        if (variant === "steps") {
          return (
            <div
              {...merged}
              aria-valuemin={0}
              aria-valuemax={total || undefined}
              aria-valuenow={value}
              aria-valuetext={`${count} · ${position}`}
              className={cn(merged.className, "flex w-full flex-col gap-1.5")}
            >
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="font-medium text-fg-2">{position}</span>
                {showAnswered ? (
                  <span className="text-fg-3 tabular-nums">{count}</span>
                ) : null}
              </div>
              <div aria-hidden="true" className="flex w-full gap-1">
                {Array.from({ length: Math.max(total, 1) }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-1 flex-1 rounded-progress transition-colors duration-quick",
                      index < value ? "bg-primary" : "bg-control"
                    )}
                  />
                ))}
              </div>
            </div>
          )
        }

        return (
          <div
            {...merged}
            className={cn(
              merged.className,
              "flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5"
            )}
          >
            <span className="font-medium text-fg-2">{position}</span>
            {showAnswered ? (
              <span className="text-fg-3 tabular-nums">· {count}</span>
            ) : null}
          </div>
        )
      }}
    />
  )
}

function QuestionnaireItem({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item>) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      className={cn(
        "flex min-w-0 flex-col gap-4 border-0 p-0 outline-none data-[active]:animate-pop-in motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn(
        "font-heading text-base leading-snug font-medium text-pretty text-fg-1 [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn("text-sm text-pretty text-fg-3", className)}
      {...props}
    />
  )
}

type QuestionnaireChoicesLayout = "list" | "grid" | "inline"

function QuestionnaireChoices({
  className,
  layout = "list",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices> & {
  layout?: QuestionnaireChoicesLayout
}) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      data-layout={layout}
      className={cn(
        "group/questionnaire-choices min-w-0 gap-2",
        layout === "list" && "grid",
        layout === "grid" && "grid sm:grid-cols-2",
        layout === "inline" && "flex flex-wrap",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireChoice({
  children,
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice> & {
  size?: "default" | "compact"
}) {
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        "group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-2.5 rounded-md border-[0.5px] border-line-block bg-raised px-3 py-2.5 text-start text-sm text-fg-2 transition-colors duration-hover-out outline-none select-none hover:bg-row-hover hover:duration-instant hover:text-fg-1 has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:outline-solid has-[>input:focus-visible]:outline-1 has-[>input:focus-visible]:outline-ring has-[>input:focus-visible]:outline-offset-1 data-invalid:border-destructive data-checked:border-ring data-checked:bg-selected",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-60",
        size === "compact" &&
          "min-h-8 gap-2 px-2 py-1.5 text-xs [&_[data-slot=questionnaire-choice-shortcut]]:size-4 [&_[data-slot=questionnaire-choice-shortcut]]:text-[0.5625rem]",
        className
      )}
      {...props}
    >
      <QuestionnairePrimitive.ChoiceInput
        data-slot="questionnaire-choice-input"
        className="absolute inset-0 z-10 size-full cursor-pointer rounded-none opacity-0"
      />
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        className="pointer-events-none relative flex size-4 shrink-0 translate-y-[--spacing(0.45)] items-center justify-center rounded-check border border-line-chip bg-raised transition-colors duration-quick group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 group-data-[type=radio]/questionnaire-choice:rounded-radio group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-foreground"
      >
        <span
          data-slot="questionnaire-choice-indicator-dot"
          className="hidden size-2 rounded-radio bg-primary-foreground group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
        />
        <CheckIcon data-slot="questionnaire-choice-indicator-check" className="hidden size-3.5 group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block" />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        className="pointer-events-none ms-auto hidden size-5 shrink-0 translate-y-[--spacing(0.45)] items-center justify-center rounded-keycap border-[0.5px] border-line-chip bg-raised font-mono text-[0.625rem] leading-none font-[450] text-fg-3 group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 group-data-[shortcut]/questionnaire-choice:inline-flex"
      />
    </QuestionnairePrimitive.Choice>
  )
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-fg-3", className)}
      {...props}
    />
  )
}

/**
 * "Other" option with an inline text field. The text itself is the answer, so
 * it registers with the item like any other input: required validation, status
 * and FormData all work without a synthetic choice.
 */
function QuestionnaireOther({
  name,
  label = "Something else",
  placeholder = "Type your answer",
  className,
  inputClassName,
  defaultValue,
  onChange,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "name"> & {
  /** Form field name; use the same name as the current Questionnaire.Item. */
  name: string
  label?: string
  placeholder?: string
  inputClassName?: string
  onValueChange?: (value: string) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const radioRef = React.useRef<HTMLInputElement>(null)

  const select = () => {
    const radio = radioRef.current
    if (radio && !radio.checked) radio.click()
  }

  const clearIfEmpty = (value: string) => {
    const radio = radioRef.current
    if (!value.trim() && radio?.checked) {
      radio.checked = false
      radio.dispatchEvent(new Event("change", { bubbles: true }))
    }
  }

  return (
    <QuestionnairePrimitive.Choice
      value="__other"
      data-slot="questionnaire-other"
      className={cn(
        "group/other relative flex min-h-11 cursor-text items-center gap-2.5 rounded-md border-[0.5px] border-line-block bg-raised px-3 py-1.5 text-start text-sm text-fg-2 transition-colors duration-hover-out outline-none select-none hover:bg-row-hover hover:duration-instant focus-within:border-ring focus-within:bg-selected focus-within:outline-solid focus-within:outline-1 focus-within:outline-ring focus-within:outline-offset-1 data-checked:border-ring data-checked:bg-selected",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-60",
        className
      )}
      onClick={(event) => {
        if (event.target === inputRef.current) return
        event.preventDefault()
        inputRef.current?.focus()
      }}
    >
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        className="pointer-events-none relative flex size-4 shrink-0 items-center justify-center rounded-radio border border-line-chip bg-raised transition-colors duration-quick group-data-checked/other:border-primary group-data-checked/other:bg-primary group-data-checked/other:text-primary-foreground"
      >
        <span
          data-slot="questionnaire-choice-indicator-dot"
          className="hidden size-2 rounded-radio bg-primary-foreground group-data-checked/other:block"
        />
      </span>
      <QuestionnairePrimitive.ChoiceLabel className="min-w-0 flex-1">
        <input
          {...props}
          ref={inputRef}
          data-slot="questionnaire-other-input"
          type="text"
          name={name}
          aria-label={label}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={cn(
            "h-7 w-full min-w-0 border-0 bg-transparent px-0 text-sm text-fg-1 shadow-none outline-none placeholder:text-fg-3 disabled:opacity-60",
            inputClassName
          )}
          onChange={(event) => {
            onChange?.(event)
            const value = event.currentTarget.value
            onValueChange?.(value)
            if (value.trim()) select()
            else clearIfEmpty(value)
          }}
          onFocus={(event) => {
            props.onFocus?.(event)
            if (event.currentTarget.value.trim()) select()
          }}
          onBlur={(event) => {
            props.onBlur?.(event)
            clearIfEmpty(event.currentTarget.value)
          }}
          onKeyDown={(event) => {
            props.onKeyDown?.(event)
            if (
              event.defaultPrevented ||
              event.key !== "Enter" ||
              event.metaKey ||
              event.ctrlKey ||
              event.altKey
            ) {
              return
            }
            const form = event.currentTarget.form
            const next = form?.querySelector<HTMLButtonElement>(
              '[data-slot="questionnaire-next"]:not([hidden]), [data-slot="questionnaire-submit"]:not([hidden])'
            )
            if (!next) return
            event.preventDefault()
            next.click()
          }}
        />
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        className="pointer-events-none ms-auto hidden size-5 shrink-0 items-center justify-center rounded-keycap border-[0.5px] border-line-chip bg-raised font-mono text-[0.625rem] leading-none font-[450] text-fg-3 group-data-[shortcut]/other:inline-flex"
      />
      <QuestionnairePrimitive.ChoiceInput
        ref={radioRef}
        data-slot="questionnaire-choice-input"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      />
    </QuestionnairePrimitive.Choice>
  )
}

function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <div
      data-slot="questionnaire-input-wrapper"
      className="group/questionnaire-input relative w-full min-w-0"
    >
      <QuestionnairePrimitive.Input
        data-slot="questionnaire-input"
        className={cn(
          "h-8 min-h-11 w-full min-w-0 rounded-md border-[0.5px] border-line-block bg-raised px-2.5 py-1 text-base text-fg-1 transition-[color,border-color,background-color] outline-none focus-visible:border-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-transparent aria-invalid:border-destructive sm:min-h-0 md:text-sm",
          "selection:bg-primary selection:text-primary-foreground placeholder:text-fg-3",
          className
        )}
        {...props}
      />
    </div>
  )
}

function QuestionnaireError({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn("mt-2 text-sm text-destructive", className)}
      {...props}
    />
  )
}

export interface QuestionnaireSummaryItem {
  name: string
  label: React.ReactNode
  /** value → human label for choice answers. */
  choices?: Record<string, React.ReactNode>
  /** Override how a list of form values is rendered. */
  format?: (values: string[]) => React.ReactNode
}

type QuestionnaireAnswerInput =
  | Record<string, string[] | string | undefined>
  | undefined

function normalizeSummaryValues(
  answers: Record<string, string[] | string | undefined>,
  name: string
): string[] {
  const raw = answers[name]
  if (raw === undefined) return []
  const list = (Array.isArray(raw) ? raw : [raw]).filter(
    (value): value is string => typeof value === "string" && value.trim().length > 0
  )
  const meaningful = list.filter((value) => !value.startsWith("__"))
  return meaningful.length > 0 ? meaningful : list
}

/**
 * Read-only answer list. Inside a `Questionnaire` it reads the live form
 * answers; pass `answers` (a FormData-shaped record) to show a submitted copy
 * outside the form.
 */
function QuestionnaireSummary({
  items,
  answers: answersProp,
  title = "Answers",
  emptyLabel = "Not answered",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  items: readonly QuestionnaireSummaryItem[]
  answers?: QuestionnaireAnswerInput
  title?: React.ReactNode
  emptyLabel?: React.ReactNode
}) {
  const formContext = React.useContext(QuestionnaireFormContext)
  const liveAnswers = useLiveAnswers(
    formContext?.formRef,
    Boolean(formContext) && answersProp === undefined
  )
  const answers = answersProp ?? liveAnswers

  const rows = items.map((item) => {
    const values = normalizeSummaryValues(answers, item.name)
    const content = item.format
      ? item.format(values)
      : values.map((value, index) => (
          <React.Fragment key={`${item.name}-${value}-${index}`}>
            {index > 0 ? <span className="text-fg-3">, </span> : null}
            {item.choices?.[value] ??
              (value === "__other" ? "Other" : value)}
          </React.Fragment>
        ))
    return { item, values, content }
  })
  const answered = rows.filter((row) => row.values.length > 0).length

  return (
    <div
      data-slot="questionnaire-summary"
      className={cn(
        "min-w-0 rounded-lg border-[0.5px] border-line-panel bg-panel p-3",
        className
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3 pb-2">
        <h3 className="text-xs font-medium text-fg-2">{title}</h3>
        <span className="text-2xs text-fg-3 tabular-nums">
          {answered} of {items.length} answered
        </span>
      </div>
      <dl className="flex min-w-0 flex-col">
        {rows.map(({ item, values, content }, index) => (
          <div
            key={item.name}
            className={cn(
              "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-2",
              index > 0 && "border-t-[0.5px] border-line-panel"
            )}
          >
            <dt className="min-w-0 text-xs text-fg-3">{item.label}</dt>
            <dd className="max-w-64 min-w-0 text-end text-xs text-fg-1">
              {values.length > 0 ? (
                content
              ) : (
                <span className="text-fg-4">{emptyLabel}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        "grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-8",
        className
      )}
      {...props}
    />
  )
}

function QuestionnairePrevious({
  children,
  className,
  size = "default",
  variant = "outline",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Previous> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0",
        className
      )}
      {...props}
    >
      {children ?? "Previous"}
    </QuestionnairePrimitive.Previous>
  )
}

function QuestionnaireSkip({
  children,
  className,
  size = "default",
  variant = "outline",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Skip> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      {...props}
    >
      {children ?? "Skip"}
    </QuestionnairePrimitive.Skip>
  )
}

function QuestionnaireNext({
  children,
  className,
  size = "default",
  variant = "default",
  showShortcut = true,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Next> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant"> & {
    showShortcut?: boolean
  }) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      {...props}
    >
      {children ?? "Next"}
      {showShortcut ? (
        <Kbd className="ml-0.5 h-4 min-w-4 border-primary-foreground/20 bg-primary-foreground/15 px-1 text-2xs text-primary-foreground">
          ↵
        </Kbd>
      ) : null}
    </QuestionnairePrimitive.Next>
  )
}

function QuestionnaireSubmit({
  children,
  className,
  size = "default",
  variant = "default",
  showShortcut = true,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Submit> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant"> & {
    showShortcut?: boolean
  }) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      {...props}
    >
      {children ?? "Submit"}
      {showShortcut ? (
        <Kbd className="ml-0.5 h-4 min-w-4 border-primary-foreground/20 bg-primary-foreground/15 px-1 text-2xs text-primary-foreground">
          ↵
        </Kbd>
      ) : null}
    </QuestionnairePrimitive.Submit>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireOther,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireSummary,
  QuestionnaireTitle,
}
