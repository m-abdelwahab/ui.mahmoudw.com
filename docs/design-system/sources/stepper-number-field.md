# Stepper — number-flow study (uiarc.dev Number field)

Source: https://uiarc.dev/components/number-field (spec page + `/components/number-field/markdown` + public
registry item `https://uiarc.dev/r/number-field.json`). Studied 2026-11-29.

## Licence

The page lists the component as **Free, open source**, but neither the page, the markdown, the registry item nor the
docs introduction states an SPDX licence. Base UI, by contrast, is MIT (`mui/base-ui`, Copyright Material-UI SAS).
Because Arc's licence could not be confirmed, **none of its code was copied**: the rolling value is an independent
implementation from the documented motion behaviour, using CSS tokens and the already-installed `motion` package.
Header comments in our files credit the study URL only.

## What it does

A bounded numeric spinbutton with −/+ buttons, rolling (odometer) digits, hold-to-repeat, optional label scrubbing
and prefix/suffix affixes. Typing edits a plain draft; the rolling digits return once the draft commits.

## Anatomy

- Field wrapper (`data-size` sm/md/lg) → label row (label + transient limit note) → control shell
  (hairline border, focused border darkens; warning tint only for an out-of-range draft) → decrease button,
  value wrap (affixes + number), increase button → helper row → polite live region.
- The number is a relative grid: animated display (aria-hidden) and the real `<input role="spinbutton">` share one
  cell; while editing a plain mirror shows the draft. Affixes are separate inline slots.
- Each digit is a vertical wheel of 0–9 glyphs; the visible glyph is positioned by a motion value, neighbours are
  clipped and feathered by a vertical mask.

## States

- Rest: 1px border, surface, secondary-coloured buttons/icons.
- Hover: shell border becomes strong; step button takes the muted fill and foreground icon.
- Press: button fill deepens instantly, icon scales to 0.82, spring release.
- Focus: shell border foreground; stepper button shows its hover fill.
- Limit: step button stays focusable but `aria-disabled`, dims to ~32%; pressing it strains the value a few pixels
  toward the limit and springs home, the refused icon shakes once, the limit note rises in for ~1.5s.
- Out-of-range draft: warning-tinted shell + text note (copy, never colour alone), spring back to the limit on commit.
- Disabled: opacity 0.5, muted surface, not-allowed cursor, no repeats.
- Reduced motion: value changes at once, no strain/shake; a brief warning tint answers a refused press.

## Interactions

- Press/hold step: one step immediately, repeat after 400ms, interval ramps 150ms → 40ms; held at a limit it keeps
  leaning every 240ms.
- Keyboard: Arrow Up/Down step; Shift+Arrow, PageUp/PageDown take `largeStep` (default 10×step); Home/End jump to
  bounds when not drafting; Enter commits/clamps (or selects); Escape reverts the draft.
- Typing: only digits, group/decimal separators and a minus sign are accepted; valid in-range drafts apply live;
  past-max warns immediately, under-min after 700ms.
- Scrub (optional): drag the label 6px per step with pointer capture; overscroll resists and springs back.

## Motion

- Digit wheels turn in the direction the number moved; a wheel takes the short way around (max ±5) so a clamp
  never spins. Position is a spring (Arc's `snappy`) so retargeting mid-roll is continuous.
- New/removed columns (9 → 10) open/close width on a spring, scale 0.7 → 1 and blur in; symbols join the same
  enter/exit.
- Affix characters are keyed by index so "seat" → "seats" only opens the new "s"; word widths follow on a spring.
- Helper/limit rows animate height; limit note rises from the side it guards (up for max, down for min).
- Reference timing: hold delay 400ms, repeat 150→40ms, limit push 240ms, hint 1.5s, under-min warn 700ms,
  strain window 700ms; Arc's springs (morph/snappy/smooth) and durations fast/standard/instant.
- `useReducedMotion` swaps every spring for an instant cut and keeps only a short opacity fade.

## Accessibility

- `role="spinbutton"` with `aria-valuenow/min/max` and `aria-valuetext` including affixes.
- Buttons are "Increase/Decrease <label>", `aria-controls` the input, `aria-disabled` at the limit.
- Digits are aria-hidden; a polite live region announces each change and which limit was met.
- Pointer focus draws no ring; keyboard focus uses the shared ring; warnings are copy + border, not colour alone.

## Dependencies

`motion` (springs, motion values, AnimatePresence), `lucide-react` (icons), hand-written CSS module.
We already have `motion@14` in `package.json`; icons come from our Hugeicons wrapper.

## What we took

Only the value-roll behaviour: a per-digit wheel, direction-aware and accumulating deltas, wrapping 9→0, short
path for big jumps, clamped/typed jumps cut instead of spinning, editing shows plain text. Everything else
(API, sizes, states, keyboard, validation, labels) stays our existing Attio-behaviour Linear-style stepper.
