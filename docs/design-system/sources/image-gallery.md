# Image gallery study — Kobra (kobra.systems)

Source: https://kobra.systems/components/image-gallery (preview inspected 2026-11-29, DOM and
interactive behaviour observed in Chrome). Registry hand-off: https://kobra.systems/r/image-gallery.md.

## Licence

**Proprietary / paid.** The page says "Part of the paid library" and offers "Buy component ($19)";
the site footer reads "© 2026 All rights reserved" and the pricing page sells one-time commercial
licences. No repository, licence file or source is published for this component. **No code was
copied.** The rebuilt component follows the published behaviour, props and visible measurements
only, under our own implementation.

## What it does

A photo gallery laid out as justified rows (each row fills the container at a shared height, fitted
by linear partition). Pressing a photo flies it into a full-screen lightbox on a spring while the
neighbouring photos ripple away. `rowHeight` (240), `gap` (8), `rippleZoom` (true) and `minPerRow`
(2) tune it. Exports `ImageGallery`, `LightboxPhoto` and `ImageGalleryImage` (the last two are the
photo record / trigger pieces). Installs alongside `@kobra/button`.

## Anatomy (source)

- Gallery root (`data-slot="image-gallery"`) — a vertical stack of rows with `--lightbox-gap`.
- Row (`data-slot="lightbox-row"`) — flex, gap.
- Item (`data-slot="lightbox-item"`, `figure`) — `aspect-ratio: var(--ratio)`, `flex-grow:
  var(--part)`, basis 0, so one row's images share the row width by aspect.
- Frame (`data-slot="lightbox-frame"`) — rounded image mask, `bg: var(--tile)` placeholder colour,
  image fades in on load.
- Open button — an absolutely positioned, transparent button over the whole tile (`aria-haspopup=
  "dialog"`), 150ms active scale to 96%.
- Caption (`figcaption`) — credit pill bottom-left, fades in on hover/focus, always visible on
  coarse pointers.
- Each tile carries ripple CSS variables (`--ripple-x/y/scale/blur/out/home`), distance-scaled so
  the neighbours move out in a wave when the lightbox opens.

## States

- Rest: row fitted to width, images at object-contain on a dominant-colour tile.
- Hover/focus-visible: credit pill fades in (200ms), focus ring on the whole tile (2px offset).
- Press: frame scales to 96% over 150ms.
- Lightbox open: the pressed tile is "lifted" and flies to the viewer; neighbours ripple
  (translate/scale/blur/opacity) with stagger; the gallery retains its layout behind.
- Image loading: tile colour shows, image fades in (300ms).
- Coarse pointer: captions are always visible.

## Interactions

- Click/tap a tile opens the lightbox at that index; `rippleZoom` can be turned off.
- Zoom and pan happen inside the viewer (keyboard in the source; see lightbox study).
- The gallery itself has no selection or keyboard grid navigation in the source (its only controls
  are the tile buttons).

## Motion

- Ripple: 300ms and 220ms stages, `cubic-bezier(0.23,1,0.32,1)` and
  `cubic-bezier(0.33,1,0.68,1)`, with per-neighbour delays (≈10–17ms in the observed row).
- Frame press: 150ms ease-out; caption fade 200ms; image load fade 300ms.
- All motion is disabled under `prefers-reduced-motion` in the source.

## Dependencies

`@base-ui/react` (dialog), `@tabler/icons-react`, Tailwind, and Motion for the spring flight (per
the page's composition notes and the springy preview). Ours uses Base UI Dialog, our Hugeicons
wrapper, CSS transitions and our motion tokens; no new dependency.

## What we rebuilt

The justified-row fit (`partitionJustifiedRows`), grid and masonry layouts, hover/focus captions,
selection (checkbox overlay, controlled/uncontrolled), roving keyboard navigation, and opening our
own `Lightbox`. Ripple flight is simplified to a token-based dialog enter (our system has no
per-tile spring), and the gallery's placeholders use `bg-sunken`.
