/**
 * Pele theme bridge (https://pele.run/theming).
 *
 * Pele paints diagrams with CSS custom properties (`--pele-*`) read from the
 * root `<svg>` or any ancestor. Mapping them onto our role tokens means a
 * diagram follows the design system live — the values below are `var(--token)`
 * references, not resolved colours, so swapping the tokens re-paints the SVG
 * without re-rendering it.
 *
 * Every variable Pele documents is mapped. The one exception is
 * `--pele-fg-on-light` / `--pele-fg-on-dark`: those describe text on a fixed
 * light or dark fill set in the diagram source, so they must stay
 * theme-independent (Pele's defaults are the right values).
 */
export const PELE_TOKEN_MAP = {
  bg: '--raised',
  fg: '--fg-1',
  muted: '--fg-3',
  // The graph draws edges at text weight; there is no --line-strong token in the
  // unified scale, so use it when it arrives and fall back to fg-3.
  line: '--line-strong, --fg-3',
  surface: '--control',
  'surface-alt': '--control-hover',
  border: '--line-chip',
  accent: '--primary',
  critical: '--destructive',
  error: '--destructive',
  font: '--font-sans',
  'font-mono': '--font-mono',
  radius: '--radius-sm',
  'series-1': '--chart-1',
  'series-2': '--chart-2',
  'series-3': '--chart-3',
  'series-4': '--chart-4',
  'series-5': '--chart-5',
  'series-6': '--chart-6',
  'series-7': '--chart-7',
  'series-8': '--chart-8',
} as const

export type PeleVariable = keyof typeof PELE_TOKEN_MAP

/** `var(A)` or `var(A, var(B))` — nested fallbacks stay valid CSS. */
function toVarList(value: string): string {
  const [first, ...rest] = value.split(',').map((token) => token.trim())
  return `var(${first}${rest.map((token) => `, var(${token})`).join('')})`
}

/** `{ '--pele-bg': 'var(--raised)', … }` for a React `style` prop. */
export const peleThemeStyle: Record<string, string> = Object.fromEntries(
  Object.entries(PELE_TOKEN_MAP).map(([name, value]) => [
    `--pele-${name}`,
    toVarList(value),
  ]),
)

/**
 * Diagram weight tokens. `--pele-*` weights take a font-weight keyword; ours
 * run 450 (body) / 500 (labels) / 600 (headings), so titles, heads and bold
 * runs use our 600.
 */
export const PELE_WEIGHT_STYLE: Record<string, string> = {
  '--pele-title-weight': '600',
  '--pele-heading-weight': '600',
  '--pele-bold-weight': '600',
}

export const peleStyle: Record<string, string> = {
  ...peleThemeStyle,
  ...PELE_WEIGHT_STYLE,
}
