import * as React from 'react'
import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import {
  ArrowUpRightIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  XIcon,
} from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { TooltipProvider } from '#/components/ui/tooltip'
import { NAV_GROUPS } from './nav'
import { setThemeMode, useResolvedTheme } from './use-theme'

const REPO_URL = 'https://github.com/m-abdelwahab/ui.mahmoudw.com'

function useNarrow() {
  const [narrow, setNarrow] = React.useState(false)
  React.useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)')
    const update = () => setNarrow(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return narrow
}

function NavTree({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [query, setQuery] = React.useState('')
  const inputRef = React.useRef<HTMLInputElement>(null)
  const normalized = query.trim().toLowerCase()
  const groups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) =>
        !normalized ||
        item.label.toLowerCase().includes(normalized) ||
        group.label.toLowerCase().includes(normalized)
    ),
  })).filter((group) => group.items.length)
  const total = NAV_GROUPS.reduce((n, group) => n + group.items.length, 0)

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <label className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-fg-3" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setQuery('')
              event.currentTarget.blur()
            }
          }}
          placeholder="Search documentation…"
          aria-label="Search documentation"
          className="h-control w-full rounded-md border-[0.5px] border-line-block bg-panel pl-7 pr-9 text-xs text-fg-2 outline-none placeholder:text-fg-4 focus:border-ring"
        />
        <kbd className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 rounded-sm border-[0.5px] border-line-chip bg-panel px-1 py-0.5 font-mono text-2xs leading-none text-fg-4">
          ⌘K
        </kbd>
      </label>
      <nav className="min-h-0 flex-1 overflow-y-auto pr-1" aria-label="Documentation">
        {groups.map((group) => (
          <div key={group.id} className="mb-4">
            <h2 className="mb-1 px-2 text-2xs font-medium text-fg-3">{group.label}</h2>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = pathname === item.path
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-7 items-center gap-1.5 rounded-md px-2 text-xs transition-colors duration-hover-out ${
                      active
                        ? 'bg-nav-active font-medium text-fg-1'
                        : 'text-fg-nav hover:bg-nav-hover hover:text-fg-1 hover:duration-instant'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
        {groups.length === 0 ? (
          <p className="px-2 py-3 text-xs text-fg-3">No pages match “{query.trim()}”.</p>
        ) : null}
      </nav>
      <div className="text-2xs text-fg-4">{total} pages</div>
    </div>
  )
}

const TOP_LINKS: Array<{ label: string; href: string; match?: string }> = [
  { label: 'Overview', href: '/', match: '/' },
  { label: 'Components', href: '/#components' },
  { label: 'Foundations', href: '/foundations', match: '/foundations' },
  { label: 'Install', href: '/#install' },
]

export function DocsLayout() {
  const theme = useResolvedTheme()
  const narrow = useNarrow()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [navOpen, setNavOpen] = React.useState(false)

  React.useEffect(() => {
    setNavOpen(false)
  }, [pathname])

  return (
    <TooltipProvider>
      <div className="min-h-dvh bg-background text-fg-2">
        <header className="sticky top-0 z-40 border-b-[0.5px] border-line-panel bg-background/95 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-2 px-3">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setNavOpen(true)}
            >
              <MenuIcon />
            </Button>
            <Link to="/" className="flex shrink-0 items-center gap-2">
              <span className="grid size-6 place-items-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                M
              </span>
              <span className="text-sm font-semibold text-fg-1">UI components</span>
            </Link>

            <nav className="ml-4 hidden items-center gap-0.5 md:flex" aria-label="Top">
              {TOP_LINKS.map((link) => {
                const active = link.match === pathname
                const className = `rounded-md px-2.5 py-1.5 text-xs transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant ${
                  active ? 'font-medium text-fg-1' : 'text-fg-2'
                }`
                return link.href.startsWith('/#') ? (
                  <a key={link.label} href={link.href} className={className}>
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.label} to={link.href} className={className}>
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-fg-2 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant sm:inline-flex"
              >
                GitHub
                <ArrowUpRightIcon className="size-3.5" />
              </a>
              <div className="flex items-center rounded-toolbar border-[0.5px] border-line-chip bg-control p-0.5">
                <Button
                  size="xs"
                  variant={theme === 'light' ? 'secondary' : 'ghost'}
                  onClick={() => setThemeMode('light')}
                  aria-pressed={theme === 'light'}
                >
                  <SunIcon /> Light
                </Button>
                <Button
                  size="xs"
                  variant={theme === 'dark' ? 'secondary' : 'ghost'}
                  onClick={() => setThemeMode('dark')}
                  aria-pressed={theme === 'dark'}
                >
                  <MoonIcon /> Dark
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[1600px]">
          <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[244px] shrink-0 flex-col border-r-[0.5px] border-line-panel bg-window p-2 lg:flex">
            <NavTree />
          </aside>
          <main className="min-w-0 flex-1 px-3 py-4 lg:px-6">
            <Outlet />
          </main>
        </div>

        {navOpen && narrow ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close navigation"
              className="absolute inset-0 bg-overlay"
              onClick={() => setNavOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 flex w-[290px] max-w-[85vw] flex-col border-r-[0.5px] border-line-panel bg-window p-3 shadow-modal">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-fg-1">Menu</span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Close navigation"
                  onClick={() => setNavOpen(false)}
                >
                  <XIcon />
                </Button>
              </div>
              <NavTree onNavigate={() => setNavOpen(false)} />
            </aside>
          </div>
        ) : null}
      </div>
    </TooltipProvider>
  )
}
