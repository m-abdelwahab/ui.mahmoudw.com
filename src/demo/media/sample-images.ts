/**
 * Local sample photos for the media components.
 *
 * Every image is a deterministic SVG data URI: no network requests, no
 * external assets, identical in light and dark. The "photos" are abstract
 * compositions in the same spirit as the reference gallery (architecture,
 * landscape, interior); the demo labels them as sample images.
 */

export interface SampleImage {
  id: string
  src: string
  alt: string
  width: number
  height: number
  caption: string
  credit: string
}

function svg(width: number, height: number, body: string): string {
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`
}

function grain(id: string): string {
  return `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.05"/></feComponentTransfer></filter>`
}

const curvedWall = svg(
  1200,
  1600,
  `<defs>
    <linearGradient id="cw-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9c6d2"/><stop offset="0.55" stop-color="#d9d4c9"/><stop offset="1" stop-color="#efe7d8"/>
    </linearGradient>
    <linearGradient id="cw-wall" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e8dcc9"/><stop offset="0.45" stop-color="#f6ecdc"/><stop offset="1" stop-color="#ddcfb9"/>
    </linearGradient>
    <linearGradient id="cw-pool" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9d5d3"/><stop offset="1" stop-color="#eef1eb"/>
    </linearGradient>
    ${grain("cw-grain")}
  </defs>
  <rect width="1200" height="1600" fill="url(#cw-sky)"/>
  <path d="M0 980 Q300 900 620 940 T1200 900 V1600 H0Z" fill="url(#cw-wall)"/>
  <path d="M0 1160 Q260 1100 520 1150 T1200 1110 V1600 H0Z" fill="url(#cw-pool)"/>
  <path d="M0 980 Q300 900 620 940 T1200 900" fill="none" stroke="#cdbda4" stroke-width="2" opacity="0.6"/>
  <path d="M120 1600 Q180 1360 260 1240 Q300 1190 340 1240 Q420 1360 470 1600Z" fill="#e7dccb" opacity="0.7"/>
  <path d="M170 1600 Q210 1420 270 1320 Q300 1280 330 1320 Q390 1420 425 1600Z" fill="#cfd9d4" opacity="0.55"/>
  <g fill="#2d2b28">
    <circle cx="640" cy="1110" r="9"/>
    <path d="M632 1118 h16 l5 58 h-26Z"/>
    <path d="M630 1176 l-4 58 h12 l4-40 4 40h12l-4-58Z"/>
  </g>
  <g stroke="#5d564c" stroke-width="3" fill="none" opacity="0.75">
    <path d="M860 1100 q10-70 30-110 M890 990 q-24-14-40-8 M890 990 q26-20 44-12 M890 990 q6-32 0-52"/>
  </g>
  <rect width="1200" height="1600" filter="url(#cw-grain)" opacity="0.5"/>
  <rect width="1200" height="1600" fill="#f4ead8" opacity="0.06"/>`,
)

const lonePalm = svg(
  1600,
  1067,
  `<defs>
    <linearGradient id="lp-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c8d3d8"/><stop offset="0.6" stop-color="#e9e3d5"/><stop offset="1" stop-color="#f3eee2"/>
    </linearGradient>
    <linearGradient id="lp-dune" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e4d7bf"/><stop offset="1" stop-color="#c9b596"/>
    </linearGradient>
    ${grain("lp-grain")}
  </defs>
  <rect width="1600" height="1067" fill="url(#lp-sky)"/>
  <path d="M0 760 Q340 690 720 710 T1600 700 V1067 H0Z" fill="#d8cbb2"/>
  <path d="M0 860 Q420 800 860 830 T1600 800 V1067 H0Z" fill="url(#lp-dune)"/>
  <path d="M1290 500 q-60 20 -120 8 M1290 500 q-20-50 -50-70 M1290 500 q40-44 84-48 M1290 500 q54 2 84 36" fill="none" stroke="#4d4a3e" stroke-width="9" stroke-linecap="round"/>
  <path d="M1290 500 q-12 150 10 300" fill="none" stroke="#5c5140" stroke-width="13" stroke-linecap="round"/>
  <rect width="1600" height="1067" filter="url(#lp-grain)" opacity="0.5"/>`,
)

