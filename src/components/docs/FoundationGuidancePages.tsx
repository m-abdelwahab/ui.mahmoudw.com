import { useEffect, useState, type ReactNode } from 'react'

import {
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  SearchIcon,
  TriangleAlertIcon,
  XIcon,
} from '#/components/icons/icon'
import { Alert, AlertDescription, AlertTitle } from '#/components/ui/alert'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Kbd } from '#/components/ui/kbd'
import { Label } from '#/components/ui/label'
import { Switch } from '#/components/ui/switch'

import { TOKEN_AUDIT, type TokenAudit } from './token-data'
import { useResolvedTheme } from './use-theme'

function Header({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-3">
      <h2 className="text-base font-semibold text-fg-1">{title}</h2>
      <div className="mt-1 max-w-3xl text-xs text-fg-3">{children}</div>
    </div>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="min-w-0 rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-fg-1">{title}</h3>
        {description ? <p className="mt-0.5 max-w-3xl text-xs text-fg-3">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}

function Rules({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-1">
      {items.map((item) => (
        <li key={item} className="flex gap-1.5 text-xs leading-snug text-fg-2">
          <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-dot bg-fg-3" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function CheckLine({ pass, children }: { pass: boolean; children: ReactNode }) {
  return (
    <div className="flex items-start gap-1.5 text-xs text-fg-2">
      {pass ? (
        <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-success" />
      ) : (
        <XIcon className="mt-0.5 size-3.5 shrink-0 text-destructive" />
      )}
      <span>{children}</span>
    </div>
  )
}

function ratio(value: number) {
  return `${value.toFixed(2)}:1`
}

function AuditCell({ value, floor }: { value: number; floor: number }) {
  const pass = value >= floor
  return (
    <span className={pass ? 'tabular-nums text-fg-2' : 'tabular-nums text-destructive'}>
      {ratio(value)}
    </span>
  )
}

function auditRows(audit: TokenAudit): Array<{ label: string; value: number; floor: number; note: string }> {
  return [
    { label: 'fg-1', value: audit.text.fg1, floor: 4.5, note: 'body and titles' },
    { label: 'fg-2', value: audit.text.fg2, floor: 4.5, note: 'descriptions' },
    { label: 'fg-3', value: audit.text.fg3, floor: 4.5, note: 'placeholders and labels' },
    { label: 'fg-4', value: audit.text.fg4, floor: 4.5, note: 'quiet metadata' },
    { label: 'link', value: audit.text.link, floor: 4.5, note: 'inline links' },
    { label: 'on primary', value: audit.onPrimary, floor: 4.5, note: 'white on Indigo 9' },
    { label: 'success', value: audit.status.success, floor: 4.5, note: 'ink on Green 9' },
    { label: 'warning', value: audit.status.warning, floor: 4.5, note: 'ink on Amber 9' },
    { label: 'danger', value: audit.status.danger, floor: 4.5, note: 'ink on Red 9' },
    { label: 'info', value: audit.status.info, floor: 4.5, note: 'white on Indigo 9' },
    { label: 'syntax min', value: audit.syntaxMin, floor: 4.5, note: 'on the raised surface' },
    { label: 'focus ring', value: audit.boundaries.ring, floor: 3, note: 'on the panel' },
    { label: 'field border', value: audit.boundaries.field, floor: 0, note: 'below 3 by choice' },
    { label: 'switch off', value: audit.boundaries.switchOff, floor: 3, note: 'track on panel' },
    { label: 'thumb ring', value: audit.boundaries.thumbRing, floor: 3, note: 'on band' },
  ]
}

export function AccessibilityPage() {
  const theme = useResolvedTheme()
  const audits = [
    ['light', TOKEN_AUDIT.light],
    ['dark', TOKEN_AUDIT.dark],
  ] as const
  const current = TOKEN_AUDIT[theme]
  return (
    <div className="flex flex-col gap-3">
      <Header title="Accessibility">
        Colour is checked, not felt. Every readable text token passes 4.5:1 against
        its own surface; every boundary that identifies a control passes 3:1; focus
        is a visible line on every stop. The field rest border is the one documented
        exception, compensated by focus.
      </Header>

      <Section
        title="Contrast audit"
        description="Computed from the committed tokens in both themes. The Colours page shows the same roles with live swatches."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Role</th>
                <th className="pb-1 pr-3 font-medium">Light</th>
                <th className="pb-1 pr-3 font-medium">Dark</th>
                <th className="pb-1 pr-3 font-medium">Floor</th>
                <th className="pb-1 font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {auditRows(audits[0][1]).map((row, index) => {
                const dark = auditRows(audits[1][1])[index]
                return (
                  <tr key={row.label} className="border-t-[0.5px] border-line-table">
                    <td className="py-1.5 pr-3 text-xs text-fg-2">{row.label}</td>
                    <td className="py-1.5 pr-3">
                      <AuditCell value={row.value} floor={row.floor} />
                    </td>
                    <td className="py-1.5 pr-3">
                      <AuditCell value={dark.value} floor={dark.floor} />
                    </td>
                    <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-3">
                      {row.floor === 0 ? 'choice' : `${row.floor}:1`}
                    </td>
                    <td className="py-1.5 text-xs text-fg-3">{row.note}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant={current.textAa ? 'secondary' : 'destructive'}>
            {current.textAa ? 'Text passes AA' : 'Text below AA'}
          </Badge>
          <Badge variant={current.boundariesAa ? 'secondary' : 'destructive'}>
            {current.boundariesAa ? 'Boundaries pass 3:1' : 'Boundary below 3:1'}
          </Badge>
          <span className="text-2xs text-fg-3">
            Field rest border is Slate 6 by choice; focus is Indigo 9 at {ratio(current.boundaries.ring)}.
          </span>
        </div>
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Focus is a line, not a glow" description="One visible ring on every interactive stop, in both themes.">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="outline">Focus me</Button>
            <Button size="sm">Primary</Button>
            <Input aria-label="Focus example" placeholder="Focus me too" className="w-40" />
          </div>
          <div className="mt-3">
            <Rules
              items={[
                '1px --ring, never a box-shadow glow and never removed.',
                'Offset 1 on buttons; inset on fields, cells and tabs; offset 0 on switches; offset 2 on cards.',
                'Fields also switch their border to --ring on focus.',
                'focus-visible only; a pointer click does not paint a ring, keyboard navigation always does.',
              ]}
            />
          </div>
        </Section>
        <Section title="Keyboard and hit areas" description="If it can be clicked, it can be reached and understood.">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="icon-sm" variant="ghost" aria-label="Search">
              <SearchIcon />
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label="Settings">
              <CircleAlertIcon />
            </Button>
            <span className="text-2xs text-fg-3">icon-only · 28×28 · aria-label</span>
          </div>
          <div className="mt-3">
            <Rules
              items={[
                'Tab order follows reading order; every interactive element is reachable; no positive tabindex.',
                'A skip link is present on every site page.',
                'Hit areas are at least 28×28; a 24px control gets spacing or a larger invisible target.',
                'Dialogs trap focus, Escape closes, and focus returns to the trigger.',
                'Icon-only controls need a real aria-label and the tooltip pattern.',
              ]}
            />
          </div>
        </Section>
      </div>

      <Section title="Status is never colour alone" description="Fill, text and ring — or an icon plus a label. Colour is a second signal, never the only one.">
        <div className="grid gap-2 sm:grid-cols-3">
          <Alert variant="success">
            <CircleCheckIcon />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your edits are live.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlertIcon />
            <AlertTitle>Usage is high</AlertTitle>
            <AlertDescription>You are close to the monthly limit.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Could not save issue</AlertTitle>
            <AlertDescription>Check your connection and try again.</AlertDescription>
          </Alert>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-fg-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-dot bg-success" /> Done — with a label
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-dot bg-destructive" /> Blocked — with a label
          </span>
          <span className="inline-flex items-center gap-1.5">
            <InfoIcon className="size-3.5 text-fg-3" /> Info icon carries the meaning
          </span>
        </div>
      </Section>

      <Section title="Motion, themes and widths" description="Accessibility is a property of the shipped page, not the default theme.">
        <div className="grid gap-2 sm:grid-cols-2">
          <CheckLine pass>
            All duration tokens collapse to 0ms under prefers-reduced-motion; animation and
            transition are also forced to 0.01ms.
          </CheckLine>
          <CheckLine pass>Light and dark are both authored and both checked at 1440 / 768 / 390.</CheckLine>
          <CheckLine pass>prefers-contrast: more may strengthen lines but must not change hue.</CheckLine>
          <CheckLine pass>No horizontal page scroll, no console errors, no keyboard trap.</CheckLine>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-fg-3">
          <Kbd>Tab</Kbd> to move · <Kbd>Shift</Kbd> <Kbd>Tab</Kbd> back · <Kbd>Esc</Kbd> close
        </div>
      </Section>
    </div>
  )
}

const CHART_ROWS = Array.from({ length: 8 }, (_, index) => `--chart-${index + 1}`)

function useLive(token: string) {
  const theme = useResolvedTheme()
  const [value, setValue] = useState('')
  useEffect(() => {
    const read = () =>
      setValue(getComputedStyle(document.documentElement).getPropertyValue(token).trim())
    read()
  }, [token, theme])
  return value || '—'
}

export function DataVizPage() {
  const theme = useResolvedTheme()
  return (
    <div className="flex flex-col gap-3">
      <Header title="Data visualisation">
        Chart colour is data, not decoration. The eight-series Radix palette is
        ordered, authored for both themes, and chosen so adjacent series differ in
        hue family and lightness — the chart still reads in greyscale. Chart colour
        never leaks into UI chrome.
      </Header>

      <Section title="The categorical palette" description="Use the tokens in this order. Series 1 is the accent; series 2–8 are the supporting set.">
        <div className="grid gap-1.5 sm:grid-cols-2">
          {CHART_ROWS.map((token, index) => (
            <ChartSwatch key={token} token={token} index={index + 1} theme={theme} />
          ))}
        </div>
        <div className="mt-3 overflow-hidden rounded-md border-[0.5px] border-line-chip">
          <div className="flex h-4">
            {CHART_ROWS.map((token) => (
              <span key={token} className="flex-1" style={{ background: `var(${token})` }} />
            ))}
          </div>
          <div className="flex h-4 grayscale">
            {CHART_ROWS.map((token) => (
              <span key={token} className="flex-1" style={{ background: `var(${token})` }} />
            ))}
          </div>
        </div>
        <p className="mt-1.5 text-2xs text-fg-3">
          Top: colour. Bottom: the same eight series in greyscale — the lightness
          step is what keeps neighbours apart.
        </p>
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Rules" description="What a chart may and may not use colour for.">
          <Rules
            items={[
              'Series colour comes only from --chart-1…--chart-8, in order; never from status, link or primary tokens.',
              'Adjacent series alternate hue family and lightness; do not reorder the palette per chart.',
              'Maximum eight series; group the rest as “Other” in --fg-3, not a ninth hue.',
              'Emphasis is one accent series with the others neutral, not a brighter version of every colour.',
              'Axes, grid lines and borders use --line-table / --line-panel; axis labels use --fg-3, values --fg-2.',
              'No gradients, 3D, glow or colour-only legend. A legend always pairs swatch and label.',
              'Provide a table alternative or a label on every series; colour is never the only encoding.',
              'Status in a chart is still a trio (fill + text + ring); success is not “green series 5”.',
              'Content labels use the nine --c-* colours as dots or text only; they are not chart series and never a fill behind body copy.',
            ]}
          />
        </Section>
        <Section title="A sample" description="Bars use the palette in order; the axis and labels stay neutral ink.">
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
            <div className="flex items-baseline justify-between">
              <p className="text-xs font-medium text-fg-1">Issues by team</p>
              <span className="text-2xs text-fg-3">last 8 weeks</span>
            </div>
            <div className="mt-3 flex h-28 items-end gap-1.5" aria-hidden="true">
              {[42, 68, 35, 88, 54, 72, 46, 61].map((height, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-xs"
                    style={{ height: `${height}%`, background: `var(--chart-${index + 1})` }}
                  />
                  <span className="text-2xs text-fg-3">W{index + 1}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {['Platform', 'Growth', 'Design', 'Docs', 'Mobile', 'Data', 'Support', 'Web'].map(
                (label, index) => (
                  <span key={label} className="inline-flex items-center gap-1 text-2xs text-fg-3">
                    <span
                      className="size-2 rounded-swatch"
                      style={{ background: `var(--chart-${index + 1})` }}
                    />
                    {label}
                  </span>
                )
              )}
            </div>
          </div>
          <p className="mt-1.5 text-2xs text-fg-3">
            The eight series are a dataset, not a theme: the same order every time so
            readers learn the mapping.
          </p>
        </Section>
      </div>

      <Section title="Status vs data" description="Two colour systems that must not borrow from each other.">
        <div className="grid gap-2 sm:grid-cols-3">
          <div className="rounded-md border-[0.5px] border-line-chip p-2.5">
            <p className="text-xs font-medium text-fg-1">Status</p>
            <p className="mt-0.5 text-2xs text-fg-3">
              A trio (fill, text, ring) for a state: success, warning, danger, info.
              Small area only.
            </p>
          </div>
          <div className="rounded-md border-[0.5px] border-line-chip p-2.5">
            <p className="text-xs font-medium text-fg-1">Data</p>
            <p className="mt-0.5 text-2xs text-fg-3">
              Eight categorical series; ordered, neutral-adjacent, greyscale-safe.
              Never a status meaning.
            </p>
          </div>
          <div className="rounded-md border-[0.5px] border-line-chip p-2.5">
            <p className="text-xs font-medium text-fg-1">Chrome</p>
            <p className="mt-0.5 text-2xs text-fg-3">
              Neutral surfaces, ink and lines. No chart colour in buttons, tabs,
              badges or backgrounds.
            </p>
          </div>
        </div>
      </Section>
    </div>
  )
}

function ChartSwatch({ token, index, theme }: { token: string; index: number; theme: string }) {
  const value = useLive(token)
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md border-[0.5px] border-line-chip px-2 py-1.5">
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-swatch border-[0.5px] border-line-chip"
        style={{ background: `var(${token})` }}
      />
      <div className="min-w-0 flex-1">
        <code className="block truncate text-2xs text-fg-2">
          {index}. {token}
        </code>
        <span className="block truncate text-2xs tabular-nums text-fg-3">
          {value} · {theme}
        </span>
      </div>
    </div>
  )
}

export function ContentPage() {
  return (
    <div className="flex flex-col gap-3">
      <Header title="Content and writing">
        UI copy is part of the interface. It names the state and the next action in
        sentence case, with no apology and no exclamation. Labels are nouns; buttons
        are verbs; errors say what happened and what to do next.
      </Header>

      <Section title="The rules" description="Short, enforceable, and checked in review.">
        <Rules
          items={[
            'Sentence case for every label, title, button and menu item. No Title Case, no ALL CAPS except a 2xs section label.',
            'Buttons are verb + object: “Create issue”, “Save changes”, “Retry”. The primary action says what it does, not “OK” or “Submit”.',
            'Labels are nouns: “Workspace name”, “Due date”. A placeholder is an example, never a replacement for the label.',
            'Empty states name what is empty and offer one action: “No issues yet” / “Create issue”.',
            'Errors state what happened, the consequence, and the next step. “Could not save issue. Check your connection and try again.”',
            'No “please”, “sorry”, “oops”, “successfully” or exclamation marks. No jargon the user has not seen in the UI.',
            'One term per concept; reuse the word from the object the user clicked. Do not alternate “project / workspace / space”.',
            'Destructive actions name the object: “Delete project”, then confirm with the same noun in the sentence.',
            'Dates are relative first, absolute on hover or in the detail (“4 minutes ago”, “Mon, Dec 1”). Numbers are tabular in tables.',
            'Do not encode meaning in punctuation or symbols only; pair an icon with a word. Both themes use the same copy.',
          ]}
        />
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Actions" description="Verb first, sentence case, the primary says what happens.">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Create issue</Button>
            <Button size="sm" variant="secondary">Save changes</Button>
            <Button size="sm" variant="outline">Retry</Button>
            <Button size="sm" variant="destructive">Delete project</Button>
          </div>
          <div className="mt-3 border-t-[0.5px] border-line-chip pt-2">
            <p className="text-2xs text-fg-3">Not: “OK”, “Submit”, “Click here”, “Yes / No”.</p>
          </div>
        </Section>
        <Section title="Labels and fields" description="A visible label, an example placeholder, and a hint only when it prevents a mistake.">
          <div className="grid max-w-sm gap-2">
            <div className="grid gap-1">
              <Label htmlFor="content-workspace">Workspace name</Label>
              <Input id="content-workspace" placeholder="Acme design" />
              <p className="text-2xs text-fg-3">Used in URLs and mentions. You can change it later.</p>
            </div>
          </div>
        </Section>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Empty state" description="Name the state, then one action.">
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-4 text-center">
            <p className="text-sm font-medium text-fg-1">No issues yet</p>
            <p className="mt-1 text-xs text-fg-3">Create the first issue to start tracking work.</p>
            <Button size="sm" className="mt-2">Create issue</Button>
          </div>
        </Section>
        <Section title="Error" description="What happened, the consequence, the next step.">
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Could not save issue</AlertTitle>
            <AlertDescription>
              Check your connection and try again. Your draft is still here.
            </AlertDescription>
          </Alert>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button size="xs" variant="secondary">Retry</Button>
            <span className="text-2xs text-fg-3">Not “Oops! Something went wrong.”</span>
          </div>
        </Section>
      </div>

      <Section title="Terms" description="Pick one word and keep it.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Use</th>
                <th className="pb-1 pr-3 font-medium">Not</th>
                <th className="pb-1 font-medium">Why</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Issue', 'Task, ticket, item', 'One object, one name'],
                ['Workspace', 'Space, team, org', 'The container the user sees'],
                ['Delete', 'Remove, trash, destroy', 'Destructive verbs stay explicit'],
                ['Sign in', 'Log in, login', 'One spelling of the action'],
                ['Could not save', 'Error, failed', 'Say what happened in plain words'],
                ['4 minutes ago', '4m', 'Relative dates are readable; no invented abbreviations'],
              ].map(([use, not, why]) => (
                <tr key={use} className="border-t-[0.5px] border-line-table">
                  <td className="py-1.5 pr-3 text-xs text-fg-2">{use}</td>
                  <td className="py-1.5 pr-3 text-xs text-fg-3">{not}</td>
                  <td className="py-1.5 text-xs text-fg-3">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Voice" description="Calm, specific, brief. It describes the product, not the user’s feelings.">
        <div className="grid gap-2 sm:grid-cols-2">
          <CheckLine pass>“Could not save issue. Check your connection and try again.”</CheckLine>
          <CheckLine pass={false}>“Oops! Something went wrong. Please try again later!!”</CheckLine>
          <CheckLine pass>“No issues yet. Create the first issue to start tracking work.”</CheckLine>
          <CheckLine pass={false}>“It’s quiet here… why not add something?”</CheckLine>
        </div>
      </Section>
    </div>
  )
}

const TOKEN_STEPS = [
  'Find the job first: act, state, data, depth or ink. If no existing role names that job, add a role before a literal.',
  'Change the value in src/styles/tokens.css inside the :root light block and the .dark block. Dark is authored, not computed.',
  'Keep the prefers-color-scheme fallback block in sync with the .dark literals; three blocks must agree.',
  'Derive variants by one step on the same ramp. Never introduce a second accent or a new grey for one component.',
  'Use the token utility (bg-control, text-fg-2, rounded-action-28, shadow-menu). Never write a raw hex, px radius or ms duration in a component.',
  'Do not write dark: overrides for colours a token already covers. If a component needs a dark-only value, the role is missing.',
  'Regenerate the read-only token table used by the docs if literal values change, then run tsc, vitest and the theme/page check.',
  'Check both themes at 1440 / 768 / 390: contrast, focus, no horizontal scroll, no console errors.',
]

export function ThemingPage() {
  return (
    <div className="flex flex-col gap-3">
      <Header title="Theming">
        One theme, authored twice. Every colour, radius, shadow and duration lives in
        src/styles/tokens.css and reaches components through Tailwind utilities. Dark
        is a full theme with its own literals; nothing is derived by flipping
        lightness. Change the token, not the component.
      </Header>

      <Section title="The source of truth" description="Literals live in three synced blocks; everything else resolves through var().">
        <div className="overflow-x-auto rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
          <pre className="text-2xs leading-relaxed text-fg-2">{`:root {            /* light literals */
  --radius: 10px;
  --panel: #fcfcfd;
  --primary: #3e63dd;
}

.dark,
:root[data-theme="dark"] {   /* dark literals — authored */
  --panel: #18191b;
  --primary: #3e63dd;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.dark) {
    /* mirrors the dark block — keep in sync */
  }
}`}</pre>
        </div>
        <div className="mt-2">
          <Rules
            items={[
              'Raw literals only in the theme blocks above. The shadcn mapping, legacy aliases and derived roles are declared once on :root and resolve per theme.',
              'A role is a job. If two components need “a slightly different grey”, one of them is using the wrong role.',
              'The @theme blocks expose utilities. Adding a utility without a role token is how a system drifts.',
              'Public shadcn names (--background, --card, --popover, --accent…) map onto roles; keep them for compatibility, do not fork them.',
            ]}
          />
        </div>
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Changing the radius" description="One dial, everything derived.">
          <p className="text-xs text-fg-2">
            Change <code className="text-fg-1">--radius</code> and the scale follows:
            sm = r − 4, md = r − 2, lg = r, xl = r + 4, hero = r + 8. Action radii and
            nested radii are baked from the same base. Nothing is pill except radio.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="outline">base 10</Badge>
            <Badge variant="outline">sm 6</Badge>
            <Badge variant="outline">md 8</Badge>
            <Badge variant="outline">lg 10</Badge>
            <Badge variant="outline">xl 14</Badge>
            <Badge variant="outline">hero 18</Badge>
          </div>
        </Section>
        <Section title="Changing colour" description="A role, both themes, one step.">
          <p className="text-xs text-fg-2">
            Pick the Radix step for the job, not a hex from a picker. A solid action
            is step 9; hover 10; link 11; text 12; borders 6–8; alpha A3/A4 for
            composable tints. Then check contrast in both themes. The field border is
            an accepted exception; focus is not.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Switch defaultChecked aria-label="Theme example" />
            <span className="text-2xs text-fg-3">same token, two authored values</span>
          </div>
        </Section>
      </div>

      <Section title="How to change a token safely" description="The order that keeps the system coherent.">
        <ol className="grid gap-1.5">
          {TOKEN_STEPS.map((step, index) => (
            <li key={step} className="flex gap-2 text-xs leading-snug text-fg-2">
              <span className="shrink-0 tabular-nums text-fg-3">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Before merging" description="The same checklist as DESIGN_RULES.md.">
        <div className="grid gap-2 sm:grid-cols-2">
          <CheckLine pass>Every new value is a named token, used through a utility.</CheckLine>
          <CheckLine pass>Light and dark both pass the contrast audit; focus is visible.</CheckLine>
          <CheckLine pass>No raw colour, radius, shadow or duration in the component.</CheckLine>
          <CheckLine pass>390 / 768 / 1440: no horizontal scroll, no console errors.</CheckLine>
          <CheckLine pass>tsc and vitest pass after structural changes.</CheckLine>
          <CheckLine pass>The docs page and DESIGN_RULES.md state the same rule.</CheckLine>
        </div>
      </Section>
    </div>
  )
}
