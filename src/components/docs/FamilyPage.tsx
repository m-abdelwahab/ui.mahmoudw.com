import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeftIcon, ArrowRightIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { CodeShowcase } from './CodeShowcase'
import { getDemo } from './demos'
import { ALL_PAGES } from './nav'
import { PAGE_BY_ID, type PageSection } from './pages'
import { REPO_COMPONENTS } from './component-inventory'
import { pageForComponent } from './component-pages'
import { useResolvedTheme } from './use-theme'
import { TokenChip } from './LiveToken'
import { installItemsForPage, REGISTRY_URL } from './install-info'
import { OnThisPage } from './OnThisPage'

const DESCRIPTIONS: Record<string, string> = {
  Actions: 'Actions, toggles and grouped controls.',
  Inputs: 'Entry controls, field composition and pickers.',
  Selection: 'Selection, filtering and bulk actions.',
  Overlays: 'Floating surfaces with their border, radius and shadow roles.',
  'Menus & command': 'Menus and searchable command surfaces.',
  Navigation: 'Wayfinding, tabs, lists and pagination.',
  Feedback: 'Status, loading and notification surfaces.',
  'Data display': 'Rows, cards, glyphs and data surfaces.',
  'Records & app': 'App chrome and record-level composition.',
  Layout: 'Layout primitives and content structure.',
  Content: 'Prose, code and design-system content.',
  Automation: 'Workflow and reminder composition.',
  Media: 'Video and audio player blocks with composable transport controls.',
  Scene: 'First-person and touch controls for the 3D scene.',
}

const STATES: Record<string, string[]> = {
  Actions: ['Default', 'Hover', 'Focus', 'Pressed', 'Disabled'],
  Inputs: ['Default', 'Hover', 'Focus', 'Invalid', 'Disabled'],
  Selection: ['Unchecked', 'Checked', 'Indeterminate', 'Disabled'],
  Overlays: ['Closed', 'Open', 'Focus'],
  'Menus & command': ['Closed', 'Open', 'Highlighted'],
  Navigation: ['Default', 'Hover', 'Active', 'Disabled'],
  Feedback: ['Default', 'Success', 'Warning', 'Error'],
  'Data display': ['Default', 'Hover', 'Selected', 'Disabled'],
  'Records & app': ['Default', 'Hover', 'Selected', 'Disabled'],
  Layout: ['Default'],
  Content: ['Default'],
  Automation: ['Default', 'Running', 'Complete'],
  Media: ['Idle', 'Playing', 'Buffering', 'Error'],
  Scene: ['Idle', 'Active', 'Dragging', 'Hidden'],
}

const TOKENS: Record<string, string[]> = {
  Actions: ['--radius-action-28', '--radius-chip', '--primary', '--control', '--line-chip', '--ring'],
  Inputs: ['--radius-md', '--line-block', '--raised', '--ring', '--fg-4', '--control'],
  Selection: ['--radius-action-24', '--selected', '--row-hover', '--primary', '--line-chip'],
  Overlays: ['--radius-xl', '--floating', '--line-floating', '--elev-menu', '--elev-modal'],
  'Menus & command': ['--radius-xl', '--radius-menu-item', '--floating', '--highlight', '--line-floating'],
  Navigation: ['--radius-action-28', '--nav-hover', '--nav-active', '--fg-nav', '--line-panel'],
  Feedback: ['--radius-md', '--success', '--destructive', '--status-in-progress', '--elev-menu'],
  'Data display': ['--radius-md', '--row-hover', '--line-table', '--fg-3', '--chart-1'],
  'Records & app': ['--radius-lg', '--window', '--panel', '--raised', '--control'],
  Layout: ['--radius-xl', '--panel', '--line-panel', '--panel-inset'],
  Content: ['--radius-sm', '--syntax-keyword', '--syntax-string', '--syntax-comment', '--syntax-number'],
  Automation: ['--radius-lg', '--control', '--line-chip', '--primary', '--status-done'],
  Media: ['--media-scrim', '--media-scrim-soft', '--on-solid', '--radius-slider-track', '--radius-slider-thumb', '--radius-action-32'],
  Scene: ['--on-solid', '--media-scrim-soft', '--primary', '--radius-2xl', '--dur-quick', '--ease-out-expo'],
}

