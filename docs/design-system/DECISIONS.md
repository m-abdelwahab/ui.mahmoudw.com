# Unified system: component decisions (from the user, 2026-11-29)

Base: **Linear's system** (`src/components/ui`, `src/components/linear`, `src/styles/tokens.css`).
Everything not listed is dropped. "Attio behaviour, Linear style" means: keep Attio's behaviour/API, rebuild the
visuals with Linear's tokens and component grammar (DESIGN_RULES.md).

| # | Family | Source | Notes |
|---|---|---|---|
| 1 | Accordion, collapsible | Linear | |
| 2 | Alert | Linear | add `success` (green) and `warning` (yellow) variants |
| 3 | App shell | Linear | |
| 4 | Avatar | Attio | the tile avatar (rounded square), in Linear style |
| 5 | Badge / tag / chip | Linear | |
| 6 | Board / kanban | Linear | |
| 7 | Breadcrumb / page header | Linear | |
| 8 | Bulk selection bar | Linear | |
| 9 | Button | Linear | add an icon-button variant in Linear's system (#27) |
| 10 | Button group / split button | Linear group; Attio split button in Linear style | |
| 11 | Calendar / date picker | Linear | |
| 12 | Card | Linear | |
| 13 | Carousel | Linear | |
| 14 | Chart | Linear | |
| 15 | Chat / AI messages | Linear | |
| 16 | Code block | Linear | |
| 17 | Combobox / picker | Linear | larger minimum width, similar to Attio's |
| 18 | Command palette | Linear | |
| 19 | Confirm / alert dialog | Linear | |
| 20 | Design-system specimens | Linear | folded into Foundations (Colours, Radius, Typography, Spacing, Elevation, Motion) |
| 21 | Dialog | Linear | |
| 22 | Empty state | Linear | |
| 23 | Field and label | Linear | |
| 24 | File picker / attachment | Linear | |
| 25 | Filter chip | Attio behaviour, Linear style | |
| 26 | Hover card | Linear | |
| 27 | Icon button | Linear | Button variant: `size="icon" \| "icon-sm" \| "icon-lg"` (28/24/32, square, 14px glyph, required `aria-label`); `ui/icon-button.tsx` stays as a thin alias |
| 28 | Inbox | Linear | |
| 29 | Keycap | Linear | |
| 30 | Layout utilities | Linear | scroll area replaced by Lina (https://lina.sameer.sh, Base UI variant) |
| 31 | List row | Linear | |
| 32 | Long-form prose | Linear | |
| 33 | Marker | Linear | |
| 34 | Menu | Linear | |
| 35 | Navigation menu | Linear | |
| 36 | One-time code input | Linear | |
| 37 | Pagination | Linear | |
| 38 | Popover | Linear | |
| 39 | Progress | Linear | |
| 40 | Questionnaire | Linear | |
| 41 | Radio | Linear | |
| 42 | Record / issue detail | Linear | |
| 43 | Reminders | Linear | |
| 44 | Select | Linear | no native variant |
| 45 | Separator | Linear | |
| 46 | Settings | Linear | |
| 47 | Sheet / drawer | Linear | |
| 48 | Slider | Linear | |
| 49 | Spinner | Linear | |
| 50 | Stepper | Attio behaviour, Linear style | |
| 51 | Switch | Linear | |
| 52 | Table | Linear | |
| 53 | Tabs | Linear | |
| 54 | Text input | Linear | |
| 55 | Text link | Attio, Linear style | |
| 56 | Textarea | Linear | |
| 57 | Toast | Linear | |
| 58 | Toggle / segmented control | Linear | |
| 59 | Tooltip | Linear | |
| 60 | View / display options | Linear | |
| 61 | Workflow builder | Attio behaviour, Linear style | |

## Added after review (2026-11-29): used inside chosen components
| # | Family | Source | Notes |
|---|---|---|---|
| 62 | Checkbox | Linear | used by table, list row, settings, bulk selection |
| 63 | Status / priority glyphs, identifier text | Linear | used by list row, board, issue detail |
| 64 | Skeleton | Linear | loading states of table and list |

## Dropped
Everything else: Attio's inline cell editor, search field, record chip, slash menu, notes editor, reports,
sequences, import wizard, onboarding, lists, shortcut ledger, create-record dialog, record overlay, form kit, and the
marketing patterns; Linear's native select.

## Next: theme
Linear's taste and values, tuned so it no longer reads as a Linear replica. Tuned live with DialKit at `/theme`.

## Added (user, 2026-11-29): external components adapted to the system
| # | Family | Source | Notes |
|---|---|---|---|
| 65 | Signature pad | spell.sh | draw, clear, undo, export; typed-name alternative |
| 66 | QR code | spell.sh | tokens for colours, optional centre tile |
| 67 | Tweet card | spell.sh | local sample data, no network |
| 68 | Image compare | uiarc.dev | before/after slider |
| 69 | Activity heatmap | uiarc.dev | accent-scale steps |
| 70 | Countdown | uiarc.dev | digit roll |
| 71 | Cookie consent | uiarc.dev | banner + preferences |
| 72 | Announcement | boardui.com | dismissible |
| 73 | Stepper animation | uiarc.dev number-field | animated value on our stepper (#50) |
| 74 | Context menu | Base UI | matches our menu grammar |
| 75 | Inline AI (editor bubble menu) | kobra.systems conversion | ask + replace with diff; sample AI only |
| 76 | Image generation | kobra.systems | editor /image command; sample output |
| 77 | Image gallery | kobra.systems | |
| 78 | Lightbox | kobra.systems | |
| 79 | Questionnaire enhancements | kobra.systems question-card | folded into Questionnaire (#40): progress, layouts, Other option, summary, shortcuts |
| 80 | Video player | limeplay.winoffrg.dev (MIT) | native <video>, our controls; Shaka (HLS/DASH) can be added later |
| 81 | Audio player | limeplay.winoffrg.dev (MIT) | same primitives |
| 82 | Mermaid diagrams | pele.run (MIT, zero deps) | renderer for MDX fences, editor code blocks (live preview), themed via --pele-* → our tokens |
| 83 | Document editor | Milkdown | code block toolbar, inline AI, image generation, Mermaid live preview, slash menu, bubble menu; all `components/editor/*` exports map to `/design/editor` |

## Added (user, 2026-11-30): scene controls
| # | Family | Source | Notes |
|---|---|---|---|
| 84 | Reticle | in-house | centre dot for first-person views: `idle`/`active`/`hidden` states, media tone with a contrast ring, 4px grid |
| 85 | Joystick | in-house | touch thumbstick: base + knob, pointer-captured drag, `onChange(x, y)`/`onEnd`, dead zone, spring-back |

## Added (user, 2026-11-30): media ink & system pieces
| # | Piece | Source | Notes |
|---|---|---|---|
| 86 | Media ink ramp | in-house | theme-invariant white ramp for UI over imagery/video/3D: `--on-solid` (primary), `--on-solid-2`/`-3` (secondary/tertiary), `--on-solid-line` (hairline), `--on-solid-fill`/`-fill-hover` (fills); text roles ≥ 4.5:1 over `--media-scrim`; Tailwind utilities via `@theme inline` |
| 87 | Button variant `media` | in-house | dark translucent floating control (also IconButton): `bg-media-scrim` surface, `--on-solid-line` hairline, media ink, `shadow-button` (never `shadow-modal`), one-channel hover fill; `mediaChromeClass` rebuilt on the same tokens |
| 88 | Kbd `tone="media"` | in-house | keycap on media surfaces built from the ramp, instead of hand-overriding border/bg/text |
| 89 | Hint = Tooltip | in-house | no separate hint component: a static, non-anchored inline hint is the tooltip surface recipe (`RoomHint` → `TooltipContent`); overlays that stretch `Badge` into hints use the tooltip |
| 90 | Joystick idle base + pointerTypes | in-house | visible idle base + knob when not `floating`; `pointerTypes` (default touch/pen, demo adds mouse); `data-state` `idle`/`dragging`/`disabled` |
| 91 | Reticle fade | in-house | `opacity` in the reticle transition so `hidden` fades (system duration, reduced motion instant) |
| 92 | Progress indeterminate | in-house | `indeterminate` prop: self-pacing sweep bar per system motion (`--dur-indeterminate`), height = Progress's |
