# Context menu study — Base UI Context Menu

Source: https://base-ui.com/react/components/context-menu (v1.9.0 docs; locally installed
`@base-ui/react@^1.9.0`; also read `node_modules/@base-ui/react/docs/react/components/context-menu.md`).
Studied 2026-11-29.

## Licence

Base UI is **MIT**, Copyright (c) 2019 Material-UI SAS (github.com/mui/base-ui/LICENSE). We use the package
directly (no vendored code); a header credits the primitive in our wrapper.

## What it does

A menu opened at the pointer by right click, **long press on touch**, or the keyboard (ContextMenu / Shift+F10)
on a focusable trigger. Positioned against the pointer (not the trigger box), with submenus, checkbox/radio items,
groups, separators and a backdrop slot.

## Anatomy

`Root` → `Trigger` (focusable area, `data-popup-open`/`data-pressed`) → `Portal` → optional `Backdrop` →
`Positioner` (`--transform-origin`, `--available-height`, data-side/align) → `Popup` → `Arrow` / `Item` /
`LinkItem` / `Separator` / `SubmenuRoot` + `SubmenuTrigger` / `Group` + `GroupLabel` / `RadioGroup` +
`RadioItem` + `RadioItemIndicator` / `CheckboxItem` + `CheckboxItemIndicator`.

## States

- Trigger: rest, hover/focus, `data-popup-open`, `data-pressed` (long-press in progress).
- Popup: `data-open` / `data-closed`, `data-starting-style` / `data-ending-style`, `data-instant` when a reused
  popup must skip animation; `data-side` / `data-align` for origin-aware transforms.
- Item: `data-highlighted` (single highlight follows pointer and keyboard), `data-disabled`, checkbox/radio
  `data-checked` / `data-unchecked`; submenu trigger adds `data-popup-open`.

## Interactions

- Right click anywhere in the trigger opens at the pointer; long press (≈500ms) on touch opens under the finger;
  ContextMenu key / Shift+F10 opens under the focused trigger.
- Arrow keys move, wrap and skip disabled items; Home/End jump; typeahead; Enter/Space activates; Escape closes and
  returns focus to the trigger; submenu opens on hover with 100ms delay, ArrowRight/ArrowLeft move in/out.
- Outside press, scroll or resize dismiss; `closeOnClick` defaults true for items and false for checkbox/radio
  (they keep the menu open).
- Base UI defaults for a root context menu: side `bottom`, align `start`, alignOffset 2, sideOffset −5 when side is
  not specified — i.e. the menu sits at the pointer, not at the trigger's edge.

## Motion

Base UI exposes only starting/ending style hooks; Arc's context menu (studied for feel) grows from the pointer on a
snappy spring, uses a shared highlight that glides for pointer and jumps for keyboard, and under reduced motion
drops scale/glide for a short opacity fade. Our system's menu recipe is the shared floating-surface pop
(`animate-pop-in` 90ms / `animate-pop-out` 130ms from `--transform-origin`, tokens zero under reduced motion).

## Dependencies

`@base-ui/react/context-menu` (MIT). No other runtime dependency. Icons from our Hugeicons wrapper.

## What we took

Keep our shadcn-compatible API (`ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `…Item`, `…CheckboxItem`,
`…RadioItem`, `…Label`, `…Separator`, `…Shortcut`, `…Group`, `…Portal`, `…Sub`, `…SubTrigger`, `…SubContent`,
`…RadioGroup`) and rebuild the wrapper as a full Base UI ContextMenu: pointer-anchored positioner defaults,
`Portal`, both indicator families, submenus sharing the dropdown's geometry, destructive variant, disabled
states. Surface/item/separator/label/shortcut class strings are extracted to `ui/menu-styles.ts` and shared with
`dropdown-menu.tsx` so both families have one grammar.
