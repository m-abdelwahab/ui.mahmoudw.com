import * as React from 'react'

export type ThemeName = 'light' | 'dark'

function subscribeToTheme(callback: () => void) {
  const root = document.documentElement
  const observer = new MutationObserver(callback)
  observer.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] })
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', callback)
  return () => {
    observer.disconnect()
    media.removeEventListener('change', callback)
  }
}

function readTheme(): ThemeName {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/**
 * Resolved theme from the html element (light unless `.dark` is set).
 * Reads once on mount (after hydration) and then follows class/data-theme and
 * the OS preference, so SSR's light snapshot cannot stick on a dark page.
 */
export function useResolvedTheme(): ThemeName {
  const [theme, setTheme] = React.useState<ThemeName>('light')
  React.useEffect(() => {
    const update = () => setTheme(readTheme())
    update()
    return subscribeToTheme(update)
  }, [])
  return theme
}

export function setThemeMode(mode: ThemeName) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(mode)
  root.setAttribute('data-theme', mode)
  root.style.colorScheme = mode
  try {
    window.localStorage.setItem('theme', mode)
  } catch {
    // ignore
  }
}
