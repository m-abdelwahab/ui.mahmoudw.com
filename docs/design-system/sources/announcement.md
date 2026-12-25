# Announcement study — BoardUI (boardui.com)

Source: https://www.boardui.com/components/announcement. Full source is published on the page
(`components/base/announcement/announcement.tsx`). Studied 2026-11-29.

## Licence

**MIT** for the free source: the BoardUI licence page says "The Free source is published on GitHub
under the MIT licence" (boardui.com/license; github.com/BoardUI/boardui). The LICENSE file reads
"MIT License, Copyright (c) 2026 Mertcan Dundar Esmergul (BoardUI)". The page's Pro terms do not
apply. Header credit kept in `src/components/ui/announcement.tsx`.

## What it does

A dismissible announcement card sized for a sidebar footer: leading icon, title, optional
description, optional full-width secondary action and an optional close button. Dismissal is
self-managed with a blur/scale exit; an optional intro delay lets it appear after the surrounding
UI settles.

## Anatomy (source)

Card (p 12, radius 12, border, no shadow) → content (icon 20, close xs absolute top-right, text:
title 14/20 medium + description 13/18 secondary) → optional full-width secondary button.

## Our adaptation

The source is a card; the brief asks for a top/inline announcement with a tag, message, link and
dismiss ×, with dismissal remembered per id and variants. Anatomy: surface → tag chip → message →
inline action link with arrow → 24px dismiss icon button. Appearances: full-width `bar` (flush
edges, bottom hairline), inline strip, compact floating `pill`. Variants: info (neutral),
success (green hairline/tag), warning (amber hairline/tag).

## States

- Visible / dismissed (collapsed via height+fade, reduced motion zeroed).
- Dismissed is remembered in localStorage at `demo:announcement:<id>`.
- Controlled `dismissed` bypasses storage; `onDismiss` still fires.
- Hover on link/dismiss: control-hover fill and one-rung text lift; focus-visible one-step ring.
- No action or no tag is allowed; `dismissible={false}` hides ×.

## Interactions

Dismiss × collapses the bar and persists the id. The action renders an `<a>` when `href` is given,
otherwise a `<button>` calling `onClick`. No keyboard shortcut is claimed; all controls are normal
tab stops.

## Motion

Source: 250ms blur + fade + scale .85 exit; optional intro rises 15px and scales from .85 after a
delay. Ours: 180ms height + opacity collapse on our pop easing; no entrance animation. Reduced
motion is handled by `useReducedMotion` (zero duration), and colours/radius come from tokens.

## Dependencies

Source: `motion`, `@remixicon/react`, BoardUI button/close-button/cx. Ours: `motion/react`
(already installed), Badge, Button grammar and Hugeicons (X + arrow). No new package.

## What we took

The dismissal callback/focus intent and the general anatomy, plus the accessible dismiss label.
The card layout was replaced by the requested bar/pill, and storage per id was added so several
announcements can be dismissed independently.
