# Spell UI — Signature (source study)

Source: https://spell.sh/docs/signature · https://github.com/xxtomm/spell-ui/blob/main/registry/spell-ui/signature.tsx
Author: Spell UI (xxtomm) · Licence: MIT (repo LICENSE, 2025 Spell UI).
Adapted: no code copied. Behaviour studied, rebuilt as a real signature pad in Linear's system.

## What it does
The source is a display component, not an input: it renders `text` as handwriting and
animates each glyph on with a stroke-wipe mask. It loads `LastoriaBoldRegular.otf` at
runtime with opentype.js, converts every character to an SVG path, then draws each path
twice (a black copy and a white mask copy) and animates `pathLength` 0→1 with motion.

## Anatomy
- Root `motion.svg`, height 100, viewBox `0 0 width 100`, width from the summed glyph advances.
- Per-glyph `<path>`; stroke 2, round linejoin, butt linecap for the visible copy;
  the mask copy uses a font-size-scaled stroke (`fontSize * 0.22`) and round caps.
- `<mask>` in user-space units, one entry animation per glyph.

## States
None — decorative output only, no focus/hover/disabled/readonly.

## Interactions / keyboard
None. Font load failure falls back to an estimated width and renders nothing.

## Motion
Per glyph: `pathLength` delay = `delay + index * 0.2s`, duration `duration` (default 1.5s),
easeInOut; opacity snaps on 0.01s after the same delay. Optional `whileInView` with `once`.

## Dependencies
`motion` and `opentype.js`, plus a font file served from `/public`.

## Rebuild decision (unified system)
A signature control needs pointer/touch drawing, undo, clear, PNG/SVG export and a
keyboard path, so the animation was replaced by an interactive pad:
- pointer events with capture, coalesced samples, quadratic midpoint smoothing;
- strokes stored as normalised points, redrawn on resize and theme change;
- transparent PNG from the canvas, vector SVG from the same point data;
- keyboard alternative is a "Type your name" mode rendered in a handwriting face;
- disabled / read-only states, role-token colours, buttons and toggle grammar from Linear.
