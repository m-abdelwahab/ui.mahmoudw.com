# Activity heatmap study — Arc UI (uiarc.dev)

Source: https://uiarc.dev/components/activity-heatmap and its Markdown page. Registry source read
from https://uiarc.dev/r/activity-heatmap.json (`registry/components/activity-heatmap/…`).
Studied 2026-11-29.

## Licence

**MIT**, Copyright (c) 2026 Elia Kuratli (uiarc.dev/license). Header credit kept in
`src/components/ui/activity-heatmap.tsx`.

## What it does

A GitHub-style contribution calendar: one tinted square per day, week columns, month labels,
weekday hints, a total summary, a five-step legend and a hover/focus tooltip per day. Missing days
count as zero. Level thresholds default to quarters of the busiest day.

## Anatomy

Root → summary (`1,284 contributions in 2025`, optional `actions`) → weekday labels → horizontally
scrollable grid (`role="grid"`, one column per week, seven weekday rows, `gridcell` buttons) →
shared tooltip (29px floating surface) → Less/More legend with five toggle swatches → hidden
legend text + polite live region.

## States

- Level 0–4 fills (empty → busiest).
- Hover/focus: shared tooltip above the cell.
- Selected: `selectedDate` gets a 1px ring.
- Legend pressed: days of other levels fade to 25%; clicking again clears the filter.
- Disabled/empty: an empty `days` array renders no grid; periods with no activity are level 0.

## Interactions

- Hover or focus shows the tooltip; leave/blur hides it.
- Click, Enter or Space selects the day (`onSelectDate`).
- Keyboard: ArrowUp/Down ±1 day, ArrowLeft/Right ±1 week, Home/End first/last day, Escape hides
  the tooltip. A roving tabindex keeps one cell in the tab order.
- Legend swatches toggle a level highlight via `aria-pressed`.
- Grid scrolls horizontally, pinned to the newest weeks.

## Accessibility

`role="grid"` with an accessible `label`; every cell has a full date + count label; hidden legend
explains each level; a polite live region announces the hovered day; tooltip is aria-hidden.

## Motion

Arc waves cells in, sweeps a range change, glides the tooltip and counts the total. Ours keeps only
the colour/opacity transition on hover and the level filter (duration tokens), so reduced motion
needs no special branch. No layout animation.

## Dependencies

Arc: `motion`. Ours: none beyond React and date/Intl — pure model helpers (`buildHeatmap`,
`levelFor`, `defaultThresholds`) are unit-tested.

## What we took

The API (`days`, `label`, `period`, `unit`, `thresholds`, `weekStartsOn`, `selectedDate`,
`onSelectDate`, `actions`, `locale`, `className`) and keyboard model. Colour steps reuse the
primary token at 15/30/55/100% over `bg-control` so the ramp follows the accent scale; cells use
`rounded-swatch` (2px role token), never a circle.
