/**
 * The system's principles, in our own words.
 *
 * One entry per principle: the rule, the concrete values that implement it,
 * a plain-language do/don't pair (rendered with real components on
 * /design/principles) and a quick test anyone can run on a screen.
 *
 * `summary` is the one-line version mirrored in DESIGN_RULES.md.
 */
export interface Principle {
  id: string
  title: string
  rule: string
  values: string[]
  do: string
  dont: string
  test: string
  summary: string
}

export const PRINCIPLES: Principle[] = [
  {
    id: 'colour-is-an-event',
    title: 'Colour is an event',
    rule:
      'Colour marks an event on the screen: an action, a state, a data series or a layer. If a coloured thing has no job, it is decoration and must become neutral.',
    values: [
      'Action: --primary (Radix Indigo 9, #3e63dd) with --primary-foreground',
      'Keyboard: --ring (Indigo 9) · links: --link (Indigo 11)',
      'State: --selected (Indigo A4), danger Red 9, warning Amber 9, success Green 9',
      'Data: --chart-1…--chart-8, only inside a chart',
    ],
    do: 'One primary action; everything else neutral or secondary.',
    dont: 'Three blue buttons and a blue label competing for the same job.',
    test: 'Name the job of every colour on the screen (act / state / data / depth). Anything you cannot name becomes neutral.',
    summary: 'Colour marks act, state, data or depth — never decoration; one accent per screen.',
  },
  {
    id: 'one-channel',
    title: 'One channel per state change',
    rule:
      'A state change moves one thing on the ramp. Filled controls change their fill; transparent controls change their tint and may lift ink one step. Geometry, weight and shadow never move on hover or selection.',
    values: [
      'Control rest → hover: Slate 3 → Slate 4 (--control → --control-hover)',
      'Nav rest → hover → current: transparent → Slate A3 → Slate A4',
      'Selected row: --selected tint, label keeps its weight and width',
      'Never: font-weight, scale, translate or a new shadow on hover or selection',
    ],
    do: 'Hover darkens the fill; the selected label stays the same weight.',
    dont: 'Hover lifts the card, bolds the label and changes the text colour.',
    test: 'Diff a rest/hover pair: did exactly one property change? Compare a selected and unselected label: same width?',
    summary: 'State changes alter fill or ink — never geometry or weight.',
  },
  {
    id: 'ink-by-value',
    title: 'Rank ink by value, not hue',
    rule:
      'Hierarchy is a lightness ramp. Titles, body, metadata and disabled copy are four steps of the same neutral ink; body text is never coloured to create hierarchy.',
    values: [
      '--fg-1 Slate 12: #1c2024 light / #edeef0 dark — titles, body, active nav',
      '--fg-2 and --fg-3 Slate 11: #60646c / #b0b4ba — descriptions, labels, placeholders',
      '--fg-4 the quietest readable ink; disabled is 60% opacity, not a new grey',
      'Table text inherits the same ladder; links are the only coloured inline text',
    ],
    do: 'A dark title, a mid-grey description and a lighter meta line.',
    dont: 'A blue title, a green description and a red meta line.',
    test: 'Desaturate the screen: does the reading order survive on value alone?',
    summary: 'Hierarchy comes from the neutral ink ladder; body text is never coloured.',
  },
  {
    id: 'depth-from-alpha',
    title: 'Depth from alpha, structure in solid',
    rule:
      'Tints that compose over an unknown surface are alpha; lines that must cover what is underneath are solid. Hover and selection are alpha, hairlines and borders are solid.',
    values: [
      '--row-hover / --nav-hover: Slate A3 — #0000330f light, #ddeaf814 dark',
      '--nav-active / --highlight: Slate A4 — #00002d17 / #d3edf81d',
      '--selected: Indigo A4 — #0044ff1e / #3566ff57',
      'Hairlines: --line-* solid Slate 6–8, drawn 0.5px as an inset ring',
    ],
    do: 'One alpha hover token works on the panel, the raised card and the sidebar.',
    dont: 'A solid grey hover that disappears on one of those surfaces.',
    test: 'Move the tinted element across panel, raised and window: does it still read as a hover?',
    summary: 'Alpha for composable tints; solid for structure.',
  },
  {
    id: 'light-shadow-dark-value',
    title: 'Light lifts with shadow, dark lifts with value',
    rule:
      'In light, a floating layer keeps the page colour and proves itself with a shadow. In dark, it steps up one surface value so it separates without relying on shadow alone. Dark is authored, never an inversion.',
    values: [
      'Light --floating: #fcfcfd (Slate 1) + --elev-menu',
      'Dark --floating: #212225 (Slate 3), one step above --panel #18191b',
      'Dark ladder: window #111113 → panel #18191b → floating/raised #212225',
      'The window is the only surface that steps down, so the sidebar recedes',
    ],
    do: 'A menu that separates from the page in both themes with the shadow switched off.',
    dont: 'A dark menu painted the same value as the page and held up by shadow alone.',
    test: 'Turn the shadow off: does every floating layer still separate from the page in dark?',
    summary: 'Light separates with shadow, dark with a value step; dark is authored.',
  },
  {
    id: 'radius-follows-height',
    title: 'Radius follows height',
    rule:
      'Actions take their corner from their height, never from taste. Containers take the scale. One base radius (10px) derives every value.',
    values: [
      'Actions: 20–24px → 6 · 28px → 8 · 32px → 10 (--radius-action-24/28/32)',
      'Scale: sm 6 · md 8 · lg 10 · xl 14 · hero 18, derived from --radius: 10px',
      'Containers: chip 6, row/input 8, grouped list 10, menu/dialog 14',
      'There are no pill actions and no fixed corner chosen by eye',
    ],
    do: 'A 24, a 28 and a 32 control with three corners that rise with height.',
    dont: 'Three controls at different heights wearing the same corner, or a 32px pill.',
    test: 'Plot height against radius for every action: is it one rising function?',
    summary: 'Actions derive radius from height; containers follow the 10px scale; no pills.',
  },
  {
    id: 'nested-corners',
    title: 'Nested corners subtract the padding',
    rule:
      'An inner corner is the outer radius minus the padding between them, clamped to at least 2px. Concentric corners look parallel; equal corners look wrong.',
    values: [
      'Formula: inner = max(2px, outer − padding)',
      'Menu item: --radius-xl 14 − 6 = --radius-menu-item 8',
      'Row inside a bordered card: --radius-lg 10 − 1 = --radius-card-row 9',
      'Media inside a chip: --radius-chip 6 − 6 → --radius-chip-media 2',
    ],
    do: 'A 14px menu with 6px padding and an 8px item highlight.',
    dont: 'A 14px menu with a 14px item highlight crowding the outer corner.',
    test: 'Measure the inner and outer corners and the gap: does inner + padding equal outer?',
    summary: 'Inner radius = outer − padding, clamped to 2px.',
  },
  {
    id: 'nothing-fully-round',
    title: 'Nothing is fully round, except radio',
    rule:
      'Every shape takes a corner from the scale, and the radius stays below half the element’s smaller rendered side. The single exception is the radio button and its indicator, which are distinguished from a checkbox by the inner mark, not the shape.',
    values: [
      'Switch track 6 · thumb 4 · avatar 6 · dot 2 · keycap 4 · scrollbar 2 · slider thumb 4',
      '--radius-radio: 9999px for the radio circle and its dot only',
      'Checkbox 4 with a check icon; radio round with a filled inner dot',
      'No pills, circles, capsules or fully-round badges anywhere else',
    ],
    do: 'A square-ish avatar, a 6px switch track and one round radio.',
    dont: 'A round avatar, a pill switch and a round checkbox.',
    test: 'Is any element fully round that is not a radio? Is the radius below half its smaller side?',
    summary: 'No fully-round shapes except radio; every other radius is clamped from the scale.',
  },
  {
    id: 'floating-owns-shadow',
    title: 'Floating surfaces own the shadow',
    rule:
      'Pages are flat. Elevation starts at controls, and a floating surface carries both its border and its shadow. Shadows are not sprinkled on cards to make them look important, and they are never stacked to prove depth.',
    values: [
      '--shadow-panel content panel · --shadow-button controls',
      '--shadow-menu menus, popovers, tooltips, toasts · --shadow-modal dialogs, palette',
      'Floating surface = --floating + --line-floating + one shadow',
      'Card ring (--shadow-card-ring) for board cards; no second border',
    ],
    do: 'A menu with a 0.5px line, its own shadow and nothing else.',
    dont: 'A static card with a menu shadow, or a dialog with three shadows.',
    test: 'Does every shadow belong to a control or a floating layer? Is any surface wearing two?',
    summary: 'Flat pages; controls and floating surfaces own the five shadow layers.',
  },
  {
    id: 'hover-in-instant',
    title: 'Hover in instant, out slow',
    rule:
      'Controls answer immediately and settle gently: hover-in is instant, hover-out fades. Floating layers arrive fast and leave quickly. Every duration collapses under prefers-reduced-motion.',
    values: [
      'Hover in 0ms (--dur-instant) · hover out 150ms (--dur-hover-out)',
      'Chips/tabs 100ms · dialogs/panels 250ms · larger transitions 350ms',
      'Pop-in 90ms / pop-out 130ms · toast 400ms · dialog exit 300ms, backdrop 280ms',
      'Easings: --ease-out-expo, --ease-press, --ease-pop, the two dialog springs',
    ],
    do: 'A row that tints the moment the pointer enters and fades back over 150ms.',
    dont: 'A 300ms hover-in with a hover-out that snaps.',
    test: 'Hover in and out: does it appear instantly and leave smoothly? Then enable reduced motion: zero.',
    summary: 'Hover in 0ms, out 150ms; floating layers 90/130ms; reduced motion is 0ms.',
  },
  {
    id: 'two-density-ladders',
    title: 'Two density ladders, one 4px rhythm',
    rule:
      'Default controls are 28 high and large controls are 32; the two ladders run side by side so a field and a button read as different objects. Every height, gap and inset is a multiple of 4.',
    values: [
      '24 chip · 26 toolbar · 28 default control · 30 select · 32 large control',
      '36 group header · 44 app header and list row · 48 large row',
      'Padding ≈ 0.35 × height: 24 → px-2, 28 → px-2.5, 32 → px-3',
      '13/20 UI text · 12/16 metadata · 11/16 dense · 15/24 reading',
    ],
    do: 'A 28 button next to a 32 field, each with its own padding and radius.',
    dont: 'A 28 button stretched to 32, or a 24 chip padded like a 32 field.',
    test: 'Read the heights: do they come from 24/28/32, and is every step a multiple of 4?',
    summary: '24/28/32 controls on a 4px rhythm; never stretch one ladder into the other.',
  },
  {
    id: 'field-border-trade-off',
    title: 'Field borders match the outline button',
    rule:
      'Fields, selects and textareas use the outline button’s Slate 6 rest border. This is an accepted trade-off: the rest border sits below 3:1 so a field reads as the same object class as a secondary button. Focus is what makes it unmistakable.',
    values: [
      '--line-block = Slate 6: #d9d9e0 light / #363a3f dark',
      'Rest border contrast: below 3:1 by choice',
      'Focus: --ring Indigo 9 line, ≥ 4.5:1 against the panel',
      'Never compensate by weakening focus or darkening the field border',
    ],
    do: 'A field and an outline button sharing one rest border, with a clear focus line.',
    dont: 'A field with a darker border than every other control, or no focus line.',
    test: 'Put a field beside an outline button: same border? Then focus it: unmistakable?',
    summary: 'Fields use the outline button border (Slate 6); focus carries the contrast.',
  },
  {
    id: 'contrast-floors',
    title: 'Text 4.5, boundaries 3, focus visible',
    rule:
      'Every readable text token meets 4.5:1 against its own surface. Non-text boundaries that identify a control meet 3:1. Focus is always a visible line, never a glow, and status is never carried by colour alone.',
    values: [
      'Text: fg-1 15+, fg-2/3/4 5+, links 4.5+ on panel; status text 4.5+ on its fill',
      'Boundaries: ring, switch track, slider thumb ring ≥ 3:1',
      'Focus: 1px --ring, offset 1 on buttons, inset on fields/cells/tabs, 0 on switches, 2 on cards',
      'Status = fill + text + ring, or an icon plus a label',
    ],
    do: 'A focus line on every stop, a text label beside every status dot.',
    dont: 'A focus glow, a red-only error, or grey-on-grey metadata.',
    test: 'Tab through: is every stop marked by a line? Does everything readable pass 4.5:1?',
    summary: 'Text ≥ 4.5:1, control boundaries ≥ 3:1, focus always visible; status never colour-only.',
  },
  {
    id: 'one-icon-family',
    title: 'One icon family, one stroke',
    rule:
      'Hugeicons, stroke-rounded, through the Icon wrapper. Size follows the job; stroke stays 2 on the 24×24 grid. Icons take ink tokens and never introduce a colour the text beside them does not have.',
    values: [
      'Sizes: 12 dense metadata · 14 default inline/control · 16 toolbar/button/menu · 20 empty state/nav object',
      'Stroke 2 on the 24 grid (14px renders ≈1.17 device px, 16px ≈1.33)',
      'Ink: --fg-3 decorative, --fg-1 or the text colour when the icon carries the action',
      'Icon-only control: aria-label, 28px minimum hit area, tooltip pattern',
    ],
    do: 'A 14px Hugeicon in a 28px button, sharing the label’s ink.',
    dont: 'A 20px icon in a 24px chip, or a second icon family mixed in.',
    test: 'Are all icons one family and one stroke? Does every icon-only control have a name and a 28px target?',
    summary: 'Hugeicons stroke-rounded at 12/14/16/20 with stroke 2; icons inherit ink.',
  },
  {
    id: 'write-states',
    title: 'Write states, not screens',
    rule:
      'UI copy names the state and the next action: sentence case, verb first, no apology and no exclamation. Labels are nouns; buttons are verbs; errors say what happened and what to do next.',
    values: [
      'Buttons: “Create issue”, “Save changes”, “Retry” — verb + object, sentence case',
      'Empty: what is empty + one action (“No issues yet” / “Create issue”)',
      'Error: what happened + consequence + next step (“Could not save issue. Check your connection and try again.”)',
      'Fields: label above, placeholder as example only, never a replacement for the label',
    ],
    do: '“Could not save issue. Check your connection and try again.” with Retry.',
    dont: '“Oops! Something went wrong.” with OK.',
    test: 'Read every state aloud: does it name what happened and what happens next, in sentence case?',
    summary: 'Sentence case, verb-first actions; every error names the state and the next step.',
  },
]

export const PRINCIPLE_IDS = PRINCIPLES.map((principle) => principle.id)

/** The 12-question audit printed at the foot of the principles page. */
export const PRINCIPLE_AUDIT = [
  'Can you name the job of every colour on the screen (act / state / data / depth)?',
  'Desaturate the screen: does the reading order survive on value alone?',
  'Is exactly one thing blue for “act”?',
  'Diff a rest/hover pair: did exactly one property change?',
  'Does selection keep the label’s weight and width?',
  'Plot height against radius: one rising function, actions included?',
  'Is any element fully round that is not a radio?',
  'Is the inner radius the outer radius minus the padding?',
  'Does every floating layer separate from the page in dark without its shadow?',
  'Do the dark surface values form a strict ladder, not a cloud of near-greys?',
  'For each status, can you name fill, text and ring — is one missing?',
  'Tab through: is every stop marked by a line, and does everything readable pass 4.5:1?',
] as const
