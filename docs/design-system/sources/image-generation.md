# Kobra — Image Generation (source study)

URL: https://kobra.systems/components/image-generation
Studied 2026-11-29 in Chrome (demo at 1512×949, dark theme), forming → done.

## What it does
A 3:2 media card that "forms" an image while it is generated. The prompt sits
above it as chat text; the card itself is the loading state. In the demo the
static result is `golden-hills-1280.webp`, revealed after the forming phase.

## Anatomy (from the rendered DOM)
- Root `[data-slot="image-generation"]`, `data-phase` (`forming` → `done`),
  `data-size` (`default` | `full`), inline `aspect-ratio: 1.5 / 1`, radius
  ~16px (card container), `outline-1` black/10 (white/10 dark), bg `muted`.
- Canvas is a button `[data-slot="lightbox-photo"]` (aria-label "Open …",
  aria-haspopup dialog) → lightbox; contains:
  - `<canvas>` trail layer (128×85 buffer).
  - three halftone "cloud" layers: radial dot patterns, 8×8 tiles, small /
    medium / large dots, each with an elliptical radial mask; opacity and
    `--cloud-grow` animate with progress.
  - wash image at low opacity during forming (progressive paint-in).
  - final image fading in at the end.
- Centre chrome: pill (28h, backdrop blur, bg background/70) with a 3×3 grid
  of 2px dots that pulse with staggered delays + stage text.
- Stages observed: `Composing scene` (0%) → `Sketching shapes` (~22–60%) →
  `Refining details` (~60–100) → `done`.
- Bottom progress: 1px rail inset 12 from left/right/bottom, rounded, track
  background/50, indicator foreground/70; role progressbar with
  aria-valuenow (0–100), aria-valuetext = stage.
- Top left: resolution chip, mono 12px, 28h, background/70 + blur.
- Top right: copy (size 7/28) and download (28) icon buttons, same chip fill;
  visible in done; copy shows a check morph; download is a normal `<a download>`.
- Outside: user prompt bubble, assistant caption line, resolution text.

## States
- idle/forming: halftone growing, stage badge, progress rail; actions hidden
  or disabled ("Open …"/"Copy" disabled at 0).
- done: final image fills the card; stage "Refining details"/Done, progress
  100; copy/download available; zoom cursor/lightbox.
- error: not demonstrated on the page; prop surface has no error state. The
  card exposes `progress`, `step`, `src`, `alt`, `resolution`, `size`,
  `bare`, `className`.
- Sizes: `default` 320px, `full` width.

## Motion / timing
- Forming completed in roughly 6–10s in the demo (progress 0 → 22 → 40 → 100
  across sampled calls). `--cloud-grow` 0.55→~1, image-progress 0→1,
  image-refine, image-filled; transitions ~700ms ease-out for cloud growth.
- Dots pulse ~1.2s; stage text is a blur/stream component (`scritto-text`).
- `motion-reduce` variants are present on the cloud/pulse layers (motion
  removed, static opacity ~0.7).
- Progress rail uses a width transition; the demo's own forming loop updates
  `--image-progress` continuously.

## Dependencies
- React, Tailwind/shadcn tokens, a small Motion setup (Kobra states "built on
  Motion" for other components), a canvas trail renderer, a text-streaming
  component. No package we need: our rebuild uses SVG + CSS.

## Licence
- Kobra is a paid component gallery; the demo offers "Buy component ($19)" /
  "Get Pro" and hides the source pane behind the upgrade. No MIT/Apache/ISC
  licence or public repo is linked on the page (checked footer + links).
- **All rights reserved → rebuild from the published behaviour only.** No code
  copied; our implementation is a new Linear-styled SVG/CSS adaptation.

## What we adapted
- 3:2 card, halftone dot field with grow-in, stage badge with 3×3 pulse dots,
  bottom 1px progress rail, resolution chip, copy/retry/insert actions.
- Our result is a deterministic local SVG landscape instead of a photo.
- Error state added (the source has none) because our demo documents states.
