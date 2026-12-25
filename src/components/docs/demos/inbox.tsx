import { AppShell } from '#/components/app/app-shell'
import { Inbox } from '#/components/app/inbox'
import { NavSidebar } from '#/components/app/nav-sidebar'

export default function InboxDemo() {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[500px] overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-window shadow-panel">
        <AppShell sidebar={<NavSidebar activeId="inbox" />}>
          {/* A lone row (n1), a run of 3 (n3–n5), then another lone row (n7):
              two separate runs beside a longer block. */}
          <Inbox defaultSelectedIds={['n1', 'n3', 'n4', 'n5', 'n7']} />
        </AppShell>
      </div>
      <p className="text-xs text-fg-3">
        A 400-wide notification list beside its detail pane. Click to select,
        ⌘/Ctrl-click to add, Shift-click for a range, or J/K then Enter; the
        header switches the unread filter.
      </p>
    </div>
  )
}
