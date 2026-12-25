/**
 * Local sample image generator — deterministic SVG landscapes.
 *
 * No model and no network: the prompt is hashed into a palette and a set of
 * hill curves, so the same prompt always produces the same picture. Used by
 * the /image slash card and the image-generation theme demo.
 *
 * Visual reference: Kobra's Image Generation card (halftone field forming →
 * image, progress rail, stage label). Rebuilt from the published demo.
 */
import { hashString } from './ai-transform'

interface Palette {
  skyTop: string
  skyBottom: string
  sun: string
  glow: string
  hills: [string, string, string, string]
  haze: string
  accent: string
}

const PALETTES: Palette[] = [
  {
    skyTop: '#24324f',
    skyBottom: '#f0b27a',
    sun: '#ffe3a8',
    glow: '#f7c987',
    hills: ['#6b7a63', '#4c5c4a', '#334336', '#1f2d26'],
    haze: '#f6d7ad',
    accent: '#d9a441',
  },
  {
    skyTop: '#1b2440',
    skyBottom: '#5b6f9e',
    sun: '#dfe8ff',
    glow: '#9fb4e8',
    hills: ['#3d4a6b', '#2d3752', '#222a3e', '#161c2b'],
    haze: '#8ea3cc',
    accent: '#b9c8e8',
  },
  {
    skyTop: '#234a4a',
    skyBottom: '#a9c7a4',
    sun: '#f4f1c8',
    glow: '#d5e0b5',
    hills: ['#5f7f62', '#456a4f', '#2f513c', '#1c3628'],
    haze: '#c5d8b6',
    accent: '#d7b45b',
  },
  {
    skyTop: '#2a3149',
    skyBottom: '#c9a6a0',
    sun: '#ffe1d1',
    glow: '#e7b6a6',
    hills: ['#806a63', '#655049', '#4b3a36', '#312624'],
    haze: '#e1c4b8',
    accent: '#d7a576',
  },
  {
    skyTop: '#2a3f5f',
    skyBottom: '#8fc5d8',
    sun: '#fff3c9',
    glow: '#c8e6e2',
    hills: ['#4f7181', '#3c5c6c', '#2b4757', '#1b3342'],
    haze: '#b9dbe2',
    accent: '#e0c777',
  },
  {
    skyTop: '#3b2f4a',
    skyBottom: '#e2b8a0',
    sun: '#ffe9c4',
    glow: '#e8c3a6',
    hills: ['#7b655c', '#5e4d4a', '#453937', '#2c2525'],
    haze: '#edcdb5',
    accent: '#c28c5a',
  },
]

function pickPalette(prompt: string, seed: number): Palette {
  const p = prompt.toLowerCase()
  if (/sunrise|sunset|warm|golden|dawn|desert|sand/.test(p)) return PALETTES[0]
  if (/night|moon|space|star|dark|evening/.test(p)) return PALETTES[1]
  if (/forest|green|meadow|hill|grass|valley/.test(p)) return PALETTES[2]
  if (/ocean|sea|water|coast|lake|blue/.test(p)) return PALETTES[4]
  return PALETTES[seed % PALETTES.length]
}

function mulberry32(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hillPath(
  random: () => number,
  baseY: number,
  amplitude: number,
  width: number,
  height: number,
): string {
  const points = 5
  const step = width / (points - 1)
  let d = `M0 ${Math.round(baseY)}`
  for (let index = 0; index < points - 1; index++) {
    const x1 = Math.round(step * index + step * 0.4)
    const x2 = Math.round(step * (index + 1) - step * 0.4)
    const y1 = Math.round(baseY - amplitude * (0.4 + random() * 0.8))
    const y2 = Math.round(baseY - amplitude * (0.2 + random() * 0.7))
    d += ` C${x1} ${y1} ${x2} ${y2} ${Math.round(step * (index + 1))} ${Math.round(
      baseY - amplitude * (0.1 + random() * 0.35),
    )}`
  }
  d += ` L${width} ${height} L0 ${height} Z`
  return d
}

/** Raw SVG markup (also handy in tests). */
export function generateImageMarkup(prompt: string, variant = 0): string {
  const seed = hashString(`${prompt.trim().toLowerCase()}::${variant}`)
  const random = mulberry32(seed)
  const palette = pickPalette(prompt, seed)
  const width = 1200
  const height = 800
  const sunX = Math.round(160 + random() * 880)
  const sunY = Math.round(130 + random() * 150)
  const sunR = Math.round(46 + random() * 58)
  const horizon = 330 + Math.round(random() * 90)

  const layers = 4
  const hills = Array.from({ length: layers }, (_, index) => {
    const base = horizon + index * 95 + Math.round(random() * 40)
    const amplitude = 210 - index * 32
    return `<path d="${hillPath(random, base, amplitude, width, height)}" fill="${
      palette.hills[index]
    }" opacity="${(0.92 + index * 0.02).toFixed(2)}"/>`
  })

  const grass = Array.from({ length: 26 }, () => {
    const x = Math.round(random() * width)
    const y = Math.round(height - 20 - random() * 150)
    const h = Math.round(10 + random() * 26)
    const lean = Math.round(-6 + random() * 12)
    return `<path d="M${x} ${y} q${lean} ${-h / 2} ${lean * 1.6} ${-h}" stroke="${
      palette.accent
    }" stroke-width="2" fill="none" opacity="0.45"/>`
  }).join('')

  const uid = seed.toString(36)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
<defs>
<linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${palette.skyTop}"/>
<stop offset="0.62" stop-color="${palette.skyBottom}"/>
<stop offset="1" stop-color="${palette.haze}"/>
</linearGradient>
<radialGradient id="glow${uid}" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="${palette.glow}" stop-opacity="0.85"/>
<stop offset="0.55" stop-color="${palette.glow}" stop-opacity="0.22"/>
<stop offset="1" stop-color="${palette.glow}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="haze${uid}" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${palette.haze}" stop-opacity="0.65"/>
<stop offset="1" stop-color="${palette.haze}" stop-opacity="0"/>
</linearGradient>
<filter id="grain${uid}" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>
<feColorMatrix type="saturate" values="0"/>
<feComponentTransfer><feFuncA type="linear" slope="0.055"/></feComponentTransfer>
</filter>
</defs>
<rect width="${width}" height="${height}" fill="url(#sky${uid})"/>
<circle cx="${sunX}" cy="${sunY}" r="${sunR * 3.4}" fill="url(#glow${uid})"/>
<circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="${palette.sun}" opacity="0.95"/>
<rect y="${horizon - 60}" width="${width}" height="150" fill="url(#haze${uid})"/>
${hills.join('\n')}
${grass}
<rect width="${width}" height="${height}" filter="url(#grain${uid})" opacity="0.5"/>
</svg>`
}

export function generateImageSvg(prompt: string, variant = 0): string {
  const encoded = encodeURIComponent(generateImageMarkup(prompt, variant))
    // Parentheses are legal in a data URI but terminate a markdown image
    // destination, so encode them (and quotes) for round-trip safety.
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
    .replace(/'/g, '%27')
  return `data:image/svg+xml,${encoded}`
}

export const SAMPLE_IMAGE_PROMPT = 'Rolling hills at sunrise, soft and warm'
export const SAMPLE_IMAGE_RESOLUTION = '1200 × 800'
