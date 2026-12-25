"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "#/components/icons/icon"
import { Lightbox, type LightboxImage } from "./lightbox"
import { partitionJustifiedRows } from "./media-logic"

/*
 * Rebuilt from the behaviour of kobra.systems/components/image-gallery (paid,
 * all rights reserved; no code copied). Grid, masonry and justified layouts;
 * hover/focus captions; controlled + uncontrolled selection; roving keyboard
 * navigation; opens our Lightbox. Ripple flight is replaced by the system's
 * dialog motion.
 */

export type ImageGalleryLayout = "grid" | "masonry" | "justified"

export interface ImageGalleryProps
  extends Omit<React.ComponentProps<"div">, "onSelect"> {
  images: readonly LightboxImage[]
  /** Grid of equal tiles, CSS-columns masonry, or justified rows. */
  layout?: ImageGalleryLayout
  /** Columns for grid and masonry (ignored by justified). */
  columns?: number
  /** Tile gap in px. */
  gap?: number
  /** Target row height for justified, in px. */
  rowHeight?: number
  /** Justified rows keep at least this many images together. */
  minPerRow?: number
  /** Aspect ratio (width / height) of equal grid tiles. */
  aspectRatio?: number
  /** Multi-select with a checkbox on every tile. */
  selectable?: boolean
  /** Selected image ids (image.id, else image.src). */
  selected?: readonly string[]
  defaultSelected?: readonly string[]
  onSelectedChange?: (selected: string[]) => void
  /** Show caption/credit on hover, focus and coarse pointers. */
  showCaptions?: boolean
  /** Open the built-in lightbox on press. */
  openLightbox?: boolean
  /** Loop inside the viewer. */
  loop?: boolean
  onImageClick?: (image: LightboxImage, index: number) => void
  onImageOpen?: (image: LightboxImage, index: number) => void
}

function imageKey(image: LightboxImage, index: number) {
  return image.id ?? image.src ?? String(index)
}

function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : uncontrolled
  const setValue = React.useCallback(
    (next: T) => {
      if (!controlled) setUncontrolled(next)
      onChange?.(next)
    },
    [controlled, onChange]
  )
  return [current, setValue] as const
}

