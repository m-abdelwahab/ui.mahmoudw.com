import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { ImageGallery, type ImageGalleryLayout } from '#/components/ui/image-gallery'
import { sampleGallery } from '#/demo/media/sample-images'

const LAYOUTS: { value: ImageGalleryLayout; label: string }[] = [
  { value: 'grid', label: 'Grid' },
  { value: 'masonry', label: 'Masonry' },
  { value: 'justified', label: 'Justified' },
]

export default function ImageGalleryDemo() {
  const [layout, setLayout] = React.useState<ImageGalleryLayout>('justified')
  const [selected, setSelected] = React.useState<string[]>([
    'curved-wall',
    'quiet-stair',
  ])

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-fg-3">Launch review</span>
          <Badge variant="outline" size="sm">
            Sample images
          </Badge>
        </div>
        <div role="group" aria-label="Gallery layout" className="flex gap-1">
          {LAYOUTS.map((item) => (
            <Button
              key={item.value}
              type="button"
              size="xs"
              variant={layout === item.value ? 'secondary' : 'ghost'}
              aria-pressed={layout === item.value}
              onClick={() => setLayout(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      <ImageGallery
        images={sampleGallery}
        layout={layout}
        columns={2}
        rowHeight={150}
        gap={8}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
      />

      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span className="text-xs text-fg-2" role="status">
          {selected.length} selected
        </span>
        <span className="truncate text-2xs text-fg-4">
          {selected
            .map(
              (id) =>
                sampleGallery.find((image) => image.id === id)?.caption ?? id
            )
            .join(' · ') || 'Nothing selected'}
        </span>
        <Button
          type="button"
          size="xs"
          variant="ghost"
          className="ml-auto"
          disabled={selected.length === 0}
          onClick={() => setSelected([])}
        >
          Clear
        </Button>
      </div>

      <p className="text-xs text-fg-3">
        Arrow keys move between tiles, X selects, Enter opens the lightbox. Every
        photo is a locally generated SVG — no network.
      </p>
    </div>
  )
}
