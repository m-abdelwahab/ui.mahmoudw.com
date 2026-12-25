# Design rules — read before touching any component

This is the long form of our system's rules. The docs site at `/design` renders the same
tokens live, one page per foundation and component family. Tokens live in
`src/styles/tokens.css` and are exposed as Tailwind utilities. **Never hard-code colours,
radii, shadows or durations — use the tokens.**

The authoritative principle-by-principle page is `/design/principles`: each principle has its
rule, concrete values, a do/don't pair built from our components and a quick test. This file
must state every rule the docs state, and every rule here must appear in the docs.

Foundations pages: Principles · Colours · Radius · Typography · Spacing · Elevation · Motion ·
Icons · Accessibility · Data visualisation · Content and writing · Theming.

## Principles

The 15 rules behind the tokens. Full values, do/don't pairs and tests: `/design/principles`.

1. **Colour is an event.** Colour marks act, state, data or depth — never decoration. One
   accent per screen; colour is never the only signal.
2. **One channel per state change.** Filled controls change their fill; transparent controls
   change tint and at most one ink step. Geometry, weight and shadow never move on hover or
   selection.
3. **Rank ink by value, not hue.** Hierarchy is the neutral ink ladder; body text is never
   coloured to create emphasis.
4. **Depth from alpha, structure in solid.** Hover and selection tints are alpha because they
   compose over unknown surfaces; hairlines and borders are solid because they must cover.
5. **Light lifts with shadow, dark lifts with value.** Dark is a full authored theme, not an
   inversion.
6. **Radius follows height.** Actions derive their corner from their height (6/8/10);
   containers follow the 10px scale; there are no pills.
7. **Nested corners subtract the padding.** `inner = max(2px, outer − padding)`.
8. **Nothing is fully round, except radio.** The radius stays below half the element's smaller
   rendered side; radio is distinguished by its inner dot, not its shape.
9. **Floating surfaces own the shadow.** Pages are flat; a floating layer carries its line and
   exactly one shadow, never a stack.
10. **Hover in instant, out slow.** 0ms in, 150ms out; floating layers 90/130ms; reduced
    motion collapses every duration to 0ms.
11. **Two density ladders, one 4px rhythm.** 24 chip / 28 default / 32 large; never stretch one
    ladder into the other.
12. **Field borders match the outline button.** Slate 6 rest border by accepted trade-off;
    focus is what carries the contrast.
13. **Text 4.5, boundaries 3, focus visible.** Status is a trio (fill, text, ring), never
    colour alone.
14. **One icon family, one stroke.** Hugeicons stroke-rounded at 12/14/16/20, stroke 2 on the
    24×24 grid; icons inherit ink.
15. **Write states, not screens.** Sentence case, verb-first actions; every error names what
    happened and the next step.

## Colour roles

Colour is Radix Slate + Indigo, 12 steps per scale. A role is a job, not a hue. Each role has
one value per theme; dark is authored, not inverted.

