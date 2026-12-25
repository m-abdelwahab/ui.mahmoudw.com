/**
 * Sample posts for the tweet-card demo. Fixed, local data — the card never
 * calls X or any network. Artwork is inline SVG encoded as a data URL so the
 * demo works offline.
 */
import type { TweetPost } from '#/components/ui/tweet-card'

function art(width: number, height: number, body: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="#e9eaec"/>${body}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const CHART = art(
  640,
  360,
  `<rect x="0" y="0" width="640" height="44" fill="#f7f8f9"/>
  <rect x="16" y="14" width="16" height="16" rx="4" fill="#2b2d31"/>
  <rect x="42" y="17" width="92" height="8" rx="3" fill="#43464b"/>
  <rect x="476" y="12" width="64" height="20" rx="6" fill="#d6d8db"/>
  <rect x="552" y="12" width="72" height="20" rx="6" fill="#2b2d31"/>
  <rect x="0" y="44" width="168" height="316" fill="#f2f3f4"/>
  <rect x="14" y="66" width="120" height="9" rx="3" fill="#9a9ea5"/>
  <rect x="14" y="90" width="96" height="9" rx="3" fill="#c3c6ca"/>
  <rect x="14" y="114" width="108" height="9" rx="3" fill="#c3c6ca"/>
  <rect x="14" y="138" width="84" height="9" rx="3" fill="#c3c6ca"/>
  <rect x="196" y="72" width="180" height="13" rx="4" fill="#2b2d31"/>
  <rect x="196" y="96" width="250" height="8" rx="3" fill="#a3a7ad"/>
  <rect x="196" y="150" width="396" height="168" rx="10" fill="#fbfbfc" stroke="#d6d8db"/>
  <path d="M226 292 L268 258 L310 270 L352 226 L394 238 L436 198 L478 212 L520 178 L562 190" fill="none" stroke="#2b2d31" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M226 292 L268 258 L310 270 L352 226 L394 238 L436 198 L478 212 L520 178 L562 190 L562 296 L226 296 Z" fill="#2b2d31" opacity="0.08"/>
  <circle cx="436" cy="198" r="4.5" fill="#2b2d31"/>
  <circle cx="562" cy="190" r="4.5" fill="#2b2d31"/>
  <rect x="196" y="334" width="60" height="7" rx="3" fill="#b6b9be"/>
  <rect x="268" y="334" width="44" height="7" rx="3" fill="#d0d2d5"/>
  <rect x="324" y="334" width="52" height="7" rx="3" fill="#d0d2d5"/>`
)

const STUDIO = art(
  480,
  480,
  `<rect width="480" height="480" fill="#dfe1e4"/>
  <rect x="56" y="120" width="240" height="164" rx="8" fill="#f4f5f6" stroke="#c4c7cb"/>
  <rect x="80" y="146" width="132" height="10" rx="4" fill="#3a3d42"/>
  <rect x="80" y="168" width="190" height="8" rx="3" fill="#b0b4b9"/>
  <rect x="80" y="184" width="164" height="8" rx="3" fill="#b0b4b9"/>
  <rect x="80" y="216" width="88" height="26" rx="6" fill="#2b2d31"/>
  <rect x="330" y="88" width="96" height="96" rx="8" fill="#f4f5f6" stroke="#c4c7cb"/>
  <circle cx="378" cy="136" r="24" fill="#2b2d31" opacity="0.12"/>
  <path d="M366 148 L378 118 L390 148 Z" fill="#2b2d31" opacity="0.55"/>
  <rect x="96" y="332" width="288" height="14" rx="5" fill="#c4c7cb"/>
  <rect x="96" y="358" width="208" height="10" rx="4" fill="#cdd0d3"/>`
)

const PALETTE = art(
  480,
  480,
  `<rect width="480" height="480" fill="#eef0f2"/>
  <rect x="52" y="64" width="376" height="70" rx="10" fill="#141519"/>
  <rect x="72" y="88" width="128" height="22" rx="6" fill="#f2f3f5"/>
  <rect x="52" y="150" width="118" height="118" rx="10" fill="#2b2d31"/>
  <rect x="182" y="150" width="118" height="118" rx="10" fill="#6b6f76"/>
  <rect x="312" y="150" width="118" height="118" rx="10" fill="#c3c6ca"/>
  <rect x="52" y="284" width="118" height="56" rx="8" fill="#ffffff" stroke="#d6d8db"/>
  <rect x="182" y="284" width="248" height="56" rx="8" fill="#f7f8f9" stroke="#d6d8db"/>
  <rect x="68" y="304" width="86" height="8" rx="3" fill="#9a9ea5"/>
  <rect x="198" y="304" width="160" height="8" rx="3" fill="#9a9ea5"/>
  <rect x="52" y="368" width="376" height="56" rx="8" fill="#ffffff" stroke="#d6d8db"/>
  <circle cx="82" cy="396" r="12" fill="#2b2d31"/>
  <rect x="104" y="386" width="148" height="9" rx="3" fill="#2b2d31"/>
  <rect x="104" y="402" width="96" height="7" rx="3" fill="#b6b9be"/>`
)

export const MAHMOUD_TWEETS: TweetPost[] = [
  {
    id: '1994130876041183220',
    author: {
      name: 'Mahmoud Learns',
      handle: 'mahmoudlearns',
      verified: true,
    },
    text: 'Small weekend ship: the design system now audits edges as well as colour. One pass, 64 components, every radius from a token — no pills, no stray greys.\n\nWrite-up: https://mahmoudw.com/design — thanks @northbeamcloud for the #designsystems nudge.',
    createdAt: '2026-11-28T09:41:00Z',
    metrics: { replies: 24, reposts: 118, likes: 1204, views: 84200 },
    media: [
      {
        src: CHART,
        alt: 'Theme lab coverage chart trending up across the audit week',
        wide: true,
      },
    ],
    quote: {
      author: {
        name: 'Northbeam Cloud',
        handle: 'northbeamcloud',
        verified: true,
      },
      text: 'The sponsorship series is live, and the design pass made it feel like one product. Proud to back it.',
      createdAt: '2026-11-28T08:10:00Z',
    },
  },
  {
    id: '1993021451190284477',
    author: {
      name: 'Mahmoud Learns',
      handle: 'mahmoudlearns',
      verified: true,
    },
    text: '48 hours at the residency. Notes on type, spacing, and why the best interface is the one you stop noticing. #design',
    createdAt: '2026-11-27T18:05:00Z',
    metrics: { replies: 12, reposts: 46, likes: 389, views: 21000 },
    media: [
      { src: STUDIO, alt: 'Desk with a wireframe sheet and a small framed print' },
      { src: PALETTE, alt: 'Neutral palette swatches on a light surface' },
    ],
  },
]
