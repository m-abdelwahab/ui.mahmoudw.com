import * as React from "react"
import { cn } from "cn"

import { Sheet, SheetContent, SheetTitle } from "#/components/ui/sheet.tsx"

/* ==========================================================================
   AppShell — Application chrome (spec §4.1 / §4.5):

   - window (bg-window) with a 244px sidebar on the left
   - content panel inset 8px (top/right/bottom), rounded-xl, 0.5px
     border-line-panel, shadow-panel, bg-background — scrolls independently
   - < 900px: sidebar becomes a 330px off-canvas drawer (ui/sheet) opened by
     the hamburger that PageHeader renders via `useAppShell()`; the panel goes
     full-bleed (no inset / radius)

   The shell fills its parent (`h-full`); wrap it in a fixed-height container
   (e.g. h-dvh, or the demo's 1100×640 frame).
   ========================================================================== */

/** The shell switches the sidebar to a drawer below ~900px (spec §4.5). */
const DRAWER_BREAKPOINT = 900

function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [query])

  return matches === undefined ? false : matches
}

interface AppShellContextValue {
  /** True when the sidebar is an off-canvas drawer (viewport < 900px). */
  isDrawer: boolean
  /** Opens the drawer (used by the hamburger in the page header). */
  openSidebar: () => void
}

const AppShellContext = React.createContext<AppShellContextValue | null>(null)

/**
 * Shell context. Returns null outside an AppShell, so PageHeader can render
 * the hamburger only when it is actually needed.
 */
export function useAppShell(): AppShellContextValue | null {
  return React.useContext(AppShellContext)
}

function AppShell({
  sidebar,
  children,
  className,
  contentClassName,
  panelClassName,
  /** Forces the drawer layout (demos inside fixed-size frames). */
  forceDrawer = false,
}: {
  sidebar: React.ReactNode
  children: React.ReactNode
  className?: string
  contentClassName?: string
  panelClassName?: string
  forceDrawer?: boolean
}) {
  const isMobile = useMediaQuery(`(max-width: ${DRAWER_BREAKPOINT - 1}px)`)
  const drawer = isMobile || forceDrawer
  const [open, setOpen] = React.useState(false)

  const context = React.useMemo<AppShellContextValue>(
    () => ({ isDrawer: drawer, openSidebar: () => setOpen(true) }),
    [drawer]
  )

  return (
    <AppShellContext.Provider value={context}>
      <div
        data-drawer={drawer || undefined}
        data-slot="app-shell"
        className={cn("flex h-full min-h-0 w-full bg-window", className)}
      >
        {drawer ? (
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
              side="left"
              showCloseButton={false}
              className="gap-0 bg-window p-0 data-[side=left]:w-[330px] data-[side=left]:max-w-[85vw] data-[side=left]:sm:max-w-[85vw]"
            >
              <SheetTitle className="sr-only">Workspace navigation</SheetTitle>
              {sidebar}
            </SheetContent>
          </Sheet>
        ) : (
          <aside
            data-slot="app-shell-sidebar"
            className="flex h-full w-sidebar shrink-0 flex-col min-h-0"
          >
            {sidebar}
          </aside>
        )}
        <div
          data-slot="app-shell-content"
          className={cn(
            "min-h-0 min-w-0 flex-1",
            // Panel inset: 8px top/right/bottom (the sidebar owns the left).
            drawer ? "" : "pt-(--panel-inset) pr-(--panel-inset) pb-(--panel-inset)",
            contentClassName
          )}
        >
          <main
            data-slot="app-shell-panel"
            className={cn(
              "h-full min-h-0 overflow-y-auto bg-background",
              drawer
                ? ""
                : "rounded-xl border-[0.5px] border-line-panel shadow-panel",
              panelClassName
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </AppShellContext.Provider>
  )
}

export { AppShell }
