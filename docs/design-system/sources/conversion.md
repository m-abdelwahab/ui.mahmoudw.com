# Kobra — Conversion (source study)

URL: https://kobra.systems/components/conversion
Studied 2026-11-29 in Chrome: language variant, English → Japanese, then
switched the target to French to watch the change animation.

## What it does
A translation / unit conversion card: source and result side by side, each
with its own picker; swap control on the divider; listen and copy on the
result side. Demo prompt: "How do I tell a coworker … in Japanese?" and the
card below it.

## Anatomy (rendered DOM)
- `[data-slot="conversion"]` wrapper (`data-variant="language"`).
- `[data-slot="conversion-card"]` — rounded-2xl (~16px) card, bg card,
  1px ring (`shadow-[0_0_0_1px_var(--border)]`).
- Two sections, `conversion-source` and `conversion-result`, each:
  - 32px header row: a language picker (flag 18px + name + chevron) at 15px
    muted text, inside a 32px hover fill (rounded pill) that expands into a
    searchable combobox; list: 34 languages with native names, check on the
    right, search field at top.
  - body text 15–16px, generous padding (24px sides, 16 top / 24 bottom).
  - result side shows the translated text plus a pronunciation line (when
    `showReading`), and a Listen + Copy icon pair in the header.
- Centre of the divider: a 28px circular swap button (`Swap English and
  Japanese`) with two arrows; on mobile sections stack and the border moves
  from vertical to horizontal.
- Source body was a textbox ("Text to translate") in the DOM; result body is
  plain text. Pending prop exists (`false` default).
- Variants: `language`, and unit kinds (currency, length, area, volume, mass,
  temperature, speed, time, data, energy, power, pressure, angle).
- PropTypes: `variant`, `from`, `to`, `onChange`, `pending`, `languages`,
  `showReading`, `flagBase`, `value`, `locale`, `rates`, `history`,
  `defaultRange`, `asOf`, `className`.

## States
- default: both panes populated.
- picker open: searchable combobox, selected check, hover highlight.
- changing target: no skeleton on the live demo; the old text and picker
  crossfade/blur/slide (`opacity`, `filter: blur(2px)`, `translateX`) while the
  new text settles — observed after choosing French: header width changed and
  the result body swapped to the French sentence + reading.
- `pending` prop: documented but not exercised on the demo; intended to show
  an unresolved result (the composer/composer family uses rotating texts).
- missing/error: no visible error state.

## Keyboard / a11y
- Pickers are real buttons with `aria-haspopup="listbox"`, `aria-expanded`,
  and combobox search input (`aria-label="Search languages"`).
- Swap is a labelled icon button. Listen/Copy are labelled icon buttons.
- Result pronunciation is text, not aria-hidden.

## Motion
- Picker pill width/height transitions 150ms ease-out; text swap uses
  opacity + 2px blur + 12px translate over ~150ms. Motion-reduce variants are
  present on the item check (scale/opacity/blur removed).
- Card/panes do not animate height; the source demo wraps the card in a
  measuring container.

## Dependencies
- React, Base UI combobox primitives, Motion (site composition section says
  "Built on Motion"), flag SVGs served from kobra.systems.

## Licence
- Paid gallery ("Buy component ($19)", "Upgrade to Kobra Pro"); source pane
  is blurred/locked and no permissive licence or repo is linked.
- **All rights reserved → behaviour-only rebuild.** No code copied.

## What we adapted
- The source → result pair and hairline divider became the diff preview
  (`Selection` / `Revision`) in AiResponse, with removed words struck in a
  danger tint and added words in a success tint.
- The compact swap/divider rhythm and muted pane labels informed the panel
  header/footer and the streaming wait state (blur/opacity settling).
- Our pickers use the existing Base UI `Combobox` tokens and our own flag-free
  language names.
