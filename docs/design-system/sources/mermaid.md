# Pele — Mermaid renderer (source study)

Source: https://pele.run (API, theming, compatibility, security, examples) ·
https://github.com/obsidianmd/pele · npm `pele@1.13.0`.
Author: kepano (Obsidian). Licence: MIT (package `license: MIT`, repo LICENSE).
Used as a dependency, not vendored or adapted.

## What it does
Parses Mermaid source and renders a themeable SVG synchronously. Covers every diagram
type built into Mermaid 12.1 (flowchart, sequence, class, state, ER, gantt, pie,
journey, mindmap, timeline, quadrant, git graph, XY chart, kanban, sankey, timeline,
C4, architecture, block, radar, treemap, railroad, …). Layout and spacing are Pele's
own; Mermaid themes do not apply.

## API used
- `render(source, options)` → `{ svg, width, height, type, mermaidType, links }`.
  Synchronous and works in Node (canvas measurer in browsers, width table elsewhere).
- Options used: `fontSize` (13), `measurer` (our deterministic one), `idPrefix`
  (React `useId`), `maxWidth`, `now` (fixed reference date for Gantt determinism).
- Errors are `PeleError` with `message`, `code`, `type`, `line`, `column`, `snippet`.
- Theming through CSS variables: `--pele-bg`, `-fg`, `-muted`, `-line`, `-surface`,
  `-surface-alt`, `-border`, `-accent`, `-critical`, `-error`, `-font`, `-font-mono`,
  `-radius`, `-title-weight`, `-heading-weight`, `-bold-weight`, `-series-1…8`.
  Variables can be set on any ancestor; `--pele-fg-on-light/-dark` stay as defaults
  because they describe text on fixed fills inside the diagram source.

## Security (per https://pele.run/security)
Pele escapes diagram text into SVG text/shapes, ignores JavaScript `click` callbacks,
filters styles, and allows only http/https/mailto/tel links (http/https images) unless
configured. Apps must display errors as text, supply icons/math only from trusted
sources, and keep control of render options. We pass no icon or math resolver, never
enable HTML labels, insert the returned SVG string as documented, render errors with
React text, and keep `linkRel` at the default `noopener`. Source/output/edge limits
(50k chars, 4M SVG, 5k edges) are Pele's defaults.

## Anatomy in our system
`ui/mermaid.tsx`: raised `rounded-sm` frame with a 0.5px `line-block` border (same as
the code block), centred diagram with `min-h-24`, floating actions pill top-right on
hover/focus (view source / copy source / download SVG), source pane using the code
block's mono 12/450/20 and 50px line-number gutter, empty state, and an inline error
state (`role=alert`) with the parser message, position and source.

## States / interactions
- Valid diagram, empty source, syntax/semantic error.
- Source ↔ diagram toggle (`aria-pressed`, `View source` / `View diagram`).
- Copy flips to a check; SVG download uses a Blob and a `diagram.svg` filename.
- Hover/focus reveals the pill; Tab reaches every control; no custom shortcuts.
- Reduced motion: the only transition is the pill's opacity (token durations, zeroed
  by the motion tokens under `prefers-reduced-motion`).

## Editor integration
The Milkdown code block node view recognises `language === "mermaid"` and adds a
Code / Preview / Split segmented control to the Linear toolbar pill. The preview
follows typing on a 250ms debounce (input events on the editor root + fresh node
text) and renders errors inline. `/Diagram` in the slash menu inserts a starter
` ```mermaid ` block.

## MDX integration
`rehype-shiki` leaves a ```mermaid fence as `<pre data-language="mermaid">` (no
grammar). The MDX `pre` mapping detects it (`lib/mermaid/mdx.ts`), extracts the text
and renders `<Mermaid>` during SSR, so the diagram is in the first HTML paint.
