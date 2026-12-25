import * as React from 'react'

import { useResolvedTheme } from './use-theme'

export function useLiveToken(token: string) {
  const theme = useResolvedTheme()
  const [value, setValue] = React.useState('')

  React.useEffect(() => {
    let frame = 0
    const read = () => {
      setValue(getComputedStyle(document.documentElement).getPropertyValue(token).trim())
    }
    frame = requestAnimationFrame(read)
    return () => cancelAnimationFrame(frame)
  }, [token, theme])

  return value || '—'
}

export function TokenChip({ token }: { token: string }) {
  const value = useLiveToken(token)
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-md border-[0.5px] border-line-chip bg-panel px-2 py-1.5">
      <code className="truncate text-2xs text-fg-2">{token}</code>
      <span className="truncate text-2xs tabular-nums text-fg-3">{value}</span>
    </div>
  )
}
