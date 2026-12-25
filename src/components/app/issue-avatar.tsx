import { cn } from "cn"

import type { IssueUser } from "#/demo/issues"

/* Content palette used for deterministic per-user avatar colours. */
const palette = [
  "var(--c-neutral)",
  "var(--c-slate)",
  "var(--c-indigo)",
  "var(--c-cyan)",
  "var(--c-green)",
  "var(--c-yellow)",
  "var(--c-orange)",
  "var(--c-pink)",
  "var(--c-red)",
]

function colorFor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash + name.charCodeAt(i)) | 0
  return palette[Math.abs(hash) % palette.length]
}

export interface IssueAvatarProps {
  user: IssueUser
  className?: string
}

/**
 * 18px initials avatar (r50%, initials 9/400) — pass a className to resize
 * (e.g. `size-4 text-[8px]` inside 28px property pills).
 * Initials are explicitly 9px / single-line: the body sets 15px +
 * `overflow-wrap:anywhere`, which would wrap the two letters and stack
 * them below the circle inside an 18px box.
 */
export function IssueAvatar({ user, className }: IssueAvatarProps) {
  return (
    <span
      data-slot="issue-avatar"
      title={user.name}
      className={cn(
        "grid size-[18px] shrink-0 place-items-center overflow-hidden rounded-avatar text-[9px] leading-none whitespace-nowrap font-normal text-on-solid select-none",
        className
      )}
      // Inline lineHeight: tailwind-merge can drop `leading-none` when a
      // caller passes `text-[Npx]`, and the inherited 20px line box would
      // then overflow the circle.
      style={{ backgroundColor: colorFor(user.name), lineHeight: 1 }}
    >
      {user.initials}
    </span>
  )
}

/** Muted placeholder shown where an avatar would be, but nothing is assigned. */
export function IssueAvatarPlaceholder({ className }: { className?: string }) {
  return (
    <span
      data-slot="issue-avatar-placeholder"
      className={cn(
        "grid size-[18px] shrink-0 place-items-center rounded-avatar border-[0.5px] border-line-chip text-fg-4",
        className
      )}
    >
      <svg viewBox="0 0 10 10" className="size-2.5 fill-current">
        <circle cx="5" cy="3.4" r="2.1" />
        <path d="M5 6.2c-2.2 0-3.6 1.1-3.9 2.8h7.8C8.6 7.3 7.2 6.2 5 6.2Z" />
      </svg>
    </span>
  )
}