| Role | Utility | Light | Dark |
|---|---|---|---|
| Page / content panel | `bg-background` (= `bg-panel`) | `#fcfcfd` (Slate 1) | `#18191b` (Slate 2) |
| App chrome behind the panel, sidebar | `bg-window` | `#f9f9fb` (Slate 2) | `#111113` (Slate 1) |
| Section band | `bg-band` | `#f9f9fb` (Slate 2) | `#212225` (Slate 3) |
| Inputs-as-cards, composers, code blocks, cards | `bg-raised` (= `bg-card`) | `#f9f9fb` (Slate 2) | `#212225` (Slate 3) |
| Secondary control at rest | `bg-control` (= `bg-secondary`) | `#f0f0f3` (Slate 3) | `#212225` (Slate 3) |
| Hovered control | `bg-control-hover` (= `bg-accent`) | `#e8e8ec` (Slate 4) | `#272a2d` (Slate 4) |
| Every menu, popover, dialog, tooltip, toast, toolbar | `bg-floating` (= `bg-popover`) | `#fcfcfd` (Slate 1) | `#212225` (Slate 3) |
| Selected segment / option | `bg-select` | `#e8e8ec` (Slate 4) | `#272a2d` (Slate 4) |
| Recessed well inside a raised surface | `bg-sunken` | `#f9f9fb` (Slate 2) | `#111113` (Slate 1) |
| Row / card hover | `bg-row-hover` | Slate A3 | Slate A3 |
| Sidebar link hover / active | `bg-nav-hover` / `bg-nav-active` | Slate A3 / A4 | Slate A3 / A4 |
| Highlighted menu / command / select item | `bg-highlight` | Slate A4 | Slate A4 |
| Selected row / drop target | `bg-selected` | Indigo A4 | Indigo A4 |
| Emoji / icon picker well | `bg-emoji-panel` | `#fcfcfd` (Slate 1) | `#212225` (Slate 3) |
| Titles, body, metadata, quiet metadata | `text-fg-1` / `-fg-2` / `-fg-3` / `-fg-4` | Slate 12 / 11 / 11 / 11 | Slate 12 / 11 / 11 / 11 |
| Nav and decorative icon ink | `text-fg-nav` / `text-fg-icon` | Slate 11 | Slate 11 |
| Structural hairline, chip, field, table | `border-line-panel` / `-chip` / `-block` / `-table` | Slate 6 | Slate 6 |
| Floating-surface border | `border-line-floating` | Slate 7 | Slate 7 |
| Stronger in-content edge | `border-line-inline` | Slate 8 | Slate 8 |
| Solid action, checked, switch on, selected day | `bg-primary` + `text-primary-foreground` | Indigo 9 / white | Indigo 9 / white |
| Primary hover / press | `--primary-hover` / `--primary-pressed` | Indigo 10 / 11 | tuned Indigo 10 / 11 |
| Focus ring | `outline-ring` / `border-ring` | Indigo 9 | Indigo 9 |
| Link / inline text action | `text-link` | Indigo 11 | Indigo 11 |
| Success / warning / danger / info fill | `bg-success` / `-status-in-progress` / `-destructive` / `-label-dot` | Green 9 / Amber 9 / Red 9 / Indigo 9 | same steps |
| Chart series 1–8 | `--chart-1` … `--chart-8` | fixed order | authored |
| Content labels / project colours | `--c-neutral` … `--c-red` | fixed nine-colour set | authored (cyan/pink keep light) |
| Code syntax | `--syntax-*` | Radix steps, AA on raised | Radix steps, AA on raised |
| Modal scrim | `bg-overlay` | `rgb(0 0 0 / .2)` | `rgb(0 0 0 / .4)` |
| Switch / slider thumb | `--switch-thumb` / `--slider-thumb` | `#ffffff` | `#ffffff` |
| Media chrome | `--media-scrim-strong` / `-scrim` / `-scrim-soft` | black alpha | theme-invariant |
| Media ink | `--on-solid` (primary) / `-2` / `-3` / `-line` / `-fill` / `-fill-hover` | white ramp | theme-invariant, ≥ 4.5:1 on `--media-scrim` |

- **One accent.** `bg-primary text-primary-foreground` is Indigo 9 with white text in both
  themes. Nothing else is blue unless it is a link (`--link`), focus (`--ring`) or selection.
- **Role intent.** Every token has one job, one value per theme and a "never" (see the Colours
  page). If a colour has no nameable job, it becomes neutral. Destructive red is small-area
  only: a button, a chip, a 1px ring — never a panel or a long paragraph.
- **Hover changes one property on the ramp.** Filled controls change fill only; transparent
  outline/ghost controls change their tint and may lift ink one step. No lift, scale, shadow or
  weight on hover.
- **Selected never adds weight.** A selected label keeps its font weight and width; selection
  is a tint (`--selected`) or a one-step fill.
- **Disabled is 60% opacity**, not a new grey ink. The element keeps its place and hierarchy.
- **Dark is authored.** Do not compute a dark surface by flipping a light value; only the two
  primary hover/pressed shades are computed, clamped for white text.
- **Status is a trio** (fill / text / ring): success Green 9, warning Amber 9, danger Red 9,
  info Indigo 9. Text on a fill is `#111111` on green/amber/red and white on indigo. Status
  fills are steps 9; rings sit one step away.
- **Chart series** are the eight Radix tokens `--chart-1` … `--chart-8`, alternating hue family
  and lightness so neighbouring series survive greyscale.
- **Content labels** use the fixed nine `--c-*` colours for label dots, project avatars and
  callouts. They are data about the content: never an action, status, surface or body fill.