function ImageGallery({
  images,
  layout = "grid",
  columns = 3,
  gap = 8,
  rowHeight = 220,
  minPerRow = 2,
  aspectRatio = 4 / 3,
  selectable = false,
  selected,
  defaultSelected,
  onSelectedChange,
  showCaptions = true,
  openLightbox = true,
  loop = true,
  onImageClick,
  onImageOpen,
  className,
  onKeyDown,
  ...props
}: ImageGalleryProps) {
  const [selectedKeys, setSelectedKeys] = useControllableState<readonly string[]>(
    {
      value: selected,
      defaultValue: defaultSelected ?? [],
      onChange: onSelectedChange
        ? (next) => onSelectedChange([...next])
        : undefined,
    }
  )
  const selectedSet = React.useMemo(() => new Set(selectedKeys), [selectedKeys])

  const [activeIndex, setActiveIndex] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const [lightboxIndex, setLightboxIndex] = React.useState(0)

  const rootRef = React.useRef<HTMLDivElement>(null)
  const openRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const [width, setWidth] = React.useState(0)

  React.useEffect(() => {
    const node = rootRef.current
    if (!node) return
    setWidth(node.clientWidth)
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) setWidth(entry.contentRect.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    setActiveIndex((current) =>
      Math.min(current, Math.max(0, images.length - 1))
    )
  }, [images.length])

  const ratios = React.useMemo(
    () =>
      images.map((image) =>
        image.width && image.height ? image.width / image.height : aspectRatio,
      ),
    [images, aspectRatio]
  )

  const rows = React.useMemo(
    () =>
      layout === "justified" && width > 0
        ? partitionJustifiedRows(ratios, width, rowHeight, gap, minPerRow)
        : [],
    [layout, ratios, width, rowHeight, gap, minPerRow]
  )

  function toggleSelected(key: string) {
    const next = new Set(selectedKeys)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    setSelectedKeys([...next])
  }

  function focusIndex(nextIndex: number) {
    const next = openRefs.current[nextIndex]
    if (!next) return
    setActiveIndex(nextIndex)
    next.focus()
  }

  function handleOpen(image: LightboxImage, index: number) {
    onImageClick?.(image, index)
    if (!openLightbox) return
    setLightboxIndex(index)
    setOpen(true)
    onImageOpen?.(image, index)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const target = event.target as HTMLElement
    if (target.closest("input, textarea, select, [contenteditable='true']")) {
      return
    }
    const currentIndex = Math.min(activeIndex, Math.max(0, images.length - 1))
    const perRow = Math.max(1, columns)
    let nextIndex: number | null = null

    switch (event.key) {
      case "ArrowRight":
        nextIndex = Math.min(images.length - 1, currentIndex + 1)
        break
      case "ArrowLeft":
        nextIndex = Math.max(0, currentIndex - 1)
        break
      case "ArrowDown":
        nextIndex = Math.min(images.length - 1, currentIndex + perRow)
        break
      case "ArrowUp":
        nextIndex = Math.max(0, currentIndex - perRow)
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = images.length - 1
        break
      case "x":
      case "X":
        if (selectable && images[currentIndex]) {
          event.preventDefault()
          toggleSelected(imageKey(images[currentIndex], currentIndex))
        }
        break
      default:
        break
    }

    if (nextIndex !== null && nextIndex !== currentIndex) {
      event.preventDefault()
      focusIndex(nextIndex)
    }
  }

  const tile = (image: LightboxImage, index: number, style?: React.CSSProperties) => {
    const key = imageKey(image, index)
    const isSelected = selectedSet.has(key)
    const isActive = index === activeIndex
    return (
      <figure
        key={key}
        data-slot="image-gallery-item"
        data-index={index}
        data-selected={isSelected ? "" : undefined}
        style={style}
        className={cn(
          "group/item relative m-0 min-w-0",
          layout === "masonry" && "break-inside-avoid",
          layout === "justified" && "shrink-0"
        )}
      >
        <button
          ref={(node) => {
            openRefs.current[index] = node
          }}
          type="button"
          data-slot="image-gallery-open"
          aria-label={image.alt}
          aria-haspopup={openLightbox ? "dialog" : undefined}
          tabIndex={isActive ? 0 : -1}
          onFocus={() => setActiveIndex(index)}
          onClick={() => handleOpen(image, index)}
          className={cn(
            "group/frame relative block h-full w-full cursor-zoom-in overflow-hidden rounded-md border-[0.5px] bg-sunken outline-none transition-[scale,border-color] duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:scale-[0.985] active:duration-instant motion-reduce:active:scale-100",
            isSelected ? "border-ring" : "border-line-panel"
          )}
        >
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            data-slot="image-gallery-image"
            className={cn(
              "block select-none",
              layout === "masonry"
                ? "h-auto w-full object-contain"
                : "size-full object-cover"
            )}
          />
        </button>

        {selectable ? (
          <button
            type="button"
            role="checkbox"
            aria-checked={isSelected}
            aria-label={`Select ${image.alt}`}
            data-slot="image-gallery-select"
            onClick={(event) => {
              event.stopPropagation()
              toggleSelected(key)
            }}
            className={cn(
              "absolute top-2 left-2 z-20 grid size-5 place-items-center rounded-check border-[0.5px] outline-none transition-[background-color,border-color,color] duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
              isSelected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-line-floating bg-floating text-transparent shadow-menu hover:bg-control-hover"
            )}
          >
            <CheckIcon className="size-3" />
            <span className="sr-only">
              {isSelected ? "Deselect" : "Select"} {image.alt}
            </span>
          </button>
        ) : null}

        {showCaptions && (image.caption || image.credit) ? (
          <figcaption
            data-slot="image-gallery-caption"
            className={cn(
              "pointer-events-none absolute inset-x-2 bottom-2 z-10 flex flex-col gap-0.5 rounded-md border-[0.5px] border-line-floating bg-floating/95 px-2 py-1 opacity-0 shadow-menu transition-opacity duration-regular group-focus-within/item:opacity-100 group-hover/item:opacity-100 [@media(pointer:coarse)]:opacity-100 motion-reduce:transition-none"
            )}
          >
            {image.caption ? (
              <span className="truncate text-2xs font-medium text-fg-1">
                {image.caption}
              </span>
            ) : null}
            {image.credit ? (
              <span className="truncate text-2xs text-fg-3">
                {image.credit}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </figure>
    )
  }

  const content =
    images.length === 0 ? (
      <div
        data-slot="image-gallery-empty"
        className="flex min-h-24 items-center justify-center rounded-md border-[0.5px] border-dashed border-line-chip text-xs text-fg-3"
      >
        No images
      </div>
    ) : layout === "justified" ? (
      <div className="flex flex-col" style={{ gap }}>
        {rows.map((row) => (
          <div key={`row-${row.start}`} className="flex" style={{ gap }}>
            {images
              .slice(row.start, row.start + row.count)
              .map((image, offset) =>
                tile(image, row.start + offset, {
                  width: row.widths[offset],
                  height: row.height,
                })
              )}
          </div>
        ))}
        {rows.length === 0 ? (
          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
              gap,
            }}
          >
            {images.map((image, index) =>
              tile(image, index, { aspectRatio })
            )}
          </div>
        ) : null}
      </div>
    ) : layout === "masonry" ? (
      <div style={{ columnCount: columns, columnGap: gap }}>
        {images.map((image, index) =>
          tile(image, index, { marginBottom: gap })
        )}
      </div>
    ) : (
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
          gap,
        }}
      >
        {images.map((image, index) =>
          tile(image, index, { aspectRatio })
        )}
      </div>
    )

  return (
    <>
      <div
        ref={rootRef}
        data-slot="image-gallery"
        data-layout={layout}
        role="group"
        aria-label={props["aria-label"] ?? "Image gallery"}
        {...props}
        onKeyDown={handleKeyDown}
        className={cn("min-w-0", className)}
      >
        {content}
      </div>
      <Lightbox
        images={images}
        open={open}
        index={lightboxIndex}
        onOpenChange={setOpen}
        onIndexChange={setLightboxIndex}
        loop={loop}
        showCaptions={showCaptions}
        showThumbnails={images.length > 1}
      />
    </>
  )
}

export { ImageGallery }
export type { LightboxImage as ImageGalleryImage }
