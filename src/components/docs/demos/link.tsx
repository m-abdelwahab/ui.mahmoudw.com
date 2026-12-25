import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Link } from '#/components/ui/link'

export default function LinkDemo() {
  const [opened, setOpened] = React.useState('Links are live — hover to underline.')

  const open = (name: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setOpened(`Opened ${name}`)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Release notes</h3>
        <Badge variant="outline" size="sm">
          v4.2
        </Badge>
      </div>

      <p className="text-sm leading-6 text-fg-2 text-pretty">
        Views now remember their filters across reloads. Read the{' '}
        <Link href="#rollout" onClick={open('rollout notes')}>
          rollout notes
        </Link>{' '}
        before upgrading, then update your{' '}
        <Link href="#changelog" variant="muted" onClick={open('changelog')}>
          local changelog
        </Link>
        . The method is documented in the{' '}
        <Link href="https://www.w3.org/WAI/" external onClick={open('Accessibility guidance')}>
          Accessibility guidance
        </Link>
        .
      </p>

      <div className="flex flex-col gap-1.5 rounded-md border-[0.5px] border-line-chip bg-raised p-2.5">
        <span className="text-2xs font-medium text-fg-3">Resources</span>
        <div className="flex flex-col gap-1 text-sm">
          <Link href="#permissions" onClick={open('permissions guide')}>
            Guest permissions guide
          </Link>
          <Link href="#api" variant="muted" onClick={open('API reference')}>
            API reference · issues
          </Link>
          <Link href="https://www.githubstatus.com/" external onClick={open('status page')}>
            Service status
          </Link>
          <Link href="https://www.figma.com/release-notes/" external variant="muted" onClick={open('changelog feed')}>
            External changelog feed
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-3">
        <span>
          <Link href="#default" className="text-xs" onClick={open('default link')}>
            Default
          </Link>{' '}
          · body ink, underline on hover
        </span>
        <span>
          <Link href="#muted" variant="muted" className="text-xs" onClick={open('muted link')}>
            Muted
          </Link>{' '}
          · one rung down
        </span>
        <span>Visited is deliberately the same ink.</span>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {opened}
      </p>
    </div>
  )
}
