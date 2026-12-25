/**
 * Static colour data for the theme pages: the Radix scales shown in the
 * colour reference, plus a contrast audit computed from the committed
 * tokens.generated table (light and dark).
 */
import {
  indigo,
  indigoA,
  indigoDark,
  indigoDarkA,
  slate,
  slateA,
  slateDark,
  slateDarkA,
} from '@radix-ui/colors'

import { BASE_COLORS, type BaseColor } from './tokens.generated'

export const RADIX_STEP_ROLES = [
  'app background',
  'subtle background',
  'UI element',
  'hovered element',
  'active / selected',
  'subtle border',
  'element border',
  'strong border',
  'solid',
  'solid hover',
  'low-contrast text',
  'high-contrast text',
] as const

type ThemeName = 'light' | 'dark'

export function grayPalette(theme: ThemeName) {
  return theme === 'light'
    ? { steps: Object.values(slate), alpha: Object.values(slateA) }
    : { steps: Object.values(slateDark), alpha: Object.values(slateDarkA) }
}

export function accentPalette(theme: ThemeName) {
  return theme === 'light'
    ? { steps: Object.values(indigo), alpha: Object.values(indigoA) }
    : { steps: Object.values(indigoDark), alpha: Object.values(indigoDarkA) }
}

type Rgb = { r: number; g: number; b: number }

function srgbToLinear(value: number) {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function linearToSrgb(value: number) {
  const abs = Math.abs(value)
  const encoded =
    abs <= 0.0031308 ? 12.92 * abs : 1.055 * abs ** (1 / 2.4) - 0.055
  return Math.sign(value) * encoded
}

function oklchToRgb({ l, c, h }: BaseColor): Rgb {
  const hr = (h * Math.PI) / 180
  const a = c * Math.cos(hr)
  const b = c * Math.sin(hr)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return {
    r: Math.min(1, Math.max(0, linearToSrgb(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_))),
    g: Math.min(1, Math.max(0, linearToSrgb(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_))),
    b: Math.min(1, Math.max(0, linearToSrgb(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_))),
  }
}

function luminance({ r, g, b }: Rgb) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)
}

function contrast(a: Rgb, b: Rgb) {
  const la = luminance(a)
  const lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

const WHITE = { r: 1, g: 1, b: 1 }

export interface TokenAudit {
  text: { fg1: number; fg2: number; fg3: number; fg4: number; link: number }
  onPrimary: number
  status: { success: number; warning: number; danger: number; info: number }
  syntaxMin: number
  boundaries: {
    ring: number
    field: number
    switchOff: number
    thumbOff: number
    thumbOn: number
    thumbRing: number
  }
  textAa: boolean
  boundariesAa: boolean
}

function audit(theme: ThemeName): TokenAudit {
  const tokens = BASE_COLORS[theme]
  const rgb = (name: string) => oklchToRgb(tokens[name])
  const panel = rgb('--panel')
  const ratio = (name: string) => contrast(panel, rgb(name))
  const round = (value: number) => Math.round(value * 100) / 100
  const text = {
    fg1: round(ratio('--fg-1')),
    fg2: round(ratio('--fg-2')),
    fg3: round(ratio('--fg-3')),
    fg4: round(ratio('--fg-4')),
    link: round(ratio('--link')),
  }
  const onPrimary = round(contrast(rgb('--primary'), WHITE))
  const status = {
    success: round(contrast(rgb('--success'), rgb('--success-foreground'))),
    warning: round(contrast(rgb('--status-in-progress'), rgb('--status-in-progress-foreground'))),
    danger: round(contrast(rgb('--destructive'), rgb('--danger-foreground'))),
    info: round(contrast(rgb('--label-dot'), rgb('--info-foreground'))),
  }
  const raised = rgb('--raised')
  const syntaxMin = round(
    Math.min(
      ...['--syntax-keyword', '--syntax-function', '--syntax-string', '--syntax-plain', '--syntax-comment', '--syntax-number', '--syntax-punctuation', '--syntax-variable', '--syntax-type'].map(
        (name) => contrast(raised, rgb(name))
      )
    )
  )
  const boundaries = {
    ring: round(ratio('--ring')),
    field: round(ratio('--line-block')),
    switchOff: round(ratio('--toggle-off-track')),
    thumbOff: round(contrast(WHITE, rgb('--toggle-off-track'))),
    thumbOn: round(contrast(WHITE, rgb('--primary'))),
    thumbRing: round(contrast(rgb('--thumb-ring'), rgb('--band'))),
  }
  return {
    text,
    onPrimary,
    status,
    syntaxMin,
    boundaries,
    textAa:
      text.fg1 >= 4.5 &&
      text.fg2 >= 4.5 &&
      text.fg3 >= 4.5 &&
      text.fg4 >= 4.5 &&
      text.link >= 4.5 &&
      onPrimary >= 4.5 &&
      syntaxMin >= 4.5 &&
      Object.values(status).every((value) => value >= 4.5),
    boundariesAa:
      boundaries.ring >= 3 &&
      boundaries.switchOff >= 3 &&
      boundaries.thumbOff >= 3 &&
      boundaries.thumbOn >= 3 &&
      boundaries.thumbRing >= 3,
  }
}

export const TOKEN_AUDIT: Record<ThemeName, TokenAudit> = {
  light: audit('light'),
  dark: audit('dark'),
}
