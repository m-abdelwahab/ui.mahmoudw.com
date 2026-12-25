# Spell UI — QR code (source study)

Source: https://spell.sh/docs/qr-code · https://github.com/xxtomm/spell-ui/blob/main/registry/spell-ui/qr-code.tsx
Author: Spell UI (xxtomm) · Licence: MIT (repo LICENSE, 2025 Spell UI).
Adapted: rendering approach (custom rounded finder patterns + separated data modules)
rebuilt with the `uqr` encoder and our tokens; no source code copied.

## What it does
Encodes `value` with the `qrcode` package at an error-correction level (L/M/Q/H), then
draws the matrix as an SVG: three hand-drawn rounded finder patterns, all other dark
modules as circles, on a rounded background rect.

## Anatomy
- `<svg width height viewBox>` with `aria-label="QR code for {value}"`.
- Background rect, full size, `rx=12`.
- Finder patterns measured in modules: outer 7×7 filled `rx=12`, inner 5×5 cut back to
  the background colour `rx=8`, inner 3×3 filled `rx=3`.
- Data modules: circle radius = moduleSize / 3, centred in each cell.
- No quiet zone beyond the background rect's own inset.

## States / interactions / keyboard
None. Render-only; returns `null` when encoding throws.

## Props
`value`, `size` (268), `fgColor` (`var(--foreground)`), `bgColor` (`var(--background)`),
`errorCorrectionLevel` (`M`), `className`, all SVG props.

## Dependencies
`qrcode` (encoding only). No network.

## Rebuild notes (unified system)
- Encoder: `uqr` (MIT, zero dependencies, ~4 KB) — `encode(value, { ecc, border })`.
- Kept the visual idea but squared the dots (no `rx`) because the theme has no
  fully-round shapes; finders are rounded squares whose radius scales with the module.
  Measured in the browser: no module or finder approaches half its shorter side.
- Optional centre tile: initial letter in the SVG (exportable) or a ReactNode logo
  overlay (display only), with quiet padding to protect the scan.
- Token colours on a light `--on-solid` tile with a token border/radius, dark ink from
  `light-dark(--fg-1, --window)`, a real quiet zone (2 modules),
  accessible name, error-correction selector in the demo, and an imperative handle
  that produces a standalone SVG data URL / download with resolved colours.
