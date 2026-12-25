import * as React from 'react'

import { DownloadIcon, CopyIcon, SquareIcon } from '#/components/icons/icon'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '#/components/ui/toggle-group'
import { Toggle } from '#/components/ui/toggle'
import {
  QRCode,
  type QRCodeHandle,
  type QrErrorCorrectionLevel,
} from '#/components/ui/qr-code'

const LEVELS: { value: QrErrorCorrectionLevel; label: string }[] = [
  { value: 'L', label: 'L · recovers 7%' },
  { value: 'M', label: 'M · recovers 15%' },
  { value: 'Q', label: 'Q · recovers 25%' },
  { value: 'H', label: 'H · recovers 30%' },
]

const LEVEL_ITEMS = Object.fromEntries(
  LEVELS.map((level) => [level.value, level.label])
)

const SIZES = ['144', '176', '216'] as const

export default function QrCodeDemo() {
  const qr = React.useRef<QRCodeHandle>(null)
  const [value, setValue] = React.useState('https://ui.mahmoudw.com')
  const [level, setLevel] = React.useState<QrErrorCorrectionLevel>('M')
  const [size, setSize] = React.useState<(typeof SIZES)[number]>('176')
  const [tile, setTile] = React.useState(true)
  const [status, setStatus] = React.useState(
    'Encoded locally — nothing is fetched or uploaded.'
  )

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-fg-1">Design system link</h3>
          <p className="text-2xs text-fg-3">
            Print sheet · {Number(size)}px · ECC {level}
            {tile ? ' · centre tile' : ''}
          </p>
        </div>
        <Badge variant="outline" size="sm">
          Local encoding
        </Badge>
      </div>

      <div className="flex flex-wrap items-start gap-4">
        <div className="p-1">
          <QRCode
            ref={qr}
            value={value}
            size={Number(size)}
            errorCorrectionLevel={level}
            initial={tile ? 'ML' : undefined}
            label={`QR code for ${value}`}
          />
        </div>

        <div className="flex min-w-52 flex-1 flex-col gap-2">
          <label className="flex flex-col gap-1 text-2xs font-medium text-fg-3">
            Value
            <Input
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="https://…"
              aria-label="QR value"
              spellCheck={false}
            />
          </label>

          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-2xs font-medium text-fg-3">
                Error correction
              </span>
              <Select
                value={level}
                onValueChange={(next) =>
                  setLevel((next as QrErrorCorrectionLevel) ?? 'M')
                }
                items={LEVEL_ITEMS}
              >
                <SelectTrigger className="w-40" aria-label="Error correction level">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {LEVELS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xs font-medium text-fg-3">Size</span>
              <ToggleGroup
                aria-label="QR size"
                spacing={0}
                value={[size]}
                onValueChange={(next) => {
                  const picked = (next as string[])[0]
                  if (picked) setSize(picked as (typeof SIZES)[number])
                }}
              >
                {SIZES.map((option) => (
                  <ToggleGroupItem key={option} value={option}>
                    {option}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Toggle
              size="sm"
              pressed={tile}
              onPressedChange={setTile}
              aria-label="Centre tile"
            >
              <SquareIcon />
              Centre tile
            </Toggle>
            {tile && level !== 'H' ? (
              <span className="text-2xs text-fg-3">
                H keeps it scannable under the tile.
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant="outline"
              disabled={!value}
              onClick={() => {
                qr.current?.download('mahmoud-learns-theme')
                setStatus('Downloaded mahmoud-learns-theme.svg')
              }}
            >
              <DownloadIcon />
              Download SVG
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={!value}
              onClick={async () => {
                try {
                  await navigator.clipboard?.writeText(value)
                  setStatus('Link copied to the clipboard')
                } catch {
                  setStatus('Clipboard blocked — select the value above.')
                }
              }}
            >
              <CopyIcon />
              Copy link
            </Button>
          </div>
          <p className="text-2xs text-fg-3" role="status">
            {status}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3 border-t-[0.5px] border-line-panel pt-3">
        <div className="flex flex-col items-center gap-1">
          <QRCode
            value="https://mahmoudw.com"
            size={96}
            errorCorrectionLevel="L"
            label="QR code for the home page, small variant"
          />
          <span className="text-2xs text-fg-3">96px · L · no tile</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <QRCode
            value={value}
            size={96}
            errorCorrectionLevel="H"
            initial="ML"
            label="QR code with high error correction"
          />
          <span className="text-2xs text-fg-3">96px · H · tile</span>
        </div>
        <p className="max-w-56 pb-4 text-2xs text-fg-3">
          Square modules and rounded-square finders keep the code crisp; the
          2-module quiet zone is part of the grid. The tile stays light in both
          themes, so scanners always see dark modules on a light ground.
        </p>
      </div>
    </div>
  )
}
