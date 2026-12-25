import * as React from 'react'
import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import {
  ChevronRightIcon,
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

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <label className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-fg-3" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a component…"
          aria-label="Find a component"
          className="h-control w-full rounded-md border-[0.5px] border-line-block bg-panel pl-7 pr-2 text-xs text-fg-2 outline-none placeholder:text-fg-4 focus:border-ring"
        />
      </label>
      <nav className="min-h-0 flex-1 overflow-y-auto pr-1" aria-label="Design pages">
        {groups.map((group) => (
          <details key={group.id} open className="group/nav mb-1">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-1.5 py-1 text-2xs font-medium text-fg-3 hover:text-fg-1">
              <ChevronRightIcon className="size-3 transition-transform group-open/nav:rotate-90" />
              {group.label}
            </summary>
            <div className="flex flex-col gap-0.5 pb-1">
              {group.items.map((item) => {
                const active = pathname === item.path
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    activeOptions={{ exact: true }}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-7 items-center gap-1.5 rounded-md px-2 text-xs transition-colors ${
                      active
                        ? 'bg-nav-active text-fg-1'
                        : 'text-fg-nav hover:bg-nav-hover hover:text-fg-1'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </details>
        ))}
      </nav>
      <div className="text-2xs text-fg-4">
        {NAV_GROUPS.reduce((n, g) => n + g.items.length, 0)} pages
      </div>
    </div>
  )
}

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
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 px-3 py-2">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setNavOpen(true)}
            >
              <MenuIcon />
            </Button>
            <div className="flex min-w-0 items-center gap-2">
              <span className="grid size-6 place-items-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                M
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-semibold text-fg-1">UI components</h1>
                <p className="truncate text-2xs text-fg-3">
                  Reusable components, tokens and foundations — documented live.
                </p>
              </div>
            </div>

            <div className="ml-auto flex flex-wrap items-center gap-1.5">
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
              <span className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-3">
                Slate + Indigo · base 10px
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[1600px]">
          <aside className="sticky top-[56px] hidden h-[calc(100dvh-56px)] w-[244px] shrink-0 flex-col border-r-[0.5px] border-line-panel bg-window p-2 lg:flex">
            <NavTree />
          </aside>
          <main className="min-w-0 flex-1 px-3 py-4">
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
                <span className="text-sm font-semibold text-fg-1">Pages</span>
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