- **Syntax** uses the `--syntax-*` tokens (Radix steps, AA on the raised surface).
- **Text is a lightness ramp, not colour.** `fg-3` is the lowest readable ink and passes
  4.5:1 at its size; placeholders and field labels reuse it.
- **Media chrome is deliberately theme-invariant**: the video scrims and the `--on-solid` ink ramp
  (`--on-solid`, `-2`, `-3`, `-line`, `-fill`, `-fill-hover`) are the same in light and dark because
  controls sit on a dark image. Text roles hold ≥ 4.5:1 over `--media-scrim` (measured 10.0 / 7.1 /
  4.8:1 worst case — a white frame under the scrim); see "Media ink and media controls" below.
- Never write `dark:` overrides for colours a token already covers. Check both themes.

### Radix step map

| Step | Job | Our role |
|---|---|---|
| 1 | App background | `--panel` light · `--window` dark |
| 2 | Subtle background | `--window`, `--band`, `--raised` light · `--panel` dark |
| 3 | UI element background | `--control` light · `--floating`, `--raised`, `--band` dark |
| 4 | Hovered element | `--control-hover`, `--select` |
| 5 | Active / selected | `--nav-active`, `--highlight` (Slate A4); `--selected` (Indigo A4) |
| 6 | Subtle border / separator | `--line-panel`, `--line-chip`, `--line-block`, `--line-table` |
| 7 | Element border | `--line-floating` |
| 8 | Strong / hovered border | `--line-inline` |
| 9 | Solid fill | `--primary`, `--ring`, `--label-dot`, `--avatar`; status fills |
| 10 | Solid hover | `--primary-hover` |
| 11 | Low-contrast text | `--fg-2`, `--fg-3`, `--fg-4`, `--fg-nav`, `--fg-icon`; `--link` |
| 12 | High-contrast text | `--fg-1` |

Derivation: every value comes from a step, variants move one step, hover changes one property,
selection never adds weight, alpha for composable tints, solid for structure. Reach for
`--fg-2`, not `#60646c`.

### Field borders

Field, select and textarea rest borders use `border-line-block` = **Slate 6** (`#d9d9e0`
light, `#363a3f` dark), the same value as the outline button. This is a deliberate,
user-accepted trade-off: the rest border sits **below 3:1**, because the field should read as
the same object class as a secondary button. Focus is what makes it unmistakable and must
stay ≥ 3:1: on focus the border becomes `border-ring` (Indigo) plus the 1px focus line.
Never weaken the focus ring to compensate, and never darken the rest border.

## Radius

One base, `--radius: 10px`; every radius derives from it. Radius is chosen by object kind,
not by taste. **Actions follow their height; containers follow the scale; floating surfaces
grow with distance from the page.**

| Object | Token | Value |
|---|---|---|
| Checkbox, tiny in-content control, keycap | `rounded-check` / `rounded-xs` | 4 |
| Content block: code, table, chip, small media | `rounded-sm` | 6 |
| Row, input, select, card, tooltip, menu item | `rounded-md` | 8 |
| Grouped list, settings popover, slash menu | `rounded-lg` | 10 |
| Menu, popover, dialog, command palette, toast, content panel | `rounded-xl` | 14 |
| The one creation modal | `rounded-hero` | 18 |
| Empty-state container | `rounded-empty` | 12 |
| Chat bubble | `rounded-bubble` | 10 |

Actions follow height — there are **no pill buttons**:

| Height | Token | Radius |
|---|---|---|
| 20–24 | `rounded-action-24` | 6 |
| 28 | `rounded-action-28` | 8 |
| 32 | `rounded-action-32` | 10 |

Chips/badges use `rounded-chip` (6). Small roles take a clamped value from the same scale:
switch track 6, switch thumb 4, avatar 6, dot 2, scrollbar 2, slider thumb 4, keycap 4.

- **Nothing is fully round.** The radius is always less than half the element's smaller
  rendered side. The single exception is the radio button and its indicator
  (`rounded-radio: 9999px`), distinguished from a checkbox by its inner mark, not its shape.
- **Nested radius:** inner = outer − padding between them, clamped to ≥ 2px. Baked values:
  menu item `xl − 6 = 8`, row inside a bordered card `lg − 1 = 9`, media inside a chip
  `chip − 6 = 2`.
