# Image compare study — Arc UI (uiarc.dev)

Source: https://uiarc.dev/components/image-compare and
https://uiarc.dev/components/image-compare/markdown. Registry source read from
https://uiarc.dev/r/image-compare.json (`registry/components/image-compare/image-compare.tsx`,
`.module.css`). Studied 2026-11-29.

## Licence

**MIT**, Copyright (c) 2026 Elia Kuratli. The Arc licence page lists free components as MIT
(uiarc.dev/license); the Pro licence does not apply to this free component. Header credit kept in
`src/components/ui/image-compare.tsx`.

## What it does

Two images are stacked in a fixed-aspect frame. Dragging anywhere on the frame (or arrowing the
handle) moves a vertical or horizontal divider that clips the "before" image, revealing the
"after" image underneath. Used for photo grades, redesigns and cleanup results.

## Anatomy

Root frame → after layer (full) → before layer (clipped by `inset(…, 100-position %, …)`) →
1px divider line → 28px handle with two chevrons (role="slider") → two caption chips
("Before" / "After", aria-hidden). `aspectRatio` defaults to `3 / 2`.

## States

- Rest: 50% divider, both captions visible.
- Hover: handle text lifts one rung.
- Press/drag: handle stretches (scale 1.05) and the divider follows the pointer.
- Caption fade: a caption fades as its side gets narrower than ~14%.
- Focus: one-step ring on the handle.
- Settled: divider stays where released; double click recenters to 50%.

## Interactions

- Pointer down anywhere in the frame jumps the divider there and starts a drag; pointer capture
  keeps it tracking outside the frame; release settles.
- Keyboard: Arrow keys move 1% (10% with Shift), PageUp/PageDown 10%, Home/End 0/100.
- Double click on the handle recenters.
- Touch: `touch-pan-y` (horizontal compares) / `touch-pan-x` (vertical) so the page still scrolls
  along the other axis.

## Accessibility

Handle is a focusable `role="slider"` with aria-orientation, valuemin/max/now and valuetext
("40% after"); captions are aria-hidden; images carry their own alt text from the consumer.

## Motion

Arc springs the divider with release velocity and stretches the handle. Ours follows the pointer
directly (no per-frame React spring), with a `duration-quick` / `ease-out-expo` settle only for
keyboard and release; while dragging transitions are off. Reduced motion is served by the tokens
(zero durations), and there is no essential motion.

## Dependencies

Arc: `motion`, `lucide-react`. Ours: none beyond React — pointer events, CSS clip-path and our
Hugeicons wrapper (chevrons + grip).

## What we took

The API (`before`, `after`, controlled `position` + `defaultPosition` + `onPositionChange`,
`orientation`, `labels`, `label`, `aspectRatio`, `className`) and all keyboard bindings. Styling is
rebuilt with Linear tokens: `rounded-lg` frame, `rounded-action-28` handle (role token, never
`rounded-full`), `bg-floating` + `shadow-menu` handle, caption chips with `rounded-chip`.
