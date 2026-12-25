import type { IconSvgElement } from "@hugeicons/react"
import { createElement } from "react"

/**
 * Render a Hugeicons free glyph's paths, matching `components/icons/icon.tsx`:
 * 24x24 grid, currentColor, stroke-width 2. Used where a status/priority glyph
 * needs extra marks (e.g. the progress fill) inside the same viewBox.
 */
export function GlyphPaths({ icon }: { icon: IconSvgElement }) {
  return (
    <>
      {icon.map(([tag, attrs], index) =>
        createElement(tag, {
          ...attrs,
          key: index,
          stroke: "currentColor",
          strokeWidth: 2,
        })
      )}
    </>
  )
}
