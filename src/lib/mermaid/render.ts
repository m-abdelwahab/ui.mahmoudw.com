import { PeleError, detectType, render } from 'pele'
import type { TextMeasurer } from 'pele'

/**
 * Mermaid rendering through Pele (https://pele.run/api).
 *
 * `render()` is synchronous and works in Node, so MDX fences render to SVG
 * during SSR/build with no layout shift. We always pass the deterministic
 * measurer below: the browser default uses canvas (real font metrics) while
 * Node uses Pele's built-in width table, which would make the server HTML and
 * the hydrated client SVG differ by a few pixels — React would then log a
 * hydration mismatch. One measurer in both environments keeps the markup
 * byte-identical.
 */
export const MERMAID_FONT_SIZE = 13

/**
 * A fixed reference instant for Gantt "today" markers and undated tasks.
 * Using the wall clock would make server and client output differ; diagrams
 * whose tasks carry explicit dates do not use it at all.
 */
export const MERMAID_REFERENCE_NOW = Date.UTC(2026, 0, 1)

const NARROW = /^[ilI1!|.,:;'’`]$/
const WIDE = /^[MW@%&mw]$/

function glyphWidth(char: string, size: number): number {
  if (char === ' ') return 0.28 * size
  if (NARROW.test(char)) return 0.3 * size
  if (WIDE.test(char)) return 0.86 * size
  if (/[A-Z0-9]/.test(char)) return 0.62 * size
  return 0.53 * size
}

/**
 * Deterministic label measurer (Pele `TextMeasurer`). `style` is a bitfield:
 * bold = 1, italic = 2, monospace = 4. Slightly generous for sans text so
 * labels never overrun their measured node.
 */
export const mermaidMeasurer: TextMeasurer = {
  width(text, size, style) {
    if (style & 4) return text.length * 0.6 * size
    let width = 0
    for (const char of text) width += glyphWidth(char, size)
    return width * (style & 1 ? 1.06 : 1)
  },
}

export type MermaidRender =
  | {
      status: 'ok'
      svg: string
      width: number
      height: number
      /** Pele's type name, e.g. `flowchart` or `gitGraph`. */
      type: string
    }
  | { status: 'empty' }
  | {
      status: 'error'
      /** The parser message. Pele includes the offending source line. */
      message: string
      line: number
      column: number
      type: string | null
    }

export interface RenderMermaidOptions {
  /** Unique SVG id prefix (letters, digits, `-`, `_`). */
  idPrefix?: string
  fontSize?: number
  /** Available width; lets Pele adapt wide layouts. */
  maxWidth?: number
}

export function renderMermaid(
  code: string,
  options: RenderMermaidOptions = {}
): MermaidRender {
  if (!code.trim()) return { status: 'empty' }

  try {
    const result = render(code, {
      idPrefix: options.idPrefix,
      fontSize: options.fontSize ?? MERMAID_FONT_SIZE,
      measurer: mermaidMeasurer,
      now: MERMAID_REFERENCE_NOW,
      maxWidth: options.maxWidth,
    })
    return {
      status: 'ok',
      svg: result.svg,
      width: result.width,
      height: result.height,
      type: result.type,
    }
  } catch (error) {
    if (error instanceof PeleError) {
      return {
        status: 'error',
        message: error.message,
        line: error.line,
        column: error.column,
        type: error.type ?? detectType(code),
      }
    }
    return {
      status: 'error',
      message: error instanceof Error ? error.message : 'Could not render diagram',
      line: 0,
      column: 0,
      type: detectType(code),
    }
  }
}

/** True when a fence language selects the Mermaid renderer (`mermaid`, `mmd`). */
export function isMermaidLanguage(language: string | undefined | null): boolean {
  return language === 'mermaid' || language === 'mmd'
}
