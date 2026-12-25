import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Lightbox, LightboxTrigger } from '#/components/ui/lightbox'
import { sampleGallery, sampleImages } from '#/demo/media/sample-images'

export default function LightboxDemo() {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-fg-3">Album review</span>
          <Badge variant="outline" size="sm">
            {sampleGallery.length} sample photos
          </Badge>
        </div>
        <span className="text-2xs text-fg-4" role="status">
          {open ? `Photo ${index + 1}` : 'Viewer closed'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {sampleGallery.slice(0, 6).map((image, imageIndex) => (
          <button
            key={image.id}
            type="button"
            aria-label={`Open ${image.alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(imageIndex)
              setOpen(true)
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-md border-[0.5px] border-line-panel bg-sunken outline-none transition-[border-color,scale] duration-hover-out hover:border-ring hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:scale-[0.985] motion-reduce:active:scale-100"
          >
            <img
              src={image.src}
              alt=""
              className="size-full object-cover"
              draggable={false}
            />
            <span className="absolute bottom-1 left-1 rounded-chip border-[0.5px] border-line-floating bg-floating/95 px-1.5 py-0.5 text-2xs text-fg-2 opacity-0 shadow-menu transition-opacity duration-quick group-hover:opacity-100 group-focus-visible:opacity-100 [@media(pointer:coarse)]:opacity-100">
              {image.caption}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="xs"
          onClick={() => {
            setIndex(0)
            setOpen(true)
          }}
        >
          Open viewer
        </Button>
        <Button
          size="xs"
          variant="outline"
          onClick={() => {
            setIndex(4)
            setOpen(true)
          }}
        >
          Start at photo 5
        </Button>
        <Lightbox
          images={sampleImages.slice(0, 1)}
          labels={{ viewer: "Single photo" }}
        >
          <LightboxTrigger
            render={<Button size="xs" variant="ghost" />}
          >
            Single photo
          </LightboxTrigger>
        </Lightbox>
      </div>

      <p className="text-xs text-fg-3">
        ← → photos · + − zoom · 0 reset · Home/End · Esc closes · swipe works on
        touch. Focus is trapped and returns to the tile you pressed.
      </p>

      <Lightbox
        images={sampleGallery}
        open={open}
        index={index}
        onIndexChange={setIndex}
        onOpenChange={setOpen}
      />
    </div>
  )
}