const quietStair = svg(
  1200,
  1500,
  `<defs>
    <linearGradient id="qs-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#efe5d5"/><stop offset="0.55" stop-color="#e6d8c4"/><stop offset="1" stop-color="#d9c7ae"/>
    </linearGradient>
    <linearGradient id="qs-stair" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fbf7ee"/><stop offset="1" stop-color="#dfd3bf"/>
    </linearGradient>
    ${grain("qs-grain")}
  </defs>
  <rect width="1200" height="1500" fill="url(#qs-wall)"/>
  <path d="M0 1500 V1080 H220 V930 H430 V790 H620 V660 H800 V540 H960 V420 H1200 V1500Z" fill="#c9b99f" opacity="0.45"/>
  <g fill="url(#qs-stair)">
    <path d="M0 1500 V1120 H260 V970 H480 V820 H680 V690 H860 V570 H1010 V450 H1200 V1500Z"/>
  </g>
  <g fill="#b9a78d" opacity="0.5">
    <path d="M260 1120 V970 H480 V820 H680"></path>
  </g>
  <g fill="#fffdf7" opacity="0.35">
    <path d="M0 1120 H260 V970 H480 V820 H680 V690 H860 V570 H1010 V450 H1200 V420 H950 V540 H770 V660 H570 V790 H370 V930 H150 V1080 H0Z"/>
  </g>
  <path d="M930 470 h120 v-90 c0-30-30-50-60-50s-60 20-60 50Z" fill="#e9ddc8"/>
  <g stroke="#7f8a6e" stroke-width="4" fill="none">
    <path d="M990 330 q-4-70 -30-104 M990 330 q26-58 66-72 M990 330 q-58-18-84-50"/>
  </g>
  <rect width="1200" height="1500" filter="url(#qs-grain)" opacity="0.45"/>`,
)