function PageExports({ id }: { id: string }) {
  const byFile = new Map<string, string[]>()
  for (const entry of REPO_COMPONENTS) {
    if (pageForComponent(entry.file) !== `/${id}`) continue
    const names = byFile.get(entry.file) ?? []
    names.push(entry.name)
    byFile.set(entry.file, names)
  }
  if (!byFile.size) return null
  const total = [...byFile.values()].reduce((sum, names) => sum + names.length, 0)
  return (
    <details
      id="module-exports"
      className="scroll-mt-20 rounded-xl border-[0.5px] border-line-panel bg-panel p-3"
    >
      <summary className="cursor-pointer text-xs font-semibold text-fg-1">
        Module exports <span className="font-normal text-fg-3">({total})</span>
      </summary>
      <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[...byFile.entries()].map(([file, names]) => (
          <div key={file} className="min-w-0 rounded-md border-[0.5px] border-line-chip p-2">
            <code className="block truncate text-2xs text-fg-2">{file}</code>
            <div className="mt-1 flex flex-wrap gap-1">
              {names.map((name) => (
                <span
                  key={name}
                  className="rounded-chip border-[0.5px] border-line-chip px-1.5 py-0.5 text-2xs text-fg-3"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  )
}

function NotFound({ id }: { id: string }) {
  return (
    <div className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
      <h2 className="text-base font-semibold text-fg-1">Page not found</h2>
      <p className="mt-1 text-xs text-fg-3">
        “{id}” is not a docs page. Try one of these:
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {ALL_PAGES.map((page) => (
          <Link
            key={page.id}
            to={page.path}
            className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-2 hover:bg-control-hover hover:text-fg-1"
          >
            {page.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

function SectionDemo({ section }: { section: PageSection }) {
  if (section.id === 'code-block') return <CodeShowcase />
  const Demo = section.demo ? getDemo(section.demo) : undefined
  return Demo ? <Demo /> : <Button size="xs">No demo file for {section.title}</Button>
}

export function FamilyPage({ id }: { id: string }) {
  const page = PAGE_BY_ID[id]
  const navigate = useNavigate()
  const theme = useResolvedTheme()

  const index = ALL_PAGES.findIndex((item) => item.id === id)
  const prev = index > 0 ? ALL_PAGES[index - 1] : undefined
  const next = index >= 0 && index < ALL_PAGES.length - 1 ? ALL_PAGES[index + 1] : undefined

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target?.closest('input, textarea, select, button, a, [contenteditable="true"]') ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return
      }
      if (event.key === 'ArrowLeft' && prev) {
        event.preventDefault()
        void navigate({ to: prev.path })
      }
      if (event.key === 'ArrowRight' && next) {
        event.preventDefault()
        void navigate({ to: next.path })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, prev, next])

  if (!page) return <NotFound id={id} />

  const installItems = installItemsForPage(id)
  const states = STATES[page.category] ?? ['Default']
  const tokens = TOKENS[page.category] ?? ['--panel']
  const description = page.description ?? DESCRIPTIONS[page.category] ?? ''
  const multi = page.sections.length > 1
  const hasExports = REPO_COMPONENTS.some(
    (entry) => pageForComponent(entry.file) === `/${id}`
  )
  const toc = [
    ...(multi
      ? page.sections.map((section) => ({ id: section.id, label: section.title }))
      : []),
    ...(installItems.length
      ? [{ id: 'use-in-project', label: 'Use in your project' }]
      : []),
    { id: 'tokens', label: 'Tokens used' },
    ...(hasExports ? [{ id: 'module-exports', label: 'Module exports' }] : []),
  ]

  return (
    <div className="flex min-w-0 items-start gap-8">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
      <header className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-fg-1">{page.label}</h2>
          <Badge variant="outline">{theme}</Badge>
          {multi ? (
            <span className="text-2xs text-fg-4">{page.sections.length} sections</span>
          ) : null}
        </div>
        <p className="mt-1 max-w-2xl text-xs text-fg-3">{description}</p>
        {multi ? (
          <nav className="mt-2 flex flex-wrap gap-1.5" aria-label="On this page">
            {page.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-2 transition-colors hover:bg-control-hover hover:text-fg-1"
              >
                {section.title}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      {installItems.length > 0 ? (
        <section
          id="use-in-project"
          className="scroll-mt-20 rounded-xl border-[0.5px] border-line-panel bg-panel p-3"
        >
          <h3 className="text-xs font-semibold text-fg-1">Use in your project</h3>
          <p className="mt-1 max-w-3xl text-xs text-fg-3">
            Add the registry once to <code>components.json</code> —{' '}
            <code>&quot;@mahmoudw&quot;: &quot;{REGISTRY_URL}/&#123;name&#125;.json&quot;</code> —
            then pull{' '}
            {installItems.length === 1 ? 'this component' : 'these components'} and everything{' '}
            {installItems.length === 1 ? 'it depends' : 'they depend'} on. Dependencies and
            imports are rewritten by the shadcn CLI.
          </p>
          <pre className="mt-2 overflow-x-auto rounded-lg border-[0.5px] border-line-chip bg-sunken p-2.5">
            <code className="block whitespace-pre-wrap text-2xs text-fg-2">
              {`npx shadcn@latest add ${installItems.map((item) => `@mahmoudw/${item}`).join(' ')}`}
            </code>
          </pre>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {installItems.map((item) => (
              <a
                key={item}
                href={`${REGISTRY_URL}/${item}.json`}
                className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-2 transition-colors hover:bg-control-hover hover:text-fg-1"
              >
                {item}.json
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border-[0.5px] border-line-panel bg-panel p-2">
        <span className="mr-1 text-2xs font-medium text-fg-3">States</span>
        {states.map((item) => (
          <span
            key={item}
            title="Rendered in the demo below"
            className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-2"
          >
            {item}
          </span>
        ))}
        <span className="ml-auto text-2xs text-fg-4">
          forced states rendered in the demo
        </span>
      </div>

      {page.sections.map((section) =>
        multi ? (
          <section
            key={section.id}
            id={section.id}
            className="min-w-0 scroll-mt-16 rounded-xl border-[0.5px] border-line-panel bg-panel p-4"
          >
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-fg-1">{section.title}</h3>
              {section.note ? (
                <p className="mt-1 max-w-3xl text-xs text-fg-3">{section.note}</p>
              ) : null}
            </div>
            <SectionDemo section={section} />
          </section>
        ) : (
          <section
            key={section.id}
            id={section.id}
            className="min-w-0 scroll-mt-16 rounded-xl border-[0.5px] border-line-panel bg-panel p-4"
          >
            {section.note ? (
              <p className="mb-3 max-w-3xl text-xs text-fg-3">{section.note}</p>
            ) : null}
            <SectionDemo section={section} />
          </section>
        )
      )}

      <section
        id="tokens"
        className="scroll-mt-20 rounded-xl border-[0.5px] border-line-panel bg-panel p-3"
      >
        <h3 className="mb-2 text-xs font-semibold text-fg-1">Tokens used</h3>
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map((token) => <TokenChip key={token} token={token} />)}
        </div>
      </section>

      <PageExports id={id} />

      <nav className="flex items-center justify-between gap-2 border-t-[0.5px] border-line-panel pt-3 text-xs">
        {prev ? (
          <Link to={prev.path} className="inline-flex items-center gap-1 text-fg-3 hover:text-fg-1">
            <ArrowLeftIcon className="size-3.5" /> {prev.label}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={next.path} className="inline-flex items-center gap-1 text-fg-3 hover:text-fg-1">
            {next.label} <ArrowRightIcon className="size-3.5" />
          </Link>
        ) : <span />}
      </nav>
      </div>
      <OnThisPage items={toc} />
    </div>
  )
}
