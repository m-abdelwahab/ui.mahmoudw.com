# Spell UI — Tweet card (source study)

Source: https://spell.sh/docs/tweet · https://github.com/xxtomm/spell-ui/blob/main/registry/spell-ui/tweet.tsx
Author: Spell UI (xxtomm) · Licence: MIT (repo LICENSE, 2025 Spell UI).
Adapted: anatomy and states rebuilt against local sample data; no network, no copied code.

## What it does
`<Tweet id>` fetches an X/Twitter post through `react-tweet`'s syndication hook, enriches
its entities, and renders a styled card. Network-backed; loading shows a skeleton,
failure/empty shows "Tweet not found".

## Anatomy
- Card: max-width 590, border on dark, hairline shadow on light, 16px padding, rounded 12.
- Header: 38px round avatar, name (15/600) + blue verified badge, @handle (13, muted),
  X mark link top-right.
- Body: entities mapped to links for url/symbol/hashtag/mention (accent blue #1C9BF1),
  rest inline HTML.
- Media: autoplaying muted looping video or 1/2/3+ photo grid; first photo spans two rows
  when there are three.
- Footer: formatted date (h:mm AM · Mon D, YYYY), border-top, like link (pink count) and
  copy-link button that swaps to a check for 1.5s.
- Props: `id`, `showDate`, `showLikeButton`, `showCopyLink`, `className`.

## States
Loading skeleton (pulsing avatar/name/text bars), not-found card, loaded card.
Hover: link underline, colour shifts on like/copy. No keyboard-specific behaviour beyond
native links/buttons; copy uses `navigator.clipboard` with a silent catch.

## Dependencies
`react-tweet`, `@icons-pack/react-simple-icons` (X mark), `lucide-react`, network.

## Rebuild notes (unified system)
- Local `TweetPost` data only (`loading` / `post: null` drive skeleton and not-found).
- Header uses our Avatar with initials, a mono verified mark, and a "View on X" link.
- Text is tokenised locally (mentions, hashtags, URLs) and rendered with `Link` tokens.
- Media uses local `src` images; the demo shows deterministic inline SVG artwork.
- Quote post is first-class (nested bordered card), metrics are formatted locally and
  a like toggle + copy-link give the demo a visible interaction.
- Skeleton reuses `Skeleton`; not-found reuses the Empty-state grammar. No network,
  no brand accent colours, only fg/line/control tokens.
