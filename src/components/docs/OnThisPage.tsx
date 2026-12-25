import * as React from 'react'

export interface TocItem {
  id: string
  label: string
}

/**
 * Right-hand "On this page" rail (shadcn docs style): sticky list of section
 * anchors with a scroll spy marking the section currently in view.
 */
export function OnThisPage({ items }: { items: TocItem[] }) {
  const [active, setActive] = React.useState(items[0]?.id ?? '')

  React.useEffect(() => {
    const onScroll = () => {
      const offset = 120
      let current = items[0]?.id ?? ''
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= offset) current = item.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  if (!items.length) return null

  return (
    <aside className="sticky top-20 hidden w-44 shrink-0 self-start xl:block">
      <h4 className="mb-2 text-2xs font-medium text-fg-1">On this page</h4>
      <nav className="flex flex-col border-l-[0.5px] border-line-panel" aria-label="On this page">
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`-ml-px block border-l py-1 pl-2.5 text-xs leading-snug transition-colors duration-150 ${
                isActive
                  ? 'border-fg-1 font-medium text-fg-1'
                  : 'border-transparent text-fg-3 hover:text-fg-1'
              }`}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
