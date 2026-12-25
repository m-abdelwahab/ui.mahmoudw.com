# Cookie consent study — Arc UI (uiarc.dev)

Source: https://uiarc.dev/components/cookie-consent and its Markdown page. Registry source read
from https://uiarc.dev/r/cookie-consent.json (`registry/components/cookie-consent/…`).
Studied 2026-11-29.

## Licence

**MIT**, Copyright (c) 2026 Elia Kuratli (uiarc.dev/license). Header credit kept in
`src/components/ui/cookie-consent.tsx`.

## What it does

A consent bar pinned to the bottom edge. It morphs into a preferences panel with per-category
switches (required categories show "Always on"), and after a decision folds into a small reopen
control. Choices can be remembered in localStorage with a version, so changing categories or policy
asks again.

## Anatomy

Layer (fixed or absolute, pointer-events pass-through) → bar surface (max 660px, 16px inset):
message + policy link, then Customize / Reject all / Accept all. Preferences panel (max 420px):
title, description, policy link, four category rows (label, hint, Switch or Always on), hidden
optional-count hint, footer Reject all / Save choices / Accept all. Reopen control (28px) with
settings glyph and the reopen label.

## States

- Undecided: bar visible; no reopen control.
- Preferences open: dialog on `bg-floating`, one-step dialog enter; title receives focus.
- Decided: bar hidden, reopen control shown and focused after saving.
- Saved: `{ value, version, updatedAt }` in localStorage; wrong version is ignored.
- Reset (imperative): clears storage and shows the bar again.
- Required category: switch absent, "Always on" text instead.

## Interactions

- Accept all / Reject all store a value immediately; Save stores the draft switches.
- Customize or the reopen control opens the preferences dialog; Escape closes it (Base UI focus
  return).
- Switching a category only changes the draft until Save.
- Tab moves through controls; Space toggles a switch.

## Accessibility

The bar is a non-modal `role="dialog"` labelled "Cookies" and described by its message. The panel
uses our Dialog (focus trap, Escape, restore); title focused on open; switches labelled by cate-
gory and described by their hint; Save described by a hidden "N of M optional categories allowed";
reopen control has `aria-haspopup="dialog"` and an accessible name.

## Motion

Arc springs one surface between bar, panel and 44px button. Ours keeps two surfaces and uses the
system dialog recipe (`animate-dialog-in`) and token hover transitions — simpler, no layout
animation, reduced motion already zeroed by the tokens.

## Dependencies

Arc: `motion`, `lucide-react`. Ours: Base UI Dialog + Switch through our existing wrappers; no new
package. Default demo key is `demo:cookie-consent`.

## What we took

The category/value model, versioned storage helpers, imperative handle
(`openPreferences`, `closePreferences`, `reset`), controlled + uncontrolled value and preferences
state, labels overrides and policy shape. Rebuilt with our Button, Switch, Dialog, Label and
`rounded-xl` floating surfaces; no fully round control.
