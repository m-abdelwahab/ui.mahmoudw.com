# Media player study — Limeplay (limeplay.winoffrg.dev)

Source: https://limeplay.winoffrg.dev/ , the **Video Player** block
(https://limeplay.winoffrg.dev/blocks/video-player) and the **Audio Player** block
(https://limeplay.winoffrg.dev/blocks/audio-player); docs under /docs (quick start, concepts,
components: media provider, media, player layout, playback control, volume control, mute control,
timeline control, timeline labels, seek controls, playback rate, picture-in-picture, captions,
fallback poster, error screen); repository https://github.com/winoffrg/limeplay, registry sources
under `apps/www/registry/default/{ui,hooks,blocks}`. Studied 2026-11-29 (main @ b1ca532).

## Licence

**MIT**, Copyright (c) Limeplay contributors / winoffrg. The site schema.org record declares
`license: https://opensource.org/license/mit`, and the repo ships the standard MIT LICENSE
(2025 winoffrg). Attribution is kept in the header of every file under
`src/components/ui/media-player/`. We rebuild the behaviour and restyle it; no Limeplay code
is copied verbatim, and our build deliberately drops Shaka Player.

## What it does

A complete video/audio player UI on top of an HTML media element: source/playlist loading,
timeline scrubbing with buffered ranges and a hover time preview, elapsed/remaining, volume +
mute (horizontal and vertical), playback rate, captions, picture-in-picture, fullscreen, stream
selector, idle-hiding chrome with gradient scrims, loading/buffering, error screen, fallback
poster, keyboard shortcuts and Media Session. The media element is owned by the provider; every
control is a small compound primitive that reads shared stores.

## Anatomy (video block)

Provider (`MediaProvider`) → source controller → root container (`@container/root`,
`aspect-(--aspect-ratio)`) → native `<video class="size-full bg-black object-contain">` →
fallback poster layer → two `ControlsOverlayContainer` gradient scrims (top 45%/bottom 80%) →
`ControlsContainer` (pointer-events-none, mx-auto max-w) → top overlay (title/meta/actions) ·
captions container · bottom controls.

Bottom controls grid: play/pause, previous/next (playlist), volume group; timeline (spans both
columns on small containers); captions, PiP, playlist. At `@3xl/root` it becomes a three-column
row (`1fr 3fr 1fr`) with the timeline in the middle. Timeline labels sit left (elapsed), the
duration/remaining toggle right. The audio block is a 72px bar: 3-column grid (transport + time,
track info + like/dislike/more, volume + repeat/shuffle/playlist), a 2px timeline riding on the
top edge and a hover time chip.

## States

- Play/pause/ended (ended → replay), buffering (controls force visible, delayed spinner),
  error (controls visible, error surface replaces the frame), loading, ready.
- Idle: after ~2s of no input while playing the chrome fades and translates 16px, cursor hides;
  moving/focusing/hovering brings it back instantly; paused/buffering/error force visible.
- Timeline: rest 4px, hover/active 7px; hover ghost thumb + time chip (clamped at edges);
  buffered ranges behind progress; scrubbing updates time continuously.
- Volume: mute flips the icon; slider hidden at rest in the audio block, expands on
  hover/focus-within; vertical popover in the video block.
- Captions: on/off, disabled when no text tracks. PiP disabled when unsupported. Rate menu
  shows a check on the active rate. Stream selector popover marks the active rendition.

## Interactions

- Click the timeline to seek; drag to scrub; hover shows the time at the pointer.
- Space/K toggles; J/L ±10s; arrows ±5s/volume; M mute; F fullscreen; P PiP; C captions.
- Duration label toggles elapsed ↔ remaining.
- Playlist menu appears only for multi-item queues; prev/next step the queue.

## Motion

Chrome: opacity + translateY 16px, 300ms `cubic-bezier(0.25,0.46,0.45,0.94)`. Timeline track
height 4→7px, 150ms ease-in-out; hover chips fade 300ms. Buffering spinner delayed (~500ms) so
short stalls don't flash. Ours uses the motion tokens (`duration-regular`, `duration-quick`,
`animate-pop-in/out`), and the reduced-motion rule zeroes them.

## Dependencies

Limeplay: Shaka Player, Base UI, Tailwind, date-fns, lodash.throttle, motion, Phosphor icons,
Radix Select/Dropdown. Ours: React, Base UI Slider/Menu/Popover (already in the repo), Hugeicons
via `#/components/icons/icon`, and the native `<video>`/`<audio>` element. No new npm packages.
HLS/DASH can later be layered by attaching Shaka (or hls.js) to the same media element — the
provider already exposes the element ref and a `retry()` action.
