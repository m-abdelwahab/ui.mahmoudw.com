# Countdown study — Arc UI (uiarc.dev)

Source: https://uiarc.dev/components/countdown and its Markdown page. Registry source read from
https://uiarc.dev/r/countdown.json (`registry/components/countdown/countdown.tsx`, `.module.css`).
Studied 2026-11-29.

## Licence

**MIT**, Copyright (c) 2026 Elia Kuratli (uiarc.dev/license). Header credit kept in
`src/components/ui/countdown.tsx`.

## What it does

Counts down to a fixed instant with rolling digit wheels, in a large display form (days / hours /
minutes / seconds with unit labels) or a compact one-line pill for banners and table cells. At zero
the digits morph into a complete state with a pulsing live dot, and `onComplete` fires once.

## Anatomy

Root (`role="timer"`, named by `label`) → unit groups; each group has a colon before it (large
only), digit wheels (each digit is a clipped 1.12em window) and a unit label (Days/Hours/… or
d/h/m/s) → complete label with live dot. Hidden live text mirrors the remainder in words.

## States

- Pending: still resolving the clock (digits show zeros, aria hidden).
- Running: each changed digit rolls; unchanged wheels stay still.
- Complete: digits swap to `completeLabel` ("Live now") + pulsing dot.
- Invalid target: an em dash with "Countdown unavailable" for assistive tech.
- Compact: the same states in one line, 28px tall.

## Interactions

No pointer interaction; it is a live timer. `onComplete` fires when the count crosses zero while
mounted (not when mounted already past). Targets accept Date, epoch ms, ISO with offset, or wall
time plus `timeZone`; `clock` allows a server-synced source.

## Accessibility

`role="timer"` with `aria-label`; visible digits are aria-hidden; an `aria-live="polite"` status
reads the remainder, dropping seconds above a minute; the complete string is read as-is.

## Motion

Arc springs digit wheels both ways and morphs the width/height of the shell. Ours rolls the changed
digit upward on entry and out on exit (260ms, our pop easing), with an 18ms stagger on first
reveal; reduced motion uses no translation and zero duration, and the ping dot is hidden. Ticking is
aligned to the next whole second.

## Dependencies

Arc: `motion`. Ours: `motion/react` (already in the repo for the stepper), plus `Intl` for zones.
No new package.

## What we took

The API (`target`, `timeZone`, `units`, `variant`, `completeLabel`, `onComplete`, `label`, `clock`)
and the timezone-safe `toEpoch` / unit-splitting logic, rewritten and exported for tests. Styling:
`clamp(1.75rem,12.5cqi,3rem)` digits on a container-query root, `text-2xs` unit labels, `bg-raised`
compact pill with role radius, `rounded-dot` live dot (never a circle).
