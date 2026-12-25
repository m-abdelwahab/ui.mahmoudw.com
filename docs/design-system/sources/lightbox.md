# Lightbox study — Kobra (kobra.systems)

Source: https://kobra.systems/components/lightbox (preview inspected 2026-11-29, DOM and keyboard
behaviour observed in Chrome) plus https://kobra.systems/r/lightbox.md.

## Licence

**Proprietary / paid.** Listed in the paid library ("Buy component ($19)"); site footer: "© 2026 All
rights reserved". No source or licence file is published. **No code was copied**; the rebuild is
from observed behaviour, the documented props and the visible structure.

## What it does

A single photo that opens a full-screen viewer when pressed. Props are `src`, `alt`, `width`,
`height` and `className`; it passes through unknown props and carries `data-slot`s. The preview
opens the same viewer used by the image gallery (counter `1 / 20`, close, prev/next, caption,
keyboard zoom/pan, neighbouring photos in a strip).

## Anatomy (source)

- Dialog (`role="dialog"`, `fixed inset-0 z-[91]`), labelled by the current image alt.
- Stage (`data-slot="lightbox-stage"`) — full-screen pointer surface; cursor zoom-out, grab when
  zoomed, grabbing while dragging.
- Strip (`data-slot="lightbox-strip"`) — three mounted slides: previous, current, next, each
  translated `-100% / 0 / +100%`, so a swipe/arrow moves the strip.
- Slide — `aspect-ratio` box, width `min(100cqw, 70cqh * ratio)`, padding 16/48; tile colour behind
  the image; image fades in on load (300ms).
- Current slide (`data-slot="lightbox-zoom"`) — the element that scales/pans.
- Chrome (`data-slot="lightbox-chrome"`) — counter pill top-left; close ghost icon top-right; 32px
  prev/next buttons vertically centred at desktop `pointer:fine`; caption/credit link bottom-left.
  Chrome fades out after idle (200ms) and back on pointer/keyboard input.
- `aria-live="polite"` sr-only line announces "<alt>, 1 of 20".

## States

- Open/close: Base UI dialog with backdrop fade.
- Rest: chrome visible; image contained.
- Idle: chrome hidden (200ms).
- Zoomed: `data-zoomed` on the stage; cursor grab; drag pans.
- Dragging: `data-dragging`; cursor grabbing.
- Loading: tile colour, image fades in.
- Single photo: no neighbours/arrows (the lightbox page demo is one photo).

## Interactions

- Press photo → open at it. Escape or close → close and return focus (Base UI Dialog).
- ArrowLeft/ArrowRight → previous/next (observed; counter and aria-label update).
- Keyboard zoom/pan (documented in the page meta description: "keyboard zoom and pan") using the
  zoomable stage; double-click / wheel gestures are not exposed in the marketing copy.
- Swipe on touch via the translated strip; pointer drag when zoomed.
- Clicking the caption opens the photographer's Unsplash page (`target="_blank"`); our rebuild
  keeps captions as local text/credit, with no external links.
- Focus is trapped by the modal dialog; the dialog container itself takes focus.

## Motion

- Chrome fade 200ms ease-out; image load fade 300ms; tiles/buttons 150ms.
- Opening "flies" the photo on a spring (Motion; the gallery study documents the ripple stages).
- Prev/next slides the strip with Motion spring; counter/alt update.
- `prefers-reduced-motion` removes the transitions in the source.

## Dependencies

Base UI Dialog, Motion, Tailwind, `@tabler/icons-react`. Ours: Base UI Dialog, our Hugeicons
wrapper, CSS transforms + our durations/easings. No new package.

## What we rebuilt (and added)

Full-screen viewer with prev/next (loop or clamp), Home/End, `+`/`-`/`0` zoom, double-click zoom,
pointer drag to pan when zoomed, swipe to change photo when not zoomed, counter, captions, a
thumbnail strip, focus trap + focus return via Base UI, `aria-live` announcements, and
reduced-motion transitions. Zoom buttons are exposed in the chrome (the source only hints at
keyboard zoom).