- A taller action gets a larger corner, never a pill. Never stretch a 28 control to fill a
  32 slot; use the 32 variant.

## Sizes & density

- **4px rhythm.** Heights: 24 chip · 26 toolbar · 28 default control (buttons, tabs, inputs,
  sidebar rows) · 30 select · 32 large control (settings, page pills) · 36 group header ·
  44 app header and list row · 48 large row.
- Two ladders run side by side (28 and 32) so a 32-high field and a 28-high button read as
  different objects. Never stretch a 28 control to fill a 32 slot; use the 32 variant.
- UI text **13px** (`text-sm`, the default), labels/buttons on 24–28 controls **12/500**
  (`text-xs font-medium`), metadata 11–12/450, tooltips 11–12. Weight 450 is the base
  (`font-ui`), 500 for labels/titles, 600 for headings. Type scale: 11/16, 12/16, 13/20,
  15/24. Tracking is neutral at 12 and below, `-0.1px` at 15, `-0.16px` on display.
  Mono is for code, tokens and tabular values — never prose or UI labels.
- Long-form prose (`.typeset`: posts, guides, the document editor): every heading level h1–h6
  is high contrast `fg-1` (slate 12); body copy is `fg-2` (slate 11); captions, quotes and list
  markers use the muted role.
- Control padding ≈ 0.35×height: 24h `px-2` · 28h `px-2.5` (icon+label `pl-2 pr-2.5`, gap 6)
  · 32h `px-3`. Menu padding 6, item padding 6 8, icon→label gap 6.
- Layout: panel inset 8, sidebar 244, reading measure 805. Dialog body 16 16 24; grid cells
  0 12; field label gap 4.
- Hairlines are `border-[0.5px]`. Solid, not alpha, for structure; alpha only for hover and
  selection tints that compose over unknown surfaces.

## States

| From | Hover | Pressed | Selected / current | Disabled |
|---|---|---|---|---|
| Ghost / nav row | `bg-row-hover`, text unchanged | same as hover | `bg-nav-active` | `opacity-60` |
| Menu row | `bg-highlight` | same | `bg-highlight`, label stays `fg-1` | `opacity-60` |
| Primary button | `--primary-hover` | `--primary-pressed` | — | `opacity-60` |
| Secondary button | `bg-control-hover` | one more step | — | `opacity-60` |
| Field | fill only, ring unchanged | — | focus ring | `opacity-60` |
| Checkbox / switch | border unchanged | — | `bg-primary`, white thumb | `opacity-60` |
| Tab | text → `fg-1` | — | fill + 1px rule | — |
| Row / card | tint, no movement | — | checkbox or accent ring, surface unchanged | — |

- **Hover:** instant in (`hover:duration-instant`), fades out in 150ms
  (`duration-hover-out` on the base). Hover changes fill, or tint plus at most one ink step on
  transparent controls. It never changes geometry, weight or shadow.
- **Focus is a line, not a glow:**
  `focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring
  focus-visible:outline-offset-1`. `outline-solid` is required in Tailwind v4 after
  `outline-none`. Fields use `border-ring` on focus; switches offset 0; cards offset 2;
  fields/cells/tabs inset. Keyboard focus is never removed.
- **Press:** `active:duration-instant`; primary uses `active:brightness-90`.
- **Validation is quiet:** invalid text turns danger; a required field gets a danger ring and
  one message. No global red banner for one field.
- **Selection tints or darkens; it never adds weight.** A selected label does not get bolder,
  so its width cannot jump.

## Menu / list grammar

All floating lists share one recipe:

- Surface: `bg-floating border-[0.5px] border-line-floating rounded-xl shadow-menu p-1.5`.
- Item: **h-8 (32px)**, `px-2`, `gap-2` (8px icon→label), `rounded-menu-item` (8), 13/450
  `text-fg-2`; icon 16 `text-fg-3`; highlighted `bg-highlight text-fg-1`.
- Shortcut keycaps right-aligned: `ml-auto text-2xs font-medium text-fg-3`; submenu chevron
  12px.
