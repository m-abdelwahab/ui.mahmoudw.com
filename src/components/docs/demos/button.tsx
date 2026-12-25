import * as React from 'react'
import {
  BellIcon,
  CopyIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  Trash2Icon,
} from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { IconButton } from '#/components/ui/icon-button'
import { Spinner } from '#/components/ui/spinner'

type Size = 'xs' | 'sm' | 'default' | 'lg'

const SIZES: Size[] = ['xs', 'sm', 'default', 'lg']

const ICON_SIZES = [
  { size: 'icon-sm' as const, label: '24', box: 'size-chip' },
  { size: 'icon' as const, label: '28', box: 'size-control' },
  { size: 'icon-lg' as const, label: '32', box: 'size-control-lg' },
]

export default function ButtonDemo() {
  const [saving, setSaving] = React.useState(false)
  const [count, setCount] = React.useState(0)
  const [starred, setStarred] = React.useState(true)
  const [last, setLast] = React.useState('Hover an icon for its tooltip')

  function save() {
    setSaving(true)
    window.setTimeout(() => {
      setSaving(false)
      setCount((value) => value + 1)
    }, 900)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button onClick={save} disabled={saving}>
            {saving ? <Spinner className="size-3.5" /> : <PlusIcon />}
            {saving ? 'Creating…' : 'Create issue'}
          </Button>
          <Button variant="secondary" onClick={() => setCount((value) => value + 1)}>
            Save draft
          </Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="ghost">Discard</Button>
          <Button variant="destructive"><Trash2Icon /> Delete</Button>
          <Button variant="link">View archive</Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {SIZES.map((size) => (
            <Button key={size} size={size} variant="secondary">
              {size}
            </Button>
          ))}
          <Button size="sm" disabled>Disabled</Button>
          <Button size="sm" variant="outline" disabled>Disabled outline</Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button size="lg" onClick={() => setCount((value) => value + 1)}>
            Large primary
          </Button>
          <Button size="lg" variant="outline">
            Large outline
          </Button>
          <Button size="lg" variant="ghost">
            Large ghost
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t-[0.5px] border-line-panel pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-fg-1">Icon-only sizes</h3>
          <span className="text-2xs text-fg-3">
            14px glyph · square · <code>aria-label</code> required by the type
          </span>
        </div>
        <div className="flex flex-wrap items-end gap-4">
          {ICON_SIZES.map(({ size, label, box }) => (
            <div key={size} className="flex flex-col items-center gap-1.5">
              <div className={`flex items-center justify-center rounded-md border-[0.5px] border-dashed border-line-chip ${box}`}>
                <Button size={size} variant="outline" aria-label={`Search — ${label} pixels`}>
                  <SearchIcon />
                </Button>
              </div>
              <span className="font-mono text-2xs text-fg-3">{size} · {label}</span>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 pb-4">
            <IconButton aria-label="Notifications" tooltip="Notifications">
              <BellIcon />
            </IconButton>
            <IconButton
              aria-label={starred ? 'Unstar issue' : 'Star issue'}
              tooltip={starred ? 'Unstar issue' : 'Star issue'}
              selected={starred}
              onClick={() => {
                setStarred((value) => !value)
                setLast(starred ? 'Removed from favorites' : 'Added to favorites')
              }}
            >
              <StarIcon />
            </IconButton>
            <IconButton size="lg" variant="secondary" aria-label="Copy link" tooltip="Copy link">
              <CopyIcon />
            </IconButton>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button size="icon" variant="ghost" aria-label="Ghost icon"><SearchIcon /></Button>
          <Button size="icon" variant="secondary" aria-label="Secondary icon"><BellIcon /></Button>
          <Button size="icon" variant="outline" aria-label="Outline icon"><CopyIcon /></Button>
          <Button size="icon" variant="destructive" aria-label="Delete issue"><Trash2Icon /></Button>
          <Button size="icon" aria-label="Archived action" disabled><Trash2Icon /></Button>
        </div>
        <p className="text-2xs text-fg-3">
          <code>IconButton</code> is a thin alias that adds the tooltip and selected
          state; the square control itself is <code>Button size=&quot;icon&quot;</code>.
        </p>
        <p className="text-xs text-fg-3" role="status">{last}</p>
      </div>

      <div className="flex flex-col gap-2 border-t-[0.5px] border-line-panel pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-fg-1">Media</h3>
          <span className="text-2xs text-fg-3">
            the dark translucent floating control, over imagery / video / 3D
          </span>
        </div>
        <div className="relative overflow-hidden rounded-xl bg-[radial-gradient(120%_90%_at_50%_30%,#3c414b_0%,#21242a_48%,#121316_100%)] p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <Button variant="media" size="sm">
              <StarIcon /> Save
            </Button>
            <Button variant="media" size="sm">
              Save changes
            </Button>
            <Button variant="media" size="sm" disabled>
              Disabled
            </Button>
            <Button variant="media" size="icon-sm" aria-label="Add">
              <PlusIcon />
            </Button>
            <IconButton variant="media" aria-label="Notifications" tooltip="Notifications">
              <BellIcon />
            </IconButton>
          </div>
          <p className="mt-3 text-2xs text-on-solid-3">
            <code className="text-on-solid-2">bg-media-scrim</code> surface ·{' '}
            <code className="text-on-solid-2">--on-solid-line</code> hairline · media
            ink · <code className="text-on-solid-2">shadow-button</code> · hover is one
            channel (<code className="text-on-solid-2">--on-solid-fill-hover</code>).
          </p>
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {saving
          ? 'Saving with a spinner in the leading icon slot…'
          : `${count} action${count === 1 ? '' : 's'} fired. Heights 24 / 28 / 32, 14px icons, action radii follow their height.`}
      </p>
    </div>
  )
}
