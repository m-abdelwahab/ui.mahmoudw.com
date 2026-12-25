/**
 * ImageGeneration — the /image card, adapted from Kobra's Image Generation.
 *
 * Anatomy from the source demo: prompt line, 3:2 canvas with a halftone field
 * that grows while forming, a centred stage badge (Composing scene →
 * Sketching shapes → Refining details), a 1px progress rail at the bottom,
 * resolution chip, and copy / retry / insert actions when done.
 *
 * The image is a deterministic local SVG (`ai-image.ts`) — no model, no
 * network. The "Sample AI" label is always visible.
 */
import * as React from 'react'
import { cn } from 'cn'

import { Button } from './button'
import { Input } from './input'
import { Spinner } from './spinner'
import {
  CircleAlertIcon,
  CopyIcon,
  ImageIcon,
  RotateCcwIcon,
  SparklesIcon,
  XIcon,
} from '#/components/icons/icon'
import {
  SAMPLE_IMAGE_PROMPT,
  SAMPLE_IMAGE_RESOLUTION,
  generateImageSvg,
} from './ai-image'

export type ImageGenerationStatus = 'idle' | 'generating' | 'done' | 'error'

interface UseImageGenerationOptions {
  /** Prompt captured when a run starts. */
  prompt: string
  autoStart?: boolean
  /** Total forming time; the progress rail eases through the stages. */
  durationMs?: number
}

export interface ImageGenerationRun {
  status: ImageGenerationStatus
  progress: number
  stage: string
  src: string | null
  /** Deterministic variation counter used as the SVG seed. */
  seed: number
  start: (prompt?: string) => void
  retry: () => void
  setStatus: (status: ImageGenerationStatus) => void
}

function stageFor(progress: number): string {
  if (progress >= 100) return 'Ready'
  if (progress < 25) return 'Composing scene'
  if (progress < 65) return 'Sketching shapes'
  return 'Refining details'
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Local run controller; callers own the prompt text. */
export function useImageGeneration({
  prompt,
  autoStart = true,
  durationMs = 2400,
}: UseImageGenerationOptions): ImageGenerationRun {
  const promptRef = React.useRef(prompt)
  promptRef.current = prompt
  const [startedPrompt, setStartedPrompt] = React.useState(prompt)
  const [seed, setSeed] = React.useState(1)
  const [run, setRun] = React.useState(autoStart ? 1 : 0)
  const [status, setStatus] = React.useState<ImageGenerationStatus>(
    autoStart ? 'generating' : 'idle',
  )
  const [progress, setProgress] = React.useState(0)
  const [src, setSrc] = React.useState<string | null>(null)
  const fail = /fail|error|broken/i.test(startedPrompt)

  const start = React.useCallback((nextPrompt?: string) => {
    setStartedPrompt((nextPrompt ?? promptRef.current).trim() || SAMPLE_IMAGE_PROMPT)
    setSeed((value) => value + 1)
    setProgress(0)
    setSrc(null)
    setStatus('generating')
    setRun((value) => value + 1)
  }, [])

  const retry = start

  React.useEffect(() => {
    if (!run) return
    if (prefersReducedMotion()) {
      setProgress(100)
      setStatus('done')
      setSrc(generateImageSvg(startedPrompt, seed))
      return
    }
    const tick = 80
    const total = Math.max(8, Math.round(durationMs / tick))
    let step = 0
    const id = window.setInterval(() => {
      step += 1
      const next = Math.min(100, Math.round((step / total) * 100))
      setProgress(next)
      if (fail && next >= 58) {
        setStatus('error')
        window.clearInterval(id)
        return
      }
      if (step >= total) {
        setProgress(100)
        setStatus('done')
        setSrc(generateImageSvg(startedPrompt, seed))
        window.clearInterval(id)
      }
    }, tick)
    return () => window.clearInterval(id)
  }, [run, startedPrompt, seed, durationMs])

  return {
    status,
    progress,
    stage: status === 'done' ? 'Done' : status === 'error' ? 'Interrupted' : stageFor(progress),
    src,
    seed,
    start,
    retry,
    setStatus,
  }
}

function useUniqueId() {
  const raw = React.useId()
  return React.useMemo(() => raw.replace(/[^a-zA-Z0-9_-]/g, ''), [raw])
}

function HalftoneField({ progress }: { progress: number }) {
  const uid = useUniqueId()
  const grow = 0.55 + (Math.min(100, progress) / 100) * 0.5
  const opacity = 0.18 + (Math.min(100, progress) / 100) * 0.5

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full text-fg-2"
    >
      <defs>
        <pattern id={`dots-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1.7" cy="1.7" r="0.75" fill="currentColor" />
        </pattern>
        <pattern id={`dots-coarse-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1.7" cy="1.7" r="1.35" fill="currentColor" />
        </pattern>
        <radialGradient id={`fade-${uid}`}>
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="48%" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="78%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`mask-${uid}`}>
          <rect width="600" height="400" fill={`url(#fade-${uid})`} />
        </mask>
      </defs>
      <g
        style={{ transform: `scale(${grow})`, transformOrigin: '300px 200px' }}
        mask={`url(#mask-${uid})`}
      >
        <rect width="600" height="400" fill={`url(#dots-${uid})`} opacity={opacity} />
        <rect
          width="600"
          height="400"
          fill={`url(#dots-coarse-${uid})`}
          opacity={Math.max(0.1, opacity * 0.75)}
          style={{ transform: 'scale(0.92)', transformOrigin: '300px 200px' }}
        />
      </g>
    </svg>
  )
}

function StageBadge({ label }: { label: string }) {
  return (
    <span
      data-slot="image-generation-stage"
      className="flex items-center gap-2 rounded-chip border-[0.5px] border-line-chip bg-floating/80 px-2.5 py-1.5 text-xs font-medium text-fg-2 backdrop-blur-[4px]"
    >
      <span aria-hidden="true" className="grid grid-cols-3 gap-px">
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            className="size-0.5 animate-pulse rounded-none bg-current motion-reduce:animate-none"
            style={{ animationDelay: `${(index % 3) * 120}ms` }}
          />
        ))}
      </span>
      <span>{label}</span>
    </span>
  )
}

