"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "#/components/ui/button.tsx"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "#/components/ui/tooltip.tsx"
import { CheckIcon, CopyIcon, TextWrapIcon } from "#/components/icons/icon"

// Shiki CSS-variables theme output (`var(--shiki-*)`) mapped onto the
// --syntax-* tokens (same mapping as src/styles/shiki.css, scoped here so the
// component works without that stylesheet).
const shikiVarStyle = {
  "--shiki-foreground": "var(--syntax-plain)",
  "--shiki-default": "var(--syntax-plain)",
  "--shiki-token-comment": "var(--syntax-comment)",
  "--shiki-token-keyword": "var(--syntax-keyword)",
  "--shiki-token-string": "var(--syntax-string)",
  "--shiki-token-string-expression": "var(--syntax-string)",
  "--shiki-token-function": "var(--syntax-function)",
  "--shiki-token-constant": "var(--syntax-number)",
  "--shiki-token-punctuation": "var(--syntax-punctuation)",
  "--shiki-token-parameter": "var(--syntax-variable)",
  "--shiki-token-link": "var(--syntax-function)",
} as React.CSSProperties

const codeBlockVariants = cva(
  "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-sm border-[0.5px] text-[13px] data-[size=sm]:text-xs focus-within:outline-1 focus-within:outline-ring focus-within:outline-offset-1",
  {
    variants: {
      variant: {
        default: "border-line-block bg-raised text-fg-2",
        destructive: "border-destructive/30 text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type CodeBlockWrapContextValue = {
  wrap: boolean
  setWrap: (wrap: boolean) => void
}

const CodeBlockWrapContext = React.createContext<CodeBlockWrapContextValue | null>(
  null
)

/**
 * Wrapping is per code block. `wrap` makes it controlled, `defaultWrap`
 * seeds the uncontrolled state (the MDX pipeline reads the `wrap` fence meta
 * into its own initial state); without either, a block starts unwrapped and
 * `CodeBlockContent` keeps its own explicit `wrap` prop if one is given.
 */
function CodeBlock({
  className,
  variant = "default",
  size = "default",
  style,
  wrap: wrapProp,
  defaultWrap = false,
  onWrapChange,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof codeBlockVariants> & {
    size?: "default" | "sm"
    /** Controlled wrap state. */
    wrap?: boolean
    /** Initial wrap state for an uncontrolled block. */
    defaultWrap?: boolean
    /** Called whenever the wrap button (or content) asks to change state. */
    onWrapChange?: (wrap: boolean) => void
  }) {
  const [wrapState, setWrapState] = React.useState(defaultWrap)
  const wrap = wrapProp ?? wrapState

  const setWrap = React.useCallback(
    (next: boolean) => {
      setWrapState(next)
      onWrapChange?.(next)
    },
    [onWrapChange]
  )

  return (
    <CodeBlockWrapContext.Provider value={{ wrap, setWrap }}>
      <div
        data-slot="code-block"
        data-variant={variant}
        data-size={size}
        data-wrap={wrap || undefined}
        style={{ ...shikiVarStyle, ...style }}
        className={cn(codeBlockVariants({ variant }), className)}
        {...props}
      />
    </CodeBlockWrapContext.Provider>
  )
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-4 pt-3 text-fg-3 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pt-2.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "min-w-0 truncate font-sans text-sm font-medium text-fg-1 group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "ms-auto flex shrink-0 items-center gap-0.5 rounded-toolbar border-[0.5px] border-line-floating bg-floating p-0.5 shadow-menu [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-hover-out [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockCopyButton({
  value,
  variant = "ghost",
  size = "icon-xs",
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-copied={copied || undefined}
        variant={variant}
        size={size}
        aria-label={copied ? "Copied" : "Copy"}
        className={cn(
          "rounded-action-24 text-fg-3 hover:text-fg-1 [&_svg:not([class*='size-'])]:size-3.5",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          navigator.clipboard
            .writeText(value)
            .then(() => setCopied(true))
            .catch(() => {})
        }}
        {...props}
      >
        {copied ? (
          <CheckIcon
          />
        ) : (
          <CopyIcon
          />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  )
}

function CodeBlockWrapButton({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const context = React.useContext(CodeBlockWrapContext)
  const wrap = context?.wrap ?? false
  const label = wrap ? "Don't wrap" : "Wrap lines"

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            data-slot="code-block-wrap-button"
            variant="ghost"
            size="icon-xs"
            aria-label={label}
            aria-pressed={wrap}
            className={cn(
              "rounded-action-24 text-fg-3 hover:text-fg-1 [&_svg:not([class*='size-'])]:size-3.5",
              wrap && "bg-control text-fg-1",
              className
            )}
            onClick={(event) => {
              onClick?.(event)
              context?.setWrap(!wrap)
            }}
            {...props}
          />
        }
      >
        <TextWrapIcon />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap: wrapProp,
  lineNumbers = false,
  noLineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<"pre"> & {
  /** Override the wrap state from the surrounding CodeBlock. */
  wrap?: boolean
  lineNumbers?: boolean
  /** Explicitly hide line numbers (fence `noLineNumbers` meta). */
  noLineNumbers?: boolean
  startLine?: number
}) {
  const context = React.useContext(CodeBlockWrapContext)
  const wrap = wrapProp ?? context?.wrap ?? false
  const numbered = !noLineNumbers && lineNumbers

  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={numbered || undefined}
      dir="ltr"
      tabIndex={0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        "min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-4 py-3 text-start font-mono text-[13px] font-[450] leading-5 outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
        className
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
      >
        {numbered && typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => (
                <CodeBlockLine key={index}>{line}</CodeBlockLine>
              ))
          : children}
      </code>
    </pre>
  )
}

const codeBlockLineVariants = cva(
  "relative -mx-4 block min-h-lh px-4 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-fg-3 after:absolute after:start-1 after:top-0 after:text-fg-3 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
  {
    variants: {
      variant: {
        default: "",
        added: "bg-band after:content-['+']",
        removed: "bg-destructive/10 after:text-destructive after:content-['−']",
        highlighted: "bg-row-hover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
  // An empty line holds a newline so copying a selection keeps blank lines.
  const empty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0)

  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="code-block-line-content" className="min-w-0">
        {empty ? "\n" : children}
      </span>
    </span>
  )
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-4 pb-3 text-fg-3 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pb-2.5",
        className
      )}
      {...props}
    />
  )
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockWrapButton,
  CodeBlockFooter,
}