- Separator: `my-1.5 h-px bg-line-floating`. Group label: 12/500 `text-fg-3 px-2 h-7`.
- Command palette rows are 40–46px (`h-10` / `h-[46px]`) with `px-3`.
- Inline toolbars (selection toolbar, link card) use `border-line-inline` +
  `shadow-inline` + `rounded-md`.
- One highlight follows pointer **and** keyboard (Base UI `data-highlighted`); never a
  hover style and a keyboard style at the same time.

## Motion

| Interaction | Value | Token |
|---|---|---|
| Hover in | 0ms | `--dur-instant` |
| Hover out | 150ms | `--dur-hover-out` |
| Chips, tabs, small fades | 100ms | `--dur-quick` |
| Dialogs, panels | 250ms | `--dur-regular` |
| Larger transitions | 350ms | `--dur-slow` |
| Menu / popover / tooltip in | 90ms | `--dur-pop-in` |
| Menu / popover / tooltip out | 130ms | `--dur-pop-out` |
| Toast in | 400ms | `--dur-toast` |
| Dialog exit | 300ms | `--dur-dialog-out` |
| Dialog backdrop exit | 280ms | `--dur-dialog-backdrop-out` |

- Popover / menu / tooltip / select / hover-card enter `animate-pop-in` (opacity 0→1,
  scale .98→1, ~90ms, `ease-pop`) from the trigger origin; exit `animate-pop-out` (~130ms).
- Dialog / alert-dialog / sheet enter `animate-dialog-in`; exit uses `duration-dialog-out`
  with `ease-spring-dialog`, backdrop `duration-dialog-backdrop-out` with
  `ease-spring-backdrop`.
- Toast enters `animate-toast-in` (translateY 100%→0 + fade, 400ms).
- Accordion/collapsible height 100–180ms (`duration-quick`, `ease-out-expo`); chevrons
  rotate 100ms.
- Tooltip delay ≈440ms open, 0 close.
- Easings: `--ease-out-expo` (entrances), `--ease-press` (controls), `--ease-pop` (floating
  surfaces), plus the two dialog springs for exits.
- Controls answer fast and symmetrically; floating layers arrive fast and leave quickly.
- Every duration collapses to 0ms under `prefers-reduced-motion`; never animate on a path
  that ignores it.

## Elevation

Pages are flat; elevation starts at controls.

| Token | Use |
|---|---|
| `shadow-panel` | content panel inset over the window |
| `shadow-button` | primary and raised controls |
| `shadow-menu` | menus, popovers, tooltips, hover cards, toasts |
| `shadow-modal` | dialogs, command palette, creation modal |
| `shadow-inline` | inline toolbars |
| `shadow-card-ring` | board cards (ring, no border) |

A floating surface carries both its `border-line-floating` ring and its shadow. Do not stack
`shadow-modal` on a menu or add a second border to prove elevation. In light, floating is the
page colour and only the shadow separates it; in dark, floating steps up one surface value
(`panel` → `floating`/`raised`), so it separates without the shadow. The dark ladder is strict:
window → panel → floating/raised. Cards in flow use a border or `shadow-card-ring`, not a
menu shadow.

## Media ink and media controls

UI that floats over imagery, video or the 3D room always sits on a dark backdrop in both themes, so
it has its own theme-invariant ink ramp and surfaces instead of the light/dark pairs.

- **Media ink is a white ramp.** `--on-solid` is the primary ink; `--on-solid-2` (secondary) and
  `--on-solid-3` (tertiary/meta) step the ink; `--on-solid-line` is the hairline/border;
  `--on-solid-fill` and `-fill-hover` are the subtle control fills. Text roles hold ≥ 4.5:1 over
  `--media-scrim` (measured 10.0 / 7.1 / 4.8:1 worst case — a white frame under the scrim; higher on
  the scene). Lines and fills are non-text.
- **Media scrims are the dark surface.** `--media-scrim-strong` / `-scrim` / `-scrim-soft` are black
  alpha and theme-invariant: the video frame and the scene are the same dark gradient in light and
  dark.
- **`variant="media"`** (Button and IconButton) is the floating control: `bg-media-scrim` surface,
  `border-[0.5px] border-on-solid-line` hairline, media ink, `shadow-button` (controls never use
  `shadow-modal`), the normal sizes/radius/padding/motion, hover = one channel
  (`--on-solid-fill-hover`). The video player's `mediaChromeClass` is built on the same tokens.
