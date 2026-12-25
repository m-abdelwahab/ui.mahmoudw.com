import { Link } from '@tanstack/react-router'

import { Badge } from '#/components/ui/badge'
import { NAV_GROUPS } from './nav'
import { PRINCIPLES } from './principles'
import { TOKEN_AUDIT, type TokenAudit } from './token-data'
import { useResolvedTheme } from './use-theme'
import { TokenChip } from './LiveToken'

const CORE_TOKENS = [
  '--window',
  '--panel',
  '--raised',
  '--control',
  '--floating',
  '--line-chip',
  '--line-block',
  '--fg-1',
  '--fg-2',
  '--fg-3',
  '--primary',
  '--primary-foreground',
  '--ring',
  '--link',
  '--selected',
]

const FOUNDATIONS = [
  ['principles', 'Principles', 'The rules, values, do/don’t pairs and quick tests.'],
  ['colours', 'Colour roles', 'Surfaces, ink, lines, accent, status and syntax.'],
  ['radius', 'Radius', 'One base, actions follow height, nested corners derive.'],
  ['typography', 'Typography', '13px UI, 15px reading, one weight ladder.'],
  ['spacing', 'Spacing', 'A 4px rhythm and the two control-height ladders.'],
  ['elevation', 'Elevation', 'Pages are flat; floating surfaces carry the shadow.'],
  ['motion', 'Motion', 'Fast in, quick out, reduced-motion safe.'],
  ['icons', 'Icons', 'Hugeicons, one family, stroke 2.'],
  ['accessibility', 'Accessibility', 'Contrast floors, focus, keyboard and hit areas.'],
  ['data-visualisation', 'Data visualisation', 'Eight ordered series, greyscale-safe, never chrome.'],
  ['content-and-writing', 'Content and writing', 'Sentence case, verb-first actions, states not screens.'],
  ['theming', 'Theming', 'One source of truth, both themes authored, change roles.'],
] as const

