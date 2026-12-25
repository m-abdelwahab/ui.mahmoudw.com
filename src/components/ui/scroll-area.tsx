"use client"

/**
 * Adaptive scroll area — a drop-in replacement for shadcn/ui's ScrollArea.
 *
 * Native scrollbars on touch devices; a thin custom scrollbar that fades in
 * on pointer devices; gradient masks on every edge that has hidden content.
 *
 * Adapted from Lina — The Adaptive Scroll Area for Modern UIs (Base UI
 * variant), https://lina.sameer.sh · https://github.com/SameerJS6/lina
 * MIT License © SameerJS6 · https://github.com/SameerJS6/lina/blob/main/LICENSE
 * Changes: system tokens and state recipe, export names/props kept from this
 * repo's original ScrollArea, mask colour is a `--scroll-mask` custom property,
 * scrollbars declared as children (the shadcn shape used across the docs) are
 * hoisted out of the viewport.
 */

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"

import { useTouchPrimary } from "#/hooks/use-touch-primary"

type Mask = {
  top: boolean
  bottom: boolean
  left: boolean
  right: boolean
}

export type ScrollBarVisibility = "auto" | "always" | "scroll" | "hover"

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  /** When the custom scrollbar is visible on pointer devices. */
  type?: ScrollBarVisibility
  viewportClassName?: string
  /** Ref to the scrolling element (for pan/scroll control). */
  viewportRef?: React.Ref<HTMLDivElement>
  /** Height/width of the adaptive edge masks in px. 0 disables them. */
  maskHeight?: number
  maskClassName?: string
}

const ScrollAreaContext = React.createContext<{
  isTouch: boolean
  type: ScrollBarVisibility
}>({ isTouch: false, type: "hover" })

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value)
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value
}

/** Track which edges have hidden content, for the fade masks. */
function useEdgeMask(
  viewportRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const [mask, setMask] = React.useState<Mask>({
    top: false,
    bottom: false,
    left: false,
    right: false,
  })

  React.useEffect(() => {
    if (!enabled) return
    const element = viewportRef.current
    if (!element) return

    const controller = new AbortController()
    const { signal } = controller

    const update = () => {
      const {
        scrollTop,
        scrollLeft,
        scrollWidth,
        clientWidth,
        scrollHeight,
        clientHeight,
      } = element
      setMask((previous) => {
        const next = {
          top: scrollTop > 0,
          bottom: scrollTop + clientHeight < scrollHeight - 1,
          left: scrollLeft > 0,
          right: scrollLeft + clientWidth < scrollWidth - 1,
        }
        return previous.top === next.top &&
          previous.bottom === next.bottom &&
          previous.left === next.left &&
          previous.right === next.right
          ? previous
          : next
      })
    }

    const observer = new ResizeObserver(update)
    observer.observe(element)
    if (element.firstElementChild) observer.observe(element.firstElementChild)
    element.addEventListener("scroll", update, { passive: true, signal })
    window.addEventListener("resize", update, { signal })
    update()

    return () => {
      controller.abort()
      observer.disconnect()
    }
  }, [enabled, viewportRef])

  return mask
}

const MASK_TRANSITION =
  "pointer-events-none absolute z-[1] transition-[height,width,opacity] duration-regular ease-out"

function ScrollMask({
  mask,
  maskHeight,
  className,
}: {
  mask: Mask
  maskHeight: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      data-slot="scroll-area-mask"
      className={cn("pointer-events-none absolute inset-0 z-[1] rounded-[inherit]", className)}
    >
      <div
        className={cn(MASK_TRANSITION, "inset-x-0 top-0 bg-gradient-to-b from-(--scroll-mask) to-transparent")}
        style={{ height: mask.top ? maskHeight : 0, opacity: mask.top ? 1 : 0 }}
      />
      <div
        className={cn(MASK_TRANSITION, "inset-x-0 bottom-0 bg-gradient-to-t from-(--scroll-mask) to-transparent")}
        style={{ height: mask.bottom ? maskHeight : 0, opacity: mask.bottom ? 1 : 0 }}
      />
      <div
        className={cn(MASK_TRANSITION, "inset-y-0 left-0 bg-gradient-to-r from-(--scroll-mask) to-transparent")}
        style={{ width: mask.left ? maskHeight : 0, opacity: mask.left ? 1 : 0 }}
      />
      <div
        className={cn(MASK_TRANSITION, "inset-y-0 right-0 bg-gradient-to-l from-(--scroll-mask) to-transparent")}
        style={{ width: mask.right ? maskHeight : 0, opacity: mask.right ? 1 : 0 }}
      />
    </div>
  )
}

