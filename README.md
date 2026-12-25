# ui.mahmoudw.com

The reusable UI component library extracted from [mahmoudw.com](https://mahmoudw.com), documented at
**https://ui.mahmoudw.com** and published as a [shadcn registry](https://ui.shadcn.com/docs/registry)
so any other project can pull components from it.

- **Reference site**: every component family, foundation and token, rendered live in both themes.
- **Registry**: `https://ui.mahmoudw.com/r/<name>.json` — add one component, a family or the whole library.
- **Stack**: TanStack Start + Vite, React 19, Tailwind v4. Same tokens and component grammar as the site it came from.

## Use it in another project

Add the registry once to the project's `components.json`:

```json
{
  "registries": {
    "@mahmoudw": "https://ui.mahmoudw.com/r/{name}.json"
  }
}
```

Then pull anything:

```bash
# one component (its local imports and npm dependencies come with it)
npx shadcn@latest add @mahmoudw/button

# a whole family, e.g. the media player
npx shadcn@latest add @mahmoudw/media-player

# everything: all ui + app components, icons, helpers and the token layer
npx shadcn@latest add @mahmoudw/all

# or address an item directly, without registering the namespace
npx shadcn@latest add https://ui.mahmoudw.com/r/dialog.json
```

The shadcn CLI installs npm dependencies, follows every component's local imports
(`registryDependencies`) and rewrites `#/…` imports to the aliases configured in the target project.

### Project conventions the registry targets

The built JSON writes files with targets under `src/`, and imports use the `#/…` alias of this repo.
That works with no changes in projects that follow the same layout:

```jsonc
// components.json
{
  "tailwind": { "css": "src/styles.css" },
  "aliases": {
    "components": "#/components",   // or "@/components"
    "ui": "#/components/ui",
    "lib": "#/lib",
    "hooks": "#/hooks",
    "utils": "#/lib/utils"
  }
}
```

```jsonc
// tsconfig.json
"paths": { "#/*": ["./src/*"], "@/*": ["./src/*"] }
```

Components are styled by `src/styles/tokens.css` (Radix Slate + Indigo roles, radius, type, spacing,
elevation, motion; light and dark). `@mahmoudw/all` — or `@mahmoudw/tokens` on its own — copies it to
`src/styles/tokens.css`. Import it from the Tailwind v4 entry stylesheet after `tailwindcss`:

```css
@import "tailwindcss";
@import "./styles/tokens.css";
```

and map the semantic colours in an `@theme inline` block (see `src/styles.css` in this repo).

## Registry items

- One item per file in `src/components/ui` (the `media-player` folder ships as one item).
- One item per file in `src/components/app` (the composition layer built on the primitives).
- Shared helpers: `icon`, `utils`, `selection`, `mermaid-render`, `use-touch-primary`.
- `tokens` — the token stylesheet; `all` — the complete library in one install.

`scripts/build-registry.mjs` scans imports to derive each item's npm dependencies and sibling
`registryDependencies`, writes `registry.json`, then runs `shadcn build` to emit `public/r/*.json`.
`prebuild` runs it automatically, and `src/generated/registry-index.json` feeds the install commands
shown on the docs pages.

## Local development

```bash
npm install
npm run dev        # http://localhost:5000
npm run build      # regenerates the registry index + public/r, builds client and SSR
npm start          # serves dist/client + the SSR app on PORT (default 3000); used in production
```

Deployed on Railway at `ui.mahmoudw.com` from this repository.

## Layout

| Path | What it is |
|---|---|
| `src/components/ui/` | UI primitives (96 files, including the media player family) |
| `src/components/app/` | App compositions: shell, board, inbox, record page, settings, workflow |
| `src/components/icons/icon.tsx` | Hugeicons stroke-rounded icon set on one grid |
| `src/components/docs/` | The documentation site: layout, nav, foundations, family pages and one live demo per page (`docs/demos/`) |
| `src/demo/` | Deterministic sample data the docs demos render |
| `src/styles/tokens.css` | The token layer; `src/styles.css` maps it into Tailwind |
| `src/routes/` | TanStack Start routes: `/` overview, `/foundations` (single foundations page with TOC), `/<page>` consolidated component pages |
| `scripts/build-registry.mjs` | Built registry generator (`registry.json` → `public/r`) |
| `scripts/generate-inventory.mjs` | Regenerates the export inventory the docs coverage uses |
| `docs/` | `DESIGN_RULES.md` — the long-form rules — and provenance notes for adapted components (`docs/design-system/`) |
| `public/r/` | Built registry items served at `/r/<name>.json` |

## Adding a component

1. Add the file under `src/components/ui/`.
2. Add a demo in `src/components/docs/demos/<page>.tsx` and map its file in
   `src/components/docs/component-pages.ts` so it appears on the right page.
3. `npm run inventory` regenerates the export inventory; `npm run registry` rebuilds the registry.
