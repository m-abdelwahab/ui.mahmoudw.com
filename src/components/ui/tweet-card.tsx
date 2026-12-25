/*
 * Tweet card — anatomy and states adapted from Spell UI's Tweet
 * (https://spell.sh/docs/tweet, MIT, Spell UI). Rebuilt against local sample
 * data: no network, no feed, no brand accent colours.
 */
import * as React from "react"
import {
  FavouriteIcon,
  Refresh01Icon,
  BubbleChatIcon,
  EyeIcon,
} from "@hugeicons/core-free-icons"
import { cn } from "cn"

import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  Icon,
  ImageIcon,
} from "#/components/icons/icon"
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "#/components/ui/empty"
import { Skeleton } from "#/components/ui/skeleton"

export interface TweetAuthor {
  name: string
  handle: string
  verified?: boolean
  /** Local path or data URL only; the card never fetches anything. */
  avatarUrl?: string
}

export interface TweetMedia {
  /** Local path or data URL. Omit to render the token-coloured fallback. */
  src?: string
  alt: string
  /** Wide media (charts, screenshots) uses 16:9; otherwise square. */
  wide?: boolean
}

export interface TweetQuote {
  author: TweetAuthor
  text: string
  createdAt: string
}

export interface TweetMetrics {
  replies?: number
  reposts?: number
  likes?: number
  views?: number
}

export interface TweetPost {
  id: string
  /** Canonical X URL. Built from author.handle + id when omitted. */
  url?: string
  author: TweetAuthor
  text: string
  /** ISO timestamp; rendered in UTC so the demo is deterministic. */
  createdAt: string
  metrics?: TweetMetrics
  media?: TweetMedia[]
  quote?: TweetQuote
}

export type TweetToken =
  | { type: "text"; text: string }
  | { type: "mention" | "hashtag" | "url"; text: string; href: string }

const TOKEN_PATTERN = /(https?:\/\/[^\s]+|@[A-Za-z0-9_]{1,15}|#[\p{L}\p{N}_]+)/gu
const TIME_FORMAT = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

export function tokenizeTweetText(text: string): TweetToken[] {
  const tokens: TweetToken[] = []
  let cursor = 0
  for (const match of text.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0
    if (index > cursor) {
      tokens.push({ type: "text", text: text.slice(cursor, index) })
    }
    let raw = match[0]
    let trailing = ""
    if (raw.startsWith("http")) {
      const trimmed = raw.replace(/[.,;:!?)\]]+$/, "")
      trailing = raw.slice(trimmed.length)
      raw = trimmed
    }
    if (raw.startsWith("@")) {
      tokens.push({
        type: "mention",
        text: raw,
        href: `https://x.com/${raw.slice(1)}`,
      })
    } else if (raw.startsWith("#")) {
      tokens.push({
        type: "hashtag",
        text: raw,
        href: `https://x.com/hashtag/${encodeURIComponent(raw.slice(1))}`,
      })
    } else {
      tokens.push({ type: "url", text: raw, href: raw })
    }
    if (trailing) tokens.push({ type: "text", text: trailing })
    cursor = index + match[0].length
  }
  if (cursor < text.length) {
    tokens.push({ type: "text", text: text.slice(cursor) })
  }
  return tokens
}

export function formatTweetNumber(value: number | undefined) {
  if (!value || !Number.isFinite(value)) return "0"
  const abs = Math.abs(value)
  const compact = (next: number) =>
    (Math.round(next * 10) / 10).toString()
  if (abs >= 1_000_000) return `${compact(value / 1_000_000)}M`
  if (abs >= 1_000) return `${compact(value / 1_000)}k`
  return String(Math.round(value))
}

export function formatTweetDate(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  return `${TIME_FORMAT.format(date)} · ${DATE_FORMAT.format(date)}`
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}

function tweetUrl(post: TweetPost) {
  return (
    post.url ??
    `https://x.com/${post.author.handle.replace(/^@/, "")}/status/${post.id}`
  )
}

function VerifiedMark() {
  return (
    <svg
      viewBox="0 0 22 22"
      role="img"
      aria-label="Verified account"
      className="size-3.5 shrink-0 fill-current text-fg-2"
    >
      <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
    </svg>
  )
}

