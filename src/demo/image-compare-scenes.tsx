import * as React from "react"

/**
 * Two local, deterministic sample "photographs" for the image-compare demos.
 * Both are the same composition so the reveal lines up; the graded copy warms
 * the light and adds depth. No network images, no external assets.
 */

function useSceneId() {
  return React.useId().replace(/[^a-zA-Z0-9]/g, "")
}

export function RidgeBefore() {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Sample photo, raw capture: flat grey mountains over a muted lake"
      className="size-full"
    >
      <rect width="800" height="600" fill="#b9bec4" />
      <rect y="330" width="800" height="270" fill="#8f979e" />
      <circle cx="590" cy="150" r="44" fill="#d6d9dc" />
      <polygon points="0,340 150,170 300,340" fill="#7d858c" />
      <polygon points="180,350 380,120 580,350" fill="#6f777e" />
      <polygon points="430,350 640,190 800,350" fill="#7a8289" />
      <rect y="350" width="800" height="250" fill="#7c858d" />
      <rect y="470" width="800" height="130" fill="#68727a" />
      <polygon points="180,600 380,350 580,600" fill="#717b83" opacity="0.55" />
      <polygon points="0,470 800,470 800,478 0,478" fill="#9aa2a8" opacity="0.6" />
    </svg>
  )
}

export function RidgeAfter() {
  const id = useSceneId()
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Sample photo, final grade: warm sunrise light over layered mountains and a still lake"
      className="size-full"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27364d" />
          <stop offset="0.45" stopColor="#8c5f63" />
          <stop offset="0.75" stopColor="#e39a68" />
          <stop offset="1" stopColor="#f6c98d" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4cf" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffd38a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffb36b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b6f6b" />
          <stop offset="0.55" stopColor="#415265" />
          <stop offset="1" stopColor="#1d2a38" />
        </linearGradient>
        <linearGradient id={`${id}-near`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f3b48" />
          <stop offset="1" stopColor="#151d27" />
        </linearGradient>
      </defs>

      <rect width="800" height="340" fill={`url(#${id}-sky)`} />
      <ellipse cx="590" cy="168" rx="190" ry="140" fill={`url(#${id}-sun)`} />
      <circle cx="590" cy="150" r="42" fill="#ffe6b0" />

      <polygon points="0,340 150,170 300,340" fill="#6f5560" />
      <polygon points="180,350 380,120 580,350" fill="#574956" />
      <polygon points="430,350 640,190 800,350" fill="#6d4f57" />
      <polygon points="150,170 190,205 120,250" fill="#a27574" opacity="0.55" />
      <polygon points="380,120 430,170 330,230" fill="#b1817a" opacity="0.5" />

      <rect y="350" width="800" height="250" fill={`url(#${id}-water)`} />
      <polygon points="180,600 380,350 580,600" fill="#6d5c63" opacity="0.4" />
      <rect x="420" y="360" width="120" height="3" fill="#ffcf92" opacity="0.55" />
      <rect x="452" y="376" width="86" height="2" fill="#ffcf92" opacity="0.4" />
      <rect x="400" y="394" width="140" height="2" fill="#ffcf92" opacity="0.3" />
      <rect x="470" y="414" width="60" height="2" fill="#ffcf92" opacity="0.22" />
      <rect y="470" width="800" height="130" fill={`url(#${id}-near)`} />
      <rect y="470" width="800" height="1.5" fill="#d9a677" opacity="0.35" />
    </svg>
  )
}
