# Questionnaire: Kobra question-card vs ours

Kobra source: https://kobra.systems/components/question-card (preview inspected 2026-11-29, DOM and
keyboard behaviour observed). Registry hand-off: https://kobra.systems/r/question-card.md.
Ours: `src/components/ui/questionnaire.tsx` (wrapping `@shadcn/react/questionnaire`), demo at
`/theme/questionnaire` and the Questionnaire example on `/design`.

## Licence

Kobra is **proprietary / paid** ("Buy component ($19)", footer "© 2026 All rights reserved", no
published source). **No code was copied**. Only the interaction model, measured motion and visual
structure informed the enhancement list below; the implementation is ours.

## What each one does

**Kobra Question Card** — one compact card in an agent chat. It receives a fixed array of
`questions`, shows one at a time, collects a single choice per question (or a free-text "Something
else"), then calls `onSubmitAnswers(answers)`. `onSkip` and `onReset` are separate. Title defaults
to "Questions", optional icon.

**Ours** — a form of `Questionnaire.Item` fieldsets, each with a legend/description, choice list,
optional text input, error and navigation. The root owns the wizard (controlled `item` or
uncontrolled `defaultItem`), item definitions, validation, letter/number shortcuts, keyboard
navigation and form submission.

## Anatomy

| Part | Kobra | Ours |
|---|---|---|
| Shell | Card, p-4ish, single floating card | `<form>`; composition can be in a card |
| Header | Icon + "Questions" + completion ring / reset, sr-only "n of m answered" | Optional (progress component only) |
| Progress | Circular ring, 16px, stroke dash offset; answer count text | `role=progressbar` text: "Question 1 of 3", aria value now/min/max/text |
| Question | `<p>` title + `<p>` description in `aria-live=polite` | `<fieldset>` + `<legend>` title + description linked via `aria-describedby` |
| Options | `<ul>` of buttons (`aria-pressed`), letter badge 24px, label 15px, hover fill, selected border + fill + filled primary badge | Radios/checkboxes (`label` + visually hidden input), 16px square indicator (radius role), label + optional description, shortcut keycap |
| Free text | Last option is an inline input (placeholder "Something else…") | Only a separate `Questionnaire.Input` question |
| Actions | Skip + Next (⌘↵ keycaps); Next disabled until answered | Previous + Skip (only when optional) + Next/Submit with Enter; Cmd/Ctrl+Enter also advances |
| Footer | none | Actions row 3-column grid |

## States

Kobra: unanswered → Next disabled; hovered row (5% foreground fill); selected row (border +
fill, badge goes primary); optional free-text row; all answered → ring full, Submit; skipping
advances; reset clears (ring + refresh icon morph); inactive questions `inert`, translated and
blurred in the DOM; one card height animates between question heights.

Ours: `unanswered`, `answered`, `skipped` per item (`data-*` / `onStatusChange`); active item only
is rendered (`hidden` + `inert` on the others); checked, disabled, invalid (`aria-invalid` +
inline error + destructive border), required; first/last; previous/skip/next/submit visibility and
disabled state driven by the primitive; hover/focus/checked styling; light and dark.

## Interactions & keyboard

Kobra: pointer selects an option; typing in "Something else" answers; letter keys A–E select an
option (numbers are not bound); `⌘/Ctrl+Enter` advances or submits; Skip always available; reset
button; no explicit roving arrow navigation (native buttons are tab stops); question change is
announced with `aria-live`.

Ours: click/tap; click label; `1–9` (numbers mode) or `A–Z` (letters mode) selects; `Enter`
advances when the focused answer is answered (text inputs included); `⌘/Ctrl+Enter` advances or
submits from anywhere; `ArrowUp/Down` moves the focus between answer controls and selects radios;
`ArrowLeft` previous; `ArrowRight` next when answered; Skip only when the question is not required;
native form submit + native validation hooks; no aria-live announcement of the question (the
screen reader follows focus).

## Motion

Kobra: one visible question; inactive ones sit absolutely at `translate-y-3`, `opacity-0`,
`blur(3px)`, `inert`; the active one transitions opacity/translate/blur over **280ms
cubic-bezier(0.22,1,0.36,1)**; the card's height also transitions over 280ms with the same easing.
Ring updates over **320ms** ease-out; reset morph 150ms; hover 150ms; everything off for
reduced motion. Uses Motion for the height/animate.

Ours: no question transition; only colour transitions on choices (hover out 150ms, hover in
instant) and the indicator. The primitive swaps `hidden`/`inert`, so there is no cross-fade and no
height animation. Reduced motion is respected by the tokens.

## What theirs does better

1. **Completion progress**, not just position: "n of m answered" plus a ring. Ours only says
   "Question 1 of 3" — you cannot see how much is left to answer.
2. **Inline "other" free-text option** in the same list, with no extra step.
3. **Keyboard badge on every option** (A/B/C/D/E) and the ⌘↵ hint inside Next: shortcuts are
   discoverable, not just implemented.
4. **Question transition** (slide + blur + height) makes the card feel like one continuous surface
   and keeps the card compact in a chat.
5. **Reset affordance** with a compact progress-ring/refresh morph.
6. Single-question view fits an agent conversation; the whole questionnaire is never a long form.

## What ours does better

1. **Native form semantics**: real `<fieldset>/<legend>`, real radio/checkbox inputs, `name`/values,
   `FormData`, native validation, `noValidate` opt-out. Kobra uses buttons with `aria-pressed`,
   so it is not a form and cannot submit values natively.
2. **Multi-select** (`multiple` → checkboxes) and mixed question types (choice + text/date/etc.).
3. **Controlled and uncontrolled** navigation and choice values (`item`, `defaultItem`, `items`,
   `onItemChange`, `checked/defaultChecked`, `onStatusChange`), statuses for each item.
4. **Richer keyboard**: arrows move between answers and select radios, Home/End-like boundaries,
   letters *and* numbers, Enter on the focused answer, Cmd/Ctrl+Enter, Skip only for optional
   questions.
5. **Validation + errors**: required, invalid, `aria-invalid`, describedby error, error alert text.
6. **Composable layout**: choices can be a grid, descriptions, custom inputs, any field in any
   order; it does not assume a single fixed card.
7. **Accessible progressbar**, not a decorative ring, and one question at a time is properly
   `hidden` + `inert` rather than just visually offset.
8. RTL-friendly directional arrows and a library-consistent 13px Linear density.

## Concrete enhancements (and what we implemented)

Kept the public API backward-compatible; everything below is additive.

1. **Progress variants** — `QuestionnaireProgress variant="bar" | "steps"` with an answered
   count (`showAnswered`), while the default stays the original "Question 1 of 3" text. Uses the
   primitive's `progressbar` semantics and the new answer context.
2. **Option layouts** — `QuestionnaireChoices layout="list" | "grid" | "inline"`, plus
   `QuestionnaireChoice size="compact"` for dense sets. Existing `className` overrides still work.
3. **Other / free-text option** — new `QuestionnaireOther`: a choice row with an inline input that
   selects its radio as you type, clears the answer when emptied, shows the shortcut keycap and
   participates in validation/FormData. (Implemented with a native text input inside a real
   `Questionnaire.Choice`: Base UI's registration loops when a `Questionnaire.Input` shares an item
   with `Questionnaire.Choice` controls, so the native field is the safe path.)
4. **Number shortcuts and both** — `shortcuts="numbers"` already existed in the primitive; add
   `shortcuts="both"` (letters + digits) at our root, and use the primitive's number mode in the
   demo. Digit selection is ignored while typing in an input.
5. **Back/skip** — previous + skip already existed; keep Skip conditional on optional questions and
   show the Enter hint on Next/Submit (`showShortcut`, new prop, default on).
6. **Summary** — new `QuestionnaireSummary`: a labelled answer list built from the form's
   `FormData` (or explicit `answers`), with choice label mapping and "Not answered" states. The
   demo shows it after submit.
7. **Transitions** — active item enters with `animate-pop-in` (90ms token; disabled by reduced
   motion), progress bar width animates over `duration-regular`, choice indicator transitions
   colours quickly. No height animation (the primitive hides fieldsets; we do not fake it).
8. **Form observation** — progress and summary read `FormData` from the enclosing form through a
   ref-based, event-driven hook, so counts and answers agree with validation without re-rendering
   the primitive root (the source of a Base UI ref loop if the whole tree is forced to remount).