function TweetAuthorLine({
  author,
  size = "default",
}: {
  author: TweetAuthor
  size?: "sm" | "default"
}) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <Avatar size={size}>
        {author.avatarUrl ? (
          <AvatarImage src={author.avatarUrl} alt={author.name} />
        ) : null}
        <AvatarFallback>{initials(author.name)}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-col">
        <span className="flex min-w-0 items-center gap-1">
          <span className="truncate text-xs font-medium text-fg-1">
            {author.name}
          </span>
          {author.verified ? <VerifiedMark /> : null}
        </span>
        <span className="truncate text-2xs text-fg-3">
          @{author.handle.replace(/^@/, "")}
        </span>
      </span>
    </div>
  )
}

function TweetText({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  return (
    <p className={cn("whitespace-pre-wrap", className)}>
      {tokenizeTweetText(text).map((token, index) =>
        token.type === "text" ? (
          <React.Fragment key={index}>{token.text}</React.Fragment>
        ) : (
          <a
            key={index}
            href={token.href}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-xs text-fg-1 underline decoration-line-chip underline-offset-2 outline-none transition-colors duration-hover-out hover:duration-instant hover:decoration-fg-3 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            {token.text}
          </a>
        )
      )}
    </p>
  )
}

function TweetMediaGrid({ media }: { media: TweetMedia[] }) {
  const items = media.slice(0, 4)
  if (!items.length) return null
  return (
    <div
      className={cn(
        "mt-3 grid gap-1 overflow-hidden rounded-md border-[0.5px] border-line-chip",
        items.length === 1 ? "grid-cols-1" : "grid-cols-2"
      )}
    >
      {items.map((item, index) => (
        <div
          key={`${item.alt}-${index}`}
          className={cn(
            "relative overflow-hidden bg-control",
            items.length === 1
              ? item.wide
                ? "aspect-[16/9]"
                : "aspect-[4/3]"
              : "aspect-square",
            items.length === 3 && index === 0 && "row-span-2 aspect-auto"
          )}
        >
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-1.5 p-3 text-center">
              <ImageIcon className="size-4 text-fg-4" />
              <span className="line-clamp-3 text-2xs text-fg-3">
                {item.alt}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function QuoteCard({ quote }: { quote: TweetQuote }) {
  return (
    <figure className="mt-3 rounded-md border-[0.5px] border-line-chip p-3">
      <div className="flex items-center justify-between gap-2">
        <TweetAuthorLine author={quote.author} size="sm" />
        <time
          dateTime={quote.createdAt}
          className="shrink-0 text-2xs text-fg-4"
        >
          {formatTweetDate(quote.createdAt)}
        </time>
      </div>
      <blockquote className="mt-1.5">
        <TweetText
          text={quote.text}
          className="text-xs leading-5 text-fg-2"
        />
      </blockquote>
    </figure>
  )
}

function Metric({
  icon,
  value,
  label,
}: {
  icon: React.ComponentProps<typeof Icon>["icon"]
  value: number | undefined
  label: string
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs text-fg-3"
      aria-label={`${formatTweetNumber(value)} ${label}`}
      title={`${formatTweetNumber(value)} ${label}`}
    >
      <Icon icon={icon} size={14} />
      <span className="tabular-nums">{formatTweetNumber(value)}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export interface TweetCardProps
  extends Omit<React.ComponentProps<"article">, "children"> {
  /** `null` renders the not-found state; use `loading` for the skeleton. */
  post: TweetPost | null
  loading?: boolean
  showDate?: boolean
  showLikeButton?: boolean
  showCopyLink?: boolean
  showMetrics?: boolean
  liked?: boolean
  defaultLiked?: boolean
  onLikeChange?: (liked: boolean) => void
  onCopyLink?: (url: string) => void
}

const CARD_CLASS =
  "flex w-full max-w-[590px] min-w-0 flex-col rounded-xl border-[0.5px] border-line-chip bg-raised p-4 text-left"

function TweetCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="tweet-card-skeleton"
      aria-busy="true"
      aria-label="Loading post"
      className={cn(
        CARD_CLASS,
        "[&_[data-slot=skeleton]]:bg-control-hover",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-6 shrink-0 rounded-avatar" />
        <div className="flex flex-col gap-1">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-2.5 w-20" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-1.5">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      <Skeleton className="mt-3 h-36 w-full rounded-md" />
      <div className="mt-3 flex items-center gap-4">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  )
}

function TweetCardNotFound({ className }: { className?: string }) {
  return (
    <div
      data-slot="tweet-card-not-found"
      role="status"
      className={cn(CARD_CLASS, "items-center", className)}
    >
      <Empty className="p-2">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Icon icon={BubbleChatIcon} size={16} />
          </EmptyMedia>
          <EmptyTitle>This post isn’t available</EmptyTitle>
          <EmptyDescription>
            It may have been deleted, or the account changed who can see it.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}

const TweetCard = React.forwardRef<HTMLElement, TweetCardProps>(
  function TweetCard(
    {
      post,
      loading = false,
      showDate = true,
      showLikeButton = true,
      showCopyLink = true,
      showMetrics = true,
      liked: likedProp,
      defaultLiked = false,
      onLikeChange,
      onCopyLink,
      className,
      ...props
    },
    ref
  ) {
    const [likedState, setLikedState] = React.useState(defaultLiked)
    const liked = likedProp ?? likedState
    const [copied, setCopied] = React.useState(false)
    const copyTimer = React.useRef<number | null>(null)

    React.useEffect(
      () => () => {
        if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
      },
      []
    )

    if (loading) return <TweetCardSkeleton className={className} />
    if (!post) return <TweetCardNotFound className={className} />

    const url = tweetUrl(post)
    const metrics = post.metrics ?? {}
    const likeCount = Math.max(
      0,
      (metrics.likes ?? 0) + (liked ? 1 : 0) - (defaultLiked ? 1 : 0)
    )

    const toggleLike = () => {
      const next = !liked
      if (likedProp === undefined) setLikedState(next)
      onLikeChange?.(next)
    }

    const copyLink = async () => {
      onCopyLink?.(url)
      try {
        await navigator.clipboard?.writeText(url)
      } catch {
        // Clipboard permission is optional; the label still confirms intent.
      }
      setCopied(true)
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500)
    }

    return (
      <article
        ref={ref}
        data-slot="tweet-card"
        aria-label={`Post by ${post.author.name}`}
        className={cn(CARD_CLASS, className)}
        {...props}
      >
        <header className="flex items-start justify-between gap-2">
          <TweetAuthorLine author={post.author} />
          <a
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`View ${post.author.name}’s post on X`}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 outline-none transition-colors duration-hover-out hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            <ArrowUpRightIcon className="size-3.5" />
          </a>
        </header>

        <TweetText
          text={post.text}
          className="mt-3 text-[13px] leading-6 text-fg-2"
        />

        {post.media?.length ? <TweetMediaGrid media={post.media} /> : null}
        {post.quote ? <QuoteCard quote={post.quote} /> : null}

        {showDate ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-2xs text-fg-3">
            <time dateTime={post.createdAt}>
              {formatTweetDate(post.createdAt)}
            </time>
          </div>
        ) : null}

        {showMetrics || showLikeButton || showCopyLink ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-4 border-t-[0.5px] border-line-panel pt-2.5">
            {showMetrics ? (
              <>
                <Metric icon={BubbleChatIcon} value={metrics.replies} label="replies" />
                <Metric icon={Refresh01Icon} value={metrics.reposts} label="reposts" />
                {showLikeButton ? (
                  <button
                    type="button"
                    aria-pressed={liked}
                    aria-label={liked ? "Unlike this post" : "Like this post"}
                    onClick={toggleLike}
                    className="inline-flex items-center gap-1.5 rounded-action-24 px-1 py-0.5 text-xs text-fg-3 outline-none transition-colors duration-hover-out hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 aria-pressed:text-fg-1"
                  >
                    <Icon
                      icon={FavouriteIcon}
                      size={14}
                      className={liked ? "fill-current" : undefined}
                    />
                    <span className="tabular-nums">
                      {formatTweetNumber(likeCount)}
                    </span>
                  </button>
                ) : (
                  <Metric icon={FavouriteIcon} value={metrics.likes} label="likes" />
                )}
                <Metric icon={EyeIcon} value={metrics.views} label="views" />
              </>
            ) : null}

            {showCopyLink ? (
              <button
                type="button"
                onClick={() => void copyLink()}
                className="ml-auto inline-flex items-center gap-1.5 rounded-action-24 px-1 py-0.5 text-xs text-fg-3 outline-none transition-colors duration-hover-out hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
              >
                {copied ? (
                  <CheckIcon className="size-3.5 text-success" />
                ) : (
                  <CopyIcon className="size-3.5" />
                )}
                <span>{copied ? "Copied" : "Copy link"}</span>
                <span className="sr-only" role="status">
                  {copied ? "Link copied to clipboard" : ""}
                </span>
              </button>
            ) : null}
          </div>
        ) : null}
      </article>
    )
  }
)

export { TweetCard, TweetCardSkeleton, TweetCardNotFound }