function ContrastCard() {
  const themes: Array<['light' | 'dark', TokenAudit]> = [
    ['light', TOKEN_AUDIT.light],
    ['dark', TOKEN_AUDIT.dark],
  ]
  const readable = (item: TokenAudit) =>
    [
      item.text.fg1,
      item.text.fg2,
      item.text.fg3,
      item.text.fg4,
      item.text.link,
      item.onPrimary,
      item.syntaxMin,
    ].every((value) => value >= 4.5)
  const allAa = themes.every(([, item]) => readable(item))
  return (
    <div className="rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-fg-1">Contrast audit</h2>
          <p className="text-xs text-fg-3">
            text 4.5 · focus and thumbs 3 · field borders by choice
          </p>
        </div>
        <Badge variant={allAa ? 'secondary' : 'destructive'}>
          {allAa ? 'AA text · fields by choice' : 'Below AA'}
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {themes.map(([theme, item]) => (
          <div key={theme} className="rounded-md border-[0.5px] border-line-chip p-2">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-2xs font-medium text-fg-3 capitalize">{theme}</span>
              <span className="text-2xs text-fg-3">
                {readable(item) ? 'text pass' : 'see values'}
              </span>
            </div>
            {(
              [
                ['fg-1', item.text.fg1],
                ['fg-2', item.text.fg2],
                ['fg-3', item.text.fg3],
                ['fg-4', item.text.fg4],
                ['link', item.text.link],
                ['on primary', item.onPrimary],
                ['syntax min', item.syntaxMin],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between text-xs">
                <span className="text-fg-3">{label}</span>
                <span className={value >= 4.5 ? 'tabular-nums text-fg-2' : 'tabular-nums text-destructive'}>
                  {value.toFixed(2)}
                </span>
              </div>
            ))}
            <div className="mt-1 border-t-[0.5px] border-line-chip pt-1">
              {(
                [
                  ['ring', item.boundaries.ring],
                  ['field border', item.boundaries.field],
                  ['switch off', item.boundaries.switchOff],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between text-xs">
                  <span className="text-fg-3">{label}</span>
                  <span className={value >= 3 || label === 'field border' ? 'tabular-nums text-fg-2' : 'tabular-nums text-destructive'}>
                    {value.toFixed(2)}
                    {label === 'field border' ? ' · choice' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-2xs text-fg-3">
        Field borders sit below 3:1 by choice (Slate 6, matching the outline
        button). Focus rings, thumbs and all text stay enforced.
      </p>
    </div>
  )
}

export function OverviewPage() {
  const theme = useResolvedTheme()
  const groups = NAV_GROUPS.filter(
    (group) => group.id !== 'overview' && group.id !== 'foundations' && group.id !== 'repo'
  )

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <header className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-display text-fg-1">
              Reusable UI components
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-fg-3">
              The component library behind mahmoudw.com. One token layer, one
              component grammar, {NAV_GROUPS.reduce((n, g) => n + g.items.length, 0)}{' '}
              documented pages. Every value on this site is read live from{' '}
              <code className="text-fg-2">tokens.css</code>, and every component
              can be pulled into another project with the shadcn CLI.
            </p>
          </div>
          <Badge variant="outline">{theme}</Badge>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-fg-3">
          <span className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5">
            Radix Slate + Indigo
          </span>
          <span className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5">
            Base radius 10
          </span>
          <span className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5">
            Hugeicons · stroke 2
          </span>
        </div>
      </header>

      <section className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold text-fg-1">Use in your project</h2>
          <span className="text-2xs text-fg-3">
            source: github.com/m-abdelwahab/ui.mahmoudw.com
          </span>
        </div>
        <p className="mt-1 max-w-3xl text-sm text-fg-3">
          Point <code>components.json</code> at the registry once, then add one
          component, a family, or the whole library. The shadcn CLI installs the
          npm dependencies, pulls the files each component imports and rewrites
          aliases to match the target project.
        </p>
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="mb-1.5 text-2xs font-medium uppercase tracking-wide text-fg-3">
              1 · components.json
            </p>
            <pre className="overflow-x-auto rounded-lg border-[0.5px] border-line-chip bg-sunken p-2.5">
              <code className="block whitespace-pre text-2xs text-fg-2">{`"registries": {
  "@mahmoudw": "https://ui.mahmoudw.com/r/{name}.json"
}`}</code>
            </pre>
          </div>
          <div className="min-w-0">
            <p className="mb-1.5 text-2xs font-medium uppercase tracking-wide text-fg-3">
              2 · add
            </p>
            <pre className="overflow-x-auto rounded-lg border-[0.5px] border-line-chip bg-sunken p-2.5">
              <code className="block whitespace-pre text-2xs text-fg-2">{`npx shadcn@latest add @mahmoudw/all
npx shadcn@latest add @mahmoudw/button
npx shadcn@latest add https://ui.mahmoudw.com/r/dialog.json`}</code>
            </pre>
          </div>
        </div>
        <p className="mt-2 text-2xs text-fg-3">
          <code>@mahmoudw/all</code> installs every component, the icons,
          helpers and <code>tokens.css</code>. Files land under{' '}
          <code>src/components/ui</code>, <code>src/components/app</code>,{' '}
          <code>src/lib</code> and <code>src/styles</code>. Each component page
          below shows its own one-line command.
        </p>
      </section>

      <section className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold text-fg-1">Principles</h2>
          <Link
            to="/$page"
            params={{ page: 'principles' }}
            className="inline-flex items-center gap-1 rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-2 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant"
          >
            Read the 15 principles <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="mt-1 max-w-3xl text-sm text-fg-3">
          The rules behind the tokens, each with its concrete values, a
          do/don&rsquo;t pair built from our components and a quick test.
        </p>
        <ol className="mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">
          {PRINCIPLES.map((principle, index) => (
            <li key={principle.id} className="flex gap-2 text-xs leading-snug text-fg-2">
              <span className="shrink-0 tabular-nums text-fg-3">{String(index + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="font-medium text-fg-1">{principle.title}.</span>{' '}
                {principle.summary}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDATIONS.map(([id, label, description]) => (
            <Link
              key={id}
              to="/$page"
              params={{ page: id }}
              className="rounded-lg border-[0.5px] border-line-chip bg-raised p-2.5 transition-colors duration-hover-out hover:bg-control-hover hover:duration-instant"
            >
              <span className="block text-xs font-medium text-fg-1">{label}</span>
              <span className="mt-0.5 block text-2xs leading-snug text-fg-3">
                {description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-3 lg:grid-cols-2">
        <ContrastCard />
        <section className="rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-fg-1">Core roles</h2>
            <Badge variant="outline">{theme}</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {CORE_TOKENS.map((token) => (
              <TokenChip key={token} token={token} />
            ))}
          </div>
        </section>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-fg-1">Components</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border-[0.5px] border-line-panel bg-panel p-3"
            >
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-semibold text-fg-1">{group.label}</h3>
                <span className="text-2xs tabular-nums text-fg-3">
                  {group.items.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {group.items.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="rounded-chip border-[0.5px] border-line-chip px-1.5 py-0.5 text-2xs text-fg-2 transition-colors hover:bg-control-hover hover:text-fg-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