const whiteBlock = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="wb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fb4d0"/><stop offset="1" stop-color="#d6e3e6"/>
    </linearGradient>
    <linearGradient id="wb-front" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f7f5ef"/><stop offset="1" stop-color="#e5e0d5"/>
    </linearGradient>
    ${grain("wb-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#wb-sky)"/>
  <path d="M0 760 H1600 V1000 H0Z" fill="#d4cbbc"/>
  <path d="M120 760 L360 440 H900 L1120 760Z" fill="url(#wb-front)"/>
  <path d="M900 440 L1120 760 H1360 L1080 360Z" fill="#d8d2c5"/>
  <path d="M360 440 L120 760 H300 L520 470Z" fill="#cfc8ba"/>
  <g fill="#9aa9ad">
    <rect x="470" y="520" width="120" height="150" rx="6"/>
    <rect x="660" y="520" width="120" height="150" rx="6"/>
    <rect x="470" y="700" width="310" height="60" rx="4" opacity="0.55"/>
  </g>
  <path d="M1120 760 L1360 760 L1280 900 L1040 900Z" fill="#c3baa9"/>
  <rect width="1600" height="1000" filter="url(#wb-grain)" opacity="0.4"/>`,
)

const lampAndBooks = svg(
  1200,
  1200,
  `<defs>
    <linearGradient id="lb-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d8c8b1"/><stop offset="1" stop-color="#bda88d"/>
    </linearGradient>
    <linearGradient id="lb-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a5a3a"/><stop offset="0.5" stop-color="#a97048"/><stop offset="1" stop-color="#74482d"/>
    </linearGradient>
    <radialGradient id="lb-glow" cx="0.5" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#fff2ce" stop-opacity="0.85"/><stop offset="1" stop-color="#fff2ce" stop-opacity="0"/>
    </radialGradient>
    ${grain("lb-grain")}
  </defs>
  <rect width="1200" height="1200" fill="url(#lb-wall)"/>
  <rect x="120" y="760" width="960" height="240" rx="8" fill="url(#lb-wood)"/>
  <rect x="160" y="860" width="880" height="8" fill="#5d3823" opacity="0.4"/>
  <g>
    <rect x="220" y="700" width="26" height="60" fill="#3d4b45"/>
    <rect x="252" y="680" width="22" height="80" fill="#7b4238"/>
    <rect x="280" y="710" width="30" height="50" fill="#c8b189"/>
  </g>
  <g>
    <path d="M760 760 V620 h10 v-40 c0-14 12-24 26-24h40 c14 0 26 10 26 24v40h10v140Z" fill="#e7ddc9"/>
    <path d="M786 620 h80" stroke="#c9bda6" stroke-width="4"/>
    <path d="M826 556 v-60" stroke="#4b443b" stroke-width="8"/>
    <circle cx="826" cy="620" r="150" fill="url(#lb-glow)" opacity="0.55"/>
  </g>
  <path d="M520 760 q-8-60 10-104 q10-26 30-26 t30 26 q18 44 10 104Z" fill="#d8cdb8"/>
  <g stroke="#6f7460" stroke-width="5" fill="none">
    <path d="M568 630 q-30-60 -66-84 M568 630 q34-56 74-66 M568 630 q-2-60 10-92"/>
  </g>
  <rect width="1200" height="1200" filter="url(#lb-grain)" opacity="0.45"/>`,
)

const loneCloud = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="lc-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b6c5c6"/><stop offset="1" stop-color="#e9e9df"/>
    </linearGradient>
    <linearGradient id="lc-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7e9a8b"/><stop offset="1" stop-color="#46695f"/>
    </linearGradient>
    ${grain("lc-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#lc-sky)"/>
  <path d="M0 540 L220 430 L390 500 L560 380 L760 520 L980 420 L1200 500 L1420 390 L1600 470 V660 H0Z" fill="#aebcb6"/>
  <path d="M0 620 L260 520 L470 590 L720 500 L980 600 L1250 520 L1600 590 V720 H0Z" fill="#8ca39a"/>
  <rect y="660" width="1600" height="340" fill="url(#lc-water)"/>
  <g fill="#ffffff" opacity="0.9">
    <ellipse cx="820" cy="320" rx="170" ry="52"/>
    <ellipse cx="700" cy="340" rx="90" ry="36"/>
    <ellipse cx="950" cy="338" rx="100" ry="34"/>
  </g>
  <g stroke="#dfe7df" stroke-width="2" opacity="0.5">
    <path d="M0 760 H1600 M0 830 H1600 M0 900 H1600"/>
  </g>
  <rect width="1600" height="1000" filter="url(#lc-grain)" opacity="0.4"/>`,
)

const roundWindow = svg(
  1200,
  1500,
  `<defs>
    <linearGradient id="rw-wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#efe6d6"/><stop offset="1" stop-color="#cfc0a9"/>
    </linearGradient>
    <linearGradient id="rw-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fb8c8"/><stop offset="1" stop-color="#e4e7df"/>
    </linearGradient>
    <radialGradient id="rw-light" cx="0.62" cy="0.42" r="0.5">
      <stop offset="0" stop-color="#fff8e6" stop-opacity="0.9"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/>
    </radialGradient>
    ${grain("rw-grain")}
  </defs>
  <rect width="1200" height="1500" fill="url(#rw-wall)"/>
  <circle cx="740" cy="560" r="270" fill="#b8a88e"/>
  <circle cx="740" cy="560" r="236" fill="url(#rw-sky)"/>
  <ellipse cx="720" cy="500" rx="150" ry="48" fill="#f4f1e8" opacity="0.85"/>
  <rect width="1200" height="1500" fill="url(#rw-light)"/>
  <path d="M420 1500 L660 760 H880 L1030 1500Z" fill="#f7eeda" opacity="0.55"/>
  <rect width="1200" height="1500" filter="url(#rw-grain)" opacity="0.45"/>`,
)

const afternoonShadow = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="as-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfcac2"/><stop offset="1" stop-color="#b8b2a9"/>
    </linearGradient>
    <linearGradient id="as-sofa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d8179"/><stop offset="1" stop-color="#5e635d"/>
    </linearGradient>
    ${grain("as-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#as-wall)"/>
  <path d="M0 760 H1600 V1000 H0Z" fill="#a49d92"/>
  <path d="M0 0 H700 V900 L0 1000Z" fill="#f0e3c9" opacity="0.22"/>
  <g>
    <rect x="250" y="650" width="620" height="170" rx="24" fill="url(#as-sofa)"/>
    <rect x="300" y="590" width="520" height="100" rx="22" fill="#8e938a"/>
    <rect x="230" y="690" width="90" height="130" rx="20" fill="#6c716a"/>
    <rect x="800" y="690" width="90" height="130" rx="20" fill="#6c716a"/>
  </g>
  <ellipse cx="1180" cy="780" rx="230" ry="46" fill="#5e574d" opacity="0.35"/>
  <rect x="1120" y="700" width="120" height="18" rx="9" fill="#4c4741"/>
  <rect x="1160" y="718" width="30" height="120" fill="#4c4741"/>
  <path d="M900 0 L1250 0 L980 700 L780 700Z" fill="#fff7e2" opacity="0.16"/>
  <rect width="1600" height="1000" filter="url(#as-grain)" opacity="0.45"/>`,
)

const goldenHills = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8cfa8"/><stop offset="0.6" stop-color="#f4dfbd"/><stop offset="1" stop-color="#f8ead0"/>
    </linearGradient>
    <linearGradient id="gh-h1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b98d52"/><stop offset="1" stop-color="#8a6536"/>
    </linearGradient>
    <linearGradient id="gh-h2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d5a967"/><stop offset="1" stop-color="#b2854a"/>
    </linearGradient>
    ${grain("gh-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#gh-sky)"/>
  <circle cx="1180" cy="330" r="84" fill="#fff5da" opacity="0.9"/>
  <path d="M0 620 Q300 470 620 560 T1600 520 V1000 H0Z" fill="url(#gh-h2)"/>
  <path d="M0 760 Q340 620 700 700 T1600 680 V1000 H0Z" fill="url(#gh-h1)"/>
  <path d="M0 880 Q400 780 820 840 T1600 820 V1000 H0Z" fill="#6f4e2a" opacity="0.85"/>
  <g stroke="#e8c78d" stroke-width="2" opacity="0.4">
    <path d="M120 860 q260 40 620 0 M180 920 q300 30 700-10"/>
  </g>
  <rect width="1600" height="1000" filter="url(#gh-grain)" opacity="0.4"/>`,
)

const lakeAtDusk = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="ld-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6d7f92"/><stop offset="0.55" stop-color="#c9a794"/><stop offset="1" stop-color="#e7c9a9"/>
    </linearGradient>
    <linearGradient id="ld-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7c8b8b"/><stop offset="1" stop-color="#3f5152"/>
    </linearGradient>
    ${grain("ld-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#ld-sky)"/>
  <path d="M0 560 Q220 520 380 540 T760 530 T1160 545 T1600 525 V620 H0Z" fill="#4a5550"/>
  <rect y="590" width="1600" height="410" fill="url(#ld-water)"/>
  <g fill="#3a4744">
    <path d="M220 590 l14-150 12 150Z"/><path d="M300 590 l10-110 10 110Z"/>
    <path d="M1320 590 l12-130 12 130Z"/><path d="M1390 590 l9-90 9 90Z"/>
  </g>
  <g stroke="#e6c6a4" stroke-width="3" opacity="0.4">
    <path d="M0 660 H1600 M0 720 H1600 M0 800 H1600 M0 900 H1600"/>
  </g>
  <rect width="1600" height="1000" filter="url(#ld-grain)" opacity="0.45"/>`,
)

const dune = svg(
  1200,
  800,
  `<defs>
    <linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfe3e1"/><stop offset="1" stop-color="#f1ede4"/>
    </linearGradient>
    <linearGradient id="dn-sand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8c7358"/><stop offset="1" stop-color="#5e4a37"/>
    </linearGradient>
    ${grain("dn-grain")}
  </defs>
  <rect width="1200" height="800" fill="url(#dn-sky)"/>
  <path d="M0 500 Q260 360 560 450 T1200 420 V800 H0Z" fill="#75604a"/>
  <path d="M0 640 Q320 500 700 590 T1200 560 V800 H0Z" fill="url(#dn-sand)"/>
  <path d="M0 720 Q420 630 820 690 T1200 670 V800 H0Z" fill="#4a392b"/>
  <rect width="1200" height="800" filter="url(#dn-grain)" opacity="0.45"/>`,
)

const foldedRoof = svg(
  1600,
  1000,
  `<defs>
    <linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a9c1d2"/><stop offset="1" stop-color="#e6ece9"/>
    </linearGradient>
    <linearGradient id="fr-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ece9e2"/><stop offset="1" stop-color="#a8a8a4"/>
    </linearGradient>
    ${grain("fr-grain")}
  </defs>
  <rect width="1600" height="1000" fill="url(#fr-sky)"/>
  <path d="M0 780 L220 560 L380 780Z" fill="#d5d2ca"/>
  <path d="M340 780 L540 470 L760 780Z" fill="url(#fr-metal)"/>
  <path d="M700 780 L920 520 L1120 780Z" fill="#c7c4bd"/>
  <path d="M1080 780 L1280 590 L1500 780Z" fill="#bab8b1"/>
  <rect y="780" width="1600" height="220" fill="#b3aea5"/>
  <rect width="1600" height="1000" filter="url(#fr-grain)" opacity="0.4"/>`,
)

export const sampleImages: SampleImage[] = [
  {
    id: 'curved-wall',
    src: curvedWall,
    alt: 'A figure in black before a curved white wall, mirrored in a shallow pool',
    width: 1200,
    height: 1600,
    caption: 'Curved wall at noon',
    credit: 'Sample photo',
  },
  {
    id: 'lone-palm',
    src: lonePalm,
    alt: 'A single palm leaning out over a pale dune at the edge of the sea',
    width: 1600,
    height: 1067,
    caption: 'Lone palm',
    credit: 'Sample photo',
  },
  {
    id: 'quiet-stair',
    src: quietStair,
    alt: 'A white stair rising between plaster walls to a landing with a vase',
    width: 1200,
    height: 1500,
    caption: 'Quiet stair',
    credit: 'Sample photo',
  },
  {
    id: 'white-block',
    src: whiteBlock,
    alt: 'An angular white concrete building under a clear blue sky',
    width: 1600,
    height: 1000,
    caption: 'White block',
    credit: 'Sample photo',
  },
  {
    id: 'lamp-and-books',
    src: lampAndBooks,
    alt: 'A ceramic lamp, a stack of books and a small vase on a wooden sideboard',
    width: 1200,
    height: 1200,
    caption: 'Lamp and books',
    credit: 'Sample photo',
  },
  {
    id: 'lone-cloud',
    src: loneCloud,
    alt: 'A single cloud over still green water and pale mountains',
    width: 1600,
    height: 1000,
    caption: 'Lone cloud',
    credit: 'Sample photo',
  },
  {
    id: 'round-window',
    src: roundWindow,
    alt: 'A round window high in a sunlit wall, with a cloud behind it',
    width: 1200,
    height: 1500,
    caption: 'Round window',
    credit: 'Sample photo',
  },
  {
    id: 'afternoon-shadow',
    src: afternoonShadow,
    alt: 'Window light falling across a gray wall above a sofa and a round table',
    width: 1600,
    height: 1000,
    caption: 'Afternoon shadow',
    credit: 'Sample photo',
  },
  {
    id: 'golden-hills',
    src: goldenHills,
    alt: 'Grassy hills catching the last of the light',
    width: 1600,
    height: 1000,
    caption: 'Golden hills',
    credit: 'Sample photo',
  },
  {
    id: 'lake-at-dusk',
    src: lakeAtDusk,
    alt: 'A line of trees reflected in a still lake at dusk',
    width: 1600,
    height: 1000,
    caption: 'Lake at dusk',
    credit: 'Sample photo',
  },
  {
    id: 'dune',
    src: dune,
    alt: 'A dark sand dune under a white sky',
    width: 1200,
    height: 800,
    caption: 'Dune',
    credit: 'Sample photo',
  },
  {
    id: 'folded-roof',
    src: foldedRoof,
    alt: 'Folded metal roof peaks against a pale blue sky',
    width: 1600,
    height: 1000,
    caption: 'Folded roof',
    credit: 'Sample photo',
  },
]

export const sampleGallery = sampleImages.slice(0, 9)
