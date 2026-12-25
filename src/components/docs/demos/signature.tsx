import * as React from 'react'

import { DownloadIcon, CopyIcon, CircleCheckIcon } from '#/components/icons/icon'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  SignaturePad,
  type SignaturePadHandle,
} from '#/components/ui/signature-pad'

const SAMPLE_SIGNATURE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="200" viewBox="0 0 640 200"><path d="M52 140 C 84 60, 108 66, 118 122 C 126 166, 148 88, 170 104 C 186 116, 178 150, 208 124 C 236 100, 248 54, 268 78 C 288 102, 260 148, 300 136 C 340 124, 338 62, 372 72 C 400 80, 378 140, 424 128 C 460 118, 470 92, 512 104 C 542 112, 566 94, 592 96" fill="none" stroke="#6b7078" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 164 Q 220 176 404 158 T 596 150" fill="none" stroke="#9aa0a6" stroke-width="2" stroke-linecap="round" opacity="0.6"/></svg>`
)}`

function SignaturePreview({
  title,
  meta,
  disabled,
}: {
  title: string
  meta: string
  disabled?: boolean
}) {
  const pad = React.useRef<SignaturePadHandle>(null)
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-lg border-[0.5px] border-line-chip p-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-fg-1">{title}</p>
          <p className="truncate text-2xs text-fg-3">{meta}</p>
        </div>
        <Badge variant={disabled ? 'outline' : 'secondary'} size="sm">
          {disabled ? 'Disabled' : 'Read-only'}
        </Badge>
      </div>
      <SignaturePad
        ref={pad}
        defaultValue={SAMPLE_SIGNATURE}
        height={92}
        readOnly={!disabled}
        disabled={disabled}
        showToolbar={false}
        label={`${title} signature`}
      />
      <div className="flex items-center gap-1.5">
        <Button
          size="xs"
          variant="ghost"
          onClick={() => pad.current?.download('png', 'signed-copy')}
        >
          <DownloadIcon />
          PNG
        </Button>
        <span className="text-2xs text-fg-3">
          {disabled ? 'Editing paused by the workspace' : 'Signed Nov 24, 2026'}
        </span>
      </div>
    </div>
  )
}

export default function SignatureDemo() {
  const pad = React.useRef<SignaturePadHandle>(null)
  const [value, setValue] = React.useState<string | null>(null)
  const [status, setStatus] = React.useState(
    'Nothing captured yet — draw above or switch to Type.'
  )

  const bytes = value ? Math.round((value.length * 3) / 4) : 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-fg-1">Sponsorship agreement</h3>
          <p className="text-2xs text-fg-3">
            Northbeam Cloud · renewal · sample contract
          </p>
        </div>
        <Badge variant="outline" size="sm">
          {value ? 'Captured' : 'Awaiting signature'}
        </Badge>
      </div>

      <SignaturePad
        ref={pad}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          setStatus(
            next
              ? `Captured · PNG ${Math.round((next.length * 3) / 4 / 1024)} KB · ready to attach`
              : 'Nothing captured yet — draw above or switch to Type.'
          )
        }}
        height={136}
        name="sponsorship-signature"
        label="Draw the sponsorship signature"
      />

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          disabled={!value}
          onClick={() => {
            setStatus(
              `Signed · PNG ${Math.round(bytes / 1024)} KB · ready to attach`
            )
          }}
        >
          <CircleCheckIcon />
          Sign agreement
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={!value}
          onClick={() => pad.current?.download('png', 'sponsorship-signature')}
        >
          <DownloadIcon />
          Download PNG
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={!value}
          onClick={async () => {
            const url = pad.current?.toSVGDataURL() ?? ''
            try {
              await navigator.clipboard?.writeText(url)
              setStatus(`SVG data URL copied · ${url.length} characters`)
            } catch {
              setStatus(
                'Clipboard blocked by the browser — download the PNG instead.'
              )
            }
          }}
        >
          <CopyIcon />
          Copy SVG URL
        </Button>
        <span className="text-2xs text-fg-3" role="status">
          {status}
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <SignaturePreview
          title="Signed copy"
          meta="Read-only · exported from this pad"
        />
        <SignaturePreview
          title="Paused copy"
          meta="Locked while the deal is under legal review"
          disabled
        />
      </div>

      <p className="text-xs text-fg-3">
        Keyboard alternative lives in the Type tab: type a name, then export the
        same PNG or SVG. Backspace removes the last stroke; Undo and Clear are
        ordinary buttons.
      </p>
    </div>
  )
}