function isScrollBarElement(
  child: React.ReactNode,
): child is React.ReactElement<React.ComponentProps<typeof ScrollBar>> {
  return React.isValidElement(child) && child.type === ScrollBar
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  (
    {
      className,
      children,
      type = "hover",
      viewportClassName,
      viewportRef,
      maskHeight = 30,
      maskClassName,
      ...props
    },
    ref,
  ) => {
    const isTouch = useTouchPrimary()
    const localViewportRef = React.useRef<HTMLDivElement | null>(null)
    const mask = useEdgeMask(localViewportRef, maskHeight > 0)

    const composedViewportRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        localViewportRef.current = node
        setRef(viewportRef, node)
      },
      [viewportRef],
    )

    const childArray = React.Children.toArray(children)
    const declaredBars = childArray.filter(isScrollBarElement)
    const content = childArray.filter((child) => !isScrollBarElement(child))
    const hasVerticalBar = declaredBars.some(
      (bar) => bar.props.orientation !== "horizontal",
    )
    const bars = [
      ...(hasVerticalBar ? [] : [<ScrollBar key="default-vertical" />]),
      ...declaredBars,
    ]

    const maskNode =
      maskHeight > 0 ? (
        <ScrollMask
          key="mask"
          mask={mask}
          maskHeight={maskHeight}
          className={maskClassName}
        />
      ) : null

    if (isTouch) {
      return (
        <div
          ref={ref}
          role="group"
          aria-roledescription="scroll area"
          data-slot="scroll-area"
          data-touch="true"
          className={cn("relative overflow-hidden [--scroll-mask:var(--background)]", className)}
          {...(props as React.HTMLAttributes<HTMLDivElement>)}
        >
          <div
            ref={composedViewportRef}
            data-slot="scroll-area-viewport"
            tabIndex={0}
            className={cn(
              "size-full overflow-auto overscroll-contain rounded-[inherit] outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring",
              viewportClassName,
            )}
          >
            {content}
          </div>
          {maskNode}
        </div>
      )
    }

    return (
      <ScrollAreaContext.Provider value={{ isTouch, type }}>
        <ScrollAreaPrimitive.Root
          ref={ref}
          data-slot="scroll-area"
          className={cn("group/scroll-area relative overflow-hidden [--scroll-mask:var(--background)]", className)}
          {...props}
        >
          <ScrollAreaPrimitive.Viewport
            ref={composedViewportRef}
            data-slot="scroll-area-viewport"
            className={cn(
              "size-full rounded-[inherit] outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring",
              viewportClassName,
            )}
          >
            {content}
          </ScrollAreaPrimitive.Viewport>
          {bars}
          <ScrollAreaPrimitive.Corner />
          {maskNode}
        </ScrollAreaPrimitive.Root>
      </ScrollAreaContext.Provider>
    )
  },
)

ScrollArea.displayName = "ScrollArea"

const VISIBILITY: Record<ScrollBarVisibility, string> = {
  auto: "opacity-100",
  always: "opacity-100",
  hover:
    "opacity-0 group-hover/scroll-area:opacity-100 group-focus-within/scroll-area:opacity-100 data-scrolling:opacity-100",
  scroll: "opacity-0 data-scrolling:opacity-100",
}

const ScrollBar = React.forwardRef<
  HTMLDivElement,
  ScrollAreaPrimitive.Scrollbar.Props
>(({ className, orientation = "vertical", ...props }, ref) => {
  const { isTouch, type } = React.useContext(ScrollAreaContext)

  // Native scrollbars take over on touch devices.
  if (isTouch) return null

  return (
    <ScrollAreaPrimitive.Scrollbar
      ref={ref}
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/scrollbar z-[2] flex touch-none bg-clip-padding p-px transition-opacity duration-hover-out ease-out select-none",
        "data-vertical:h-full data-vertical:w-2",
        "data-horizontal:h-2 data-horizontal:flex-col data-horizontal:px-1",
        VISIBILITY[type],
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 rounded-scrollbar bg-scrollbar-thumb transition-[background-color,scale] duration-hover-out ease-out group-hover/scrollbar:bg-fg-4 data-scrolling:bg-fg-4",
          "data-vertical:active:scale-y-95 data-horizontal:active:scale-x-98",
        )}
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
})

ScrollBar.displayName = "ScrollBar"

export { ScrollArea, ScrollBar }
export type { ScrollAreaProps }
