import * as React from 'react'

import { Button } from '#/components/ui/button'
import {
  CookieConsent,
  readCookieConsent,
  type CookieConsentAction,
  type CookieConsentHandle,
} from '#/components/ui/cookie-consent'

const STORAGE_KEY = 'demo:cookie-consent:theme'

export default function CookieConsentDemo() {
  const consent = React.useRef<CookieConsentHandle>(null)
  const [position, setPosition] = React.useState<
    'bottom' | 'bottom-left' | 'bottom-right'
  >('bottom')
  const [last, setLast] = React.useState<{
    action: CookieConsentAction
    summary: string
  } | null>(null)
  const [policyOpened, setPolicyOpened] = React.useState(false)

  function describe() {
    const stored = readCookieConsent(STORAGE_KEY)
    if (!stored) return 'No saved choice'
    const allowed = Object.entries(stored.value)
      .filter(([, value]) => value)
      .map(([id]) => id)
    return `Saved ${allowed.length} allowed: ${allowed.join(', ')}`
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button size="xs" variant="secondary" onClick={() => consent.current?.openPreferences()}>
          Cookie settings
        </Button>
        <Button size="xs" variant="outline" onClick={() => consent.current?.reset()}>
          Reset demo choice
        </Button>
        <div className="ml-auto flex items-center gap-1">
          {(['bottom', 'bottom-left', 'bottom-right'] as const).map((edge) => (
            <Button
              key={edge}
              size="xs"
              variant={position === edge ? 'secondary' : 'ghost'}
              aria-pressed={position === edge}
              onClick={() => setPosition(edge)}
            >
              {edge === 'bottom' ? 'Centre' : edge === 'bottom-left' ? 'Left' : 'Right'}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-lg border-[0.5px] border-line-panel bg-panel">
        <div aria-hidden="true" className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-fg-1">Workspace settings</p>
              <p className="mt-0.5 text-2xs text-fg-3">
                Mahmoud Learns · northbeam.mahmoudlearns.example
              </p>
            </div>
            <span className="rounded-chip border-[0.5px] border-line-chip px-2 py-0.5 text-2xs text-fg-3">
              Example page
            </span>
          </div>
          <div className="mt-4 flex flex-col divide-y-[0.5px] divide-line-panel">
            {[
              ['Appearance', 'Dark, compact density'],
              ['Notifications', 'Weekly digest, mentions'],
              ['Data export', 'Boards, notes and contacts'],
              ['Integrations', 'Northbeam, QueryKit'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-xs text-fg-2">{label}</span>
                <span className="text-2xs text-fg-3">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <CookieConsent
          ref={consent}
          strategy="absolute"
          storageKey={STORAGE_KEY}
          position={position}
          policy={{ label: 'Cookie policy', onClick: () => setPolicyOpened(true) }}
          onChange={(value, detail) => {
            const allowed = value
              ? Object.keys(value).filter((key) => value[key])
              : []
            setLast({
              action: detail.action,
              summary:
                detail.action === 'reset'
                  ? 'Choice cleared; the bar is back'
                  : `${allowed.length} categories allowed · ${describe()}`,
            })
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-fg-3">
        <span className="inline-flex h-6 items-center rounded-chip border-[0.5px] border-line-chip px-2 text-fg-2">
          {last ? `${last.action}: ${last.summary}` : describe()}
        </span>
        <span>
          Stored under <code className="text-fg-2">demo:cookie-consent:theme</code>; reload to see the choice remembered.
          {policyOpened ? ' Policy link clicked (demo).' : ''}
        </span>
      </div>
    </div>
  )
}