- **`Kbd tone="media"`** renders a keycap on media from the ramp (`--on-solid-line` border,
  `--on-solid-fill` fill, `--on-solid` ink) — never hand-override Kbd's border/bg/text.
- **Hints are tooltips.** A static, non-anchored inline hint is the tooltip surface recipe rendered
  as a static element (`RoomHint` uses `TooltipContent`). There is no separate hint component; an
  overlay that needs a hint uses the tooltip, not a stretched `Badge`.
- **Joystick** shows a visible idle base + knob when not `floating`, captures only the pointers named
  in `pointerTypes` (default touch/pen; the demo adds mouse), and always encodes `data-state`
  `idle` / `dragging` / `disabled`.
- **Reticle fades.** `opacity` is part of the reticle's transition (system duration, instant under
  reduced motion).
- **Progress** has an `indeterminate` prop: a self-pacing half-width sweep at `--dur-indeterminate`
  (1400ms), a static full bar under reduced motion; height = Progress's.

## Icons

- **Hugeicons, one family, through the `Icon` wrapper** in `src/components/icons/icon.tsx`.
  Never import a raw icon set in a component; use the mapped `*Icon` component so size,
  stroke and `aria-hidden` stay consistent.
- Sizes: 12 dense metadata · 14 default inline/control · 16 toolbar, button, menu · 20 empty
  state / nav object. **Stroke 2** on the 24×24 grid (the wrapper default; 14px renders
  1.17 device px, 16px 1.33).
- Icons take ink tokens: `fg-1` when they carry the action, `fg-3` when decorative. An icon
  never introduces a colour the text beside it does not have.
- Icon-only controls need a real `aria-label`, a 28px hit area minimum, and the tooltip
  pattern.
- Do not mix icon families, sizes or colours in one row; the label sets the ink and the
  control height sets the size.

## Accessibility

- Every readable text token meets 4.5:1 against its own surface: `fg-1` 15+, `fg-2`/`fg-3`/
  `fg-4` 5+ on panel, links 4.5+, status text 4.5+ on its fill, syntax 4.5+ on raised.
  `fg-4` is still readable text, not a place for decorative-only copy.
- Non-text boundaries that identify a control (focus ring, switch track, slider thumb ring)
  meet 3:1. Field rest borders are the documented exception above; focus is ≥ 3:1 (4.5+ in
  light, 3.38 in dark against the panel).
- **Focus is a line, always visible**, never a glow and never removed. Offset 1 on buttons,
  inset on fields/cells/tabs, 0 on switches, 2 on cards.
- **Keyboard:** tab order follows reading order; every interactive element is reachable; no
  positive tabindex; a skip link on every site page; dialogs trap focus, Escape closes, focus
  returns to the trigger.
- State is never carried by colour alone: pair it with text, an icon or a shape. Status is a
  fill + text + ring trio.
- Hit areas are at least 28×28 for pointer targets; 24px controls get spacing or a larger
  invisible hit area.
- Reduced motion collapses durations; `prefers-contrast: more` may strengthen lines but must
  not change hue. Both themes are checked at 1440 / 768 / 390.

## Data visualisation

- Series colour comes only from `--chart-1` … `--chart-8`, in order. Never from status, link
  or primary tokens. Chart colour never leaks into UI chrome.
- Adjacent series alternate hue family **and** lightness, so the chart survives greyscale. Do
  not reorder the palette per chart; readers learn the mapping.
- Maximum eight series; group the rest as “Other” in `fg-3`, not a ninth hue.
- Emphasis is one accent series with the others neutral, not a brighter version of every
  colour.
- Axes, grid lines and borders use `--line-table` / `--line-panel`; axis labels `fg-3`,
  values `fg-2`. No gradients, 3D, glow or colour-only legend.
- A legend pairs swatch and label. Provide a table alternative or a label on every series;
  colour is never the only encoding.
- Status in a chart is still a trio (fill + text + ring); success is not “green series 5”.

## Content and writing

UI copy is part of the interface. It names the state and the next action.

- **Sentence case** for every label, title, button and menu item. No Title Case, no ALL CAPS
  except a 2xs section label.