export interface ImageGenerationProps extends Omit<React.ComponentProps<'div'>, 'onCopy'> {
  prompt?: string
  defaultPrompt?: string
  onPromptChange?: (prompt: string) => void
  status: ImageGenerationStatus
  progress?: number
  stage?: string
  /** Data URI from generateImageSvg; only shown when done. */
  src?: string | null
  /** Seed used for the faint wash while forming. */
  seed?: number
  resolution?: string
  onGenerate?: () => void
  onRetry?: () => void
  onInsert?: (src: string, prompt: string) => void
  onCopy?: (src: string) => void
  onClose?: () => void
  autoFocus?: boolean
}

export function ImageGeneration({
  prompt: controlledPrompt,
  defaultPrompt = SAMPLE_IMAGE_PROMPT,
  onPromptChange,
  status,
  progress = 0,
  stage,
  src,
  seed = 1,
  resolution = SAMPLE_IMAGE_RESOLUTION,
  onGenerate,
  onRetry,
  onInsert,
  onCopy,
  onClose,
  autoFocus = false,
  className,
  ...props
}: ImageGenerationProps) {
  const [internalPrompt, setInternalPrompt] = React.useState(defaultPrompt)
  const prompt = controlledPrompt ?? internalPrompt
  const inputRef = React.useRef<HTMLInputElement>(null)
  const busy = status === 'generating'
  const done = status === 'done' && Boolean(src)
  const label = stage ?? stageFor(progress)
  const wash = React.useMemo(
    () => generateImageSvg(prompt || SAMPLE_IMAGE_PROMPT, seed),
    [prompt, seed],
  )
  const washOpacity = Math.max(0, Math.min(1, (progress - 38) / 62))
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!autoFocus) return
    const id = window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => window.clearTimeout(id)
  }, [autoFocus])

  React.useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(id)
  }, [copied])

  const setPrompt = (next: string) => {
    if (controlledPrompt === undefined) setInternalPrompt(next)
    onPromptChange?.(next)
  }

  const copy = async () => {
    if (!src) return
    if (onCopy) onCopy(src)
    else {
      try {
        await navigator.clipboard?.writeText(src)
      } catch {
        // Clipboard can be unavailable outside a user gesture; the label
        // still confirms the attempt for keyboard users.
      }
      setCopied(true)
    }
  }

  return (
    <div
      {...props}
      data-slot="image-generation"
      data-status={status}
      role="group"
      aria-label="Sample AI image generation"
      aria-busy={busy || undefined}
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
      <header className="flex min-w-0 items-center gap-1.5">
        <ImageIcon className="size-3.5 shrink-0 text-fg-3" />
        <span className="text-xs font-medium text-fg-1">Image</span>
        <span className="inline-flex h-5 shrink-0 items-center gap-1 rounded-chip border-[0.5px] border-line-chip px-1.5 text-2xs font-medium text-fg-3">
          <SparklesIcon className="size-2.5" />
          Sample AI
        </span>
        <span className="ml-auto shrink-0 font-mono text-2xs text-fg-4">{resolution}</span>
        {onClose ? (
          <button
            type="button"
            aria-label="Close image generation"
            onClick={onClose}
            className="flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            <XIcon className="size-3.5" />
          </button>
        ) : null}
      </header>

      <div className="flex min-w-0 items-center gap-1.5">
        <Input
          ref={inputRef}
          data-slot="image-generation-prompt"
          aria-label="Image prompt"
          value={prompt}
          placeholder="Describe an image…"
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
              event.preventDefault()
              onGenerate?.()
            }
          }}
          className="h-control text-xs"
        />
        <Button
          size="xs"
          onClick={onGenerate}
          disabled={busy || prompt.trim().length === 0}
          aria-label={done ? 'Generate another image' : 'Generate image'}
          className="shrink-0"
        >
          {busy ? <Spinner className="size-3" /> : null}
          {busy ? 'Forming' : done ? 'Generate again' : 'Generate'}
        </Button>
      </div>

      <div
        data-slot="image-generation-canvas"
        className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border-[0.5px] border-line-chip bg-raised"
      >
        {done && src ? (
          <img
            src={src}
            alt={prompt}
            className="size-full animate-pop-in object-cover motion-reduce:animate-none"
          />
        ) : null}

        {status === 'generating' ? (
          <>
            <img
              src={wash}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
              style={{ opacity: washOpacity, filter: `blur(${(1 - washOpacity) * 6}px)` }}
            />
            <div className="absolute inset-0 bg-raised/60" />
            <HalftoneField progress={progress} />
            <div className="absolute inset-0 grid place-items-center">
              <StageBadge label={label} />
            </div>
            <div
              role="progressbar"
              aria-label="Image generation progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-valuetext={label}
              className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-progress bg-control"
            >
              <span
                className="block h-full rounded-progress bg-primary transition-[width] duration-regular ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : null}

        {status === 'idle' ? (
          <div className="absolute inset-0 grid place-items-center">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="flex size-8 items-center justify-center rounded-md bg-control text-fg-3">
                <ImageIcon className="size-4" />
              </span>
              <p className="max-w-52 text-xs text-fg-3">
                A local SVG image is drawn from the prompt. No model, no network.
              </p>
            </div>
          </div>
        ) : null}

        {status === 'error' ? (
          <div
            data-slot="image-generation-error"
            role="alert"
            className="absolute inset-0 grid place-items-center"
          >
            <div className="flex max-w-64 flex-col items-center gap-2 text-center">
              <span className="flex size-8 items-center justify-center rounded-md bg-destructive/10 text-destructive">
                <CircleAlertIcon className="size-4" />
              </span>
              <p className="text-xs font-medium text-fg-1">Generation failed</p>
              <p className="text-xs text-fg-3">
                The sample stopped at the sketch stage. Try again with the same prompt.
              </p>
              <Button size="xs" variant="secondary" onClick={onRetry}>
                <RotateCcwIcon className="size-3" />
                Try again
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      <footer className="flex min-w-0 items-center gap-1">
        <span className="mr-1 text-2xs text-fg-4">
          {status === 'done' ? 'Done · local SVG' : status === 'generating' ? label : 'Sample AI'}
        </span>
        {done ? (
          <Button
            size="icon-xs"
            variant="ghost"
            onClick={() => void copy()}
            aria-label={copied ? 'Copied image data' : 'Copy image data'}
            title={copied ? 'Copied' : 'Copy image'}
          >
            {copied ? <span className="text-2xs text-fg-1">✓</span> : <CopyIcon className="size-3.5" />}
          </Button>
        ) : null}
        <span className="ml-auto flex items-center gap-1">
          <Button
            size="icon-xs"
            variant="ghost"
            onClick={onRetry}
            disabled={busy}
            aria-label="Try again"
            title="Try again"
          >
            <RotateCcwIcon className="size-3.5" />
          </Button>
          <Button
            size="xs"
            onClick={() => src && onInsert?.(src, prompt)}
            disabled={!done}
            aria-label="Insert image below"
          >
            Insert below
          </Button>
        </span>
      </footer>
    </div>
  )
}