- **Buttons are verb + object:** “Create issue”, “Save changes”, “Retry”. The primary action
  says what it does, not “OK” or “Submit”.
- **Labels are nouns:** “Workspace name”, “Due date”. A placeholder is an example, never a
  replacement for the label. A hint appears only when it prevents a mistake.
- **Empty states name what is empty and offer one action:** “No issues yet” / “Create issue”.
- **Errors state what happened, the consequence and the next step:** “Could not save issue.
  Check your connection and try again. Your draft is still here.”
- No “please”, “sorry”, “oops”, “successfully” or exclamation marks. No jargon the user has
  not seen in the UI.
- One term per concept; reuse the word from the object the user clicked. Do not alternate
  “project / workspace / space”.
- Destructive actions name the object: “Delete project”, and the confirmation uses the same
  noun.
- Dates are relative first, absolute on hover or in the detail (“4 minutes ago”, “Mon, Dec
  1”). Numbers are tabular in tables.
- Do not encode meaning in punctuation or symbols only; pair an icon with a word. Both themes
  use the same copy.

## Theming

One theme, authored twice. Everything lives in `src/styles/tokens.css`.

- **One source of truth.** Raw literals live in the `:root` light block, the `.dark` block and
  the `prefers-color-scheme` fallback; keep all three in sync. Everything derived (shadcn
  mapping, legacy aliases, selection) is declared once and resolves per theme.
- **Change the job, not the hex.** If a component needs “a slightly different grey”, one of
  them is using the wrong role. Add a named role before a literal.
- **Dark is authored.** Do not compute dark values by flipping lightness; only the primary
  hover/pressed shades are computed and clamped for white text.
- **Radius is one dial.** Change `--radius`; sm/md/lg/xl/hero, actions and nested radii are
  derived from it. Nothing becomes a pill except radio.
- **Utilities come from tokens.** Use `bg-control`, `text-fg-2`, `rounded-action-28`,
  `shadow-menu`; never a raw hex, px radius or ms duration in a component.
- **Keep shadcn names.** `--background`, `--card`, `--popover`, `--accent` map onto roles for
  compatibility; do not fork them.
- **No `dark:` overrides** for colours a token already covers. If a component needs a
  dark-only value, the role is missing.
- Changing a literal means regenerating the docs' read-only token table, then running `tsc`,
  `vitest` and the theme/page check.

## Before shipping: the 12-question audit

1. Can you name the job of every colour on the screen (act / state / data / depth)?
2. Desaturate the screen: does the reading order survive on value alone?
3. Is exactly one thing blue for “act”?
4. Diff a rest/hover pair: did exactly one property change?
5. Does selection keep the label's weight and width?
6. Plot height against radius: one rising function, actions included?
7. Is any element fully round that is not a radio?
8. Is the inner radius the outer radius minus the padding?
9. Does every floating layer separate from the page in dark *without* its shadow?
10. Do the dark surface values form a strict ladder, not a cloud of near-greys?
11. For each status, can you name fill, text and ring — is one missing?
12. Tab through: is every stop marked by a line, and does everything readable pass 4.5:1?

## Process rules for agents

- Read `src/styles/tokens.css` and this file before changing a component. Prefer an existing
  token over a new literal; if a new value is genuinely needed, add a named token first.
- Never run repo-wide git commands (no `git stash`, `git checkout .`, `git reset`,
  `git add -A`, `git commit`). Don't touch `src/office/**` or `../office/**`.
- Keep component APIs (exports, props, `data-slot`s, variant names) backward-compatible with
  shadcn so docs examples still work; change classes, not contracts.
- Keep behaviour when renaming. Rename identifiers, props, slots and CSS classes together and
  update every import in the same change.
- Check both themes and 390/768/1440 widths; no horizontal scroll, no console errors. Run
  `tsc` and `vitest` after structural changes.
- The docs site is `/design`: one page per foundation and component family, all token values
  read live. A new component family needs a demo, a nav entry and a coverage test update.
- The `/design` docs and this file must state the same rules. The docs coverage test enforces
  that every principle has rule + values + do/don't + test, and that every foundation page is
  registered.
- Keep third-party attribution headers and licence notes intact (Limeplay, Spell UI, uiarc,
  BoardUI, Pele, Lina and other external sources). Credits stay; product names from internal
  research do not.
