import * as React from 'react'

import {
  ArrowRightIcon,
  BellIcon,
  CalendarIcon,
  CheckIcon,
  CircleDotIcon,
  CopyIcon,
  InboxIcon,
  LayersIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  StarIcon,
  UserIcon,
  XIcon,
} from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Kbd } from '#/components/ui/kbd'
import { Switch } from '#/components/ui/switch'
import {
  COLOUR_GROUPS,
  DERIVATION_RULES,
  RADIX_STEPS,
  type ColourRole,
  type ContrastKey,
} from './colour-roles'
import { BASE_HEIGHTS, BASE_RADII, BASE_TYPE } from './tokens.generated'
import { RADIX_STEP_ROLES, TOKEN_AUDIT, accentPalette, grayPalette } from './token-data'
import { useLiveToken, TokenChip } from './LiveToken'
import { useResolvedTheme } from './use-theme'

function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-3">
      <h2 className="text-base font-semibold text-fg-1">{title}</h2>
      {children ? <div className="mt-1 max-w-3xl text-xs text-fg-3">{children}</div> : null}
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
  children: React.ReactNode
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

function RuleList({ items }: { items: readonly string[] }) {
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

function Scale({ label, steps, alpha }: { label: string; steps: string[]; alpha: string[] }) {
  return (
    <section className="min-w-0 rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-fg-1">{label}</h3>
        <span className="text-2xs text-fg-3">solid + alpha</span>
      </div>
      <div className="grid grid-cols-4 gap-1 sm:grid-cols-6 lg:grid-cols-12">
        {steps.map((value, index) => (
          <div key={index}>
            <div
              className="h-10 rounded-sm border-[0.5px] border-line-chip"
              style={{ background: value, borderColor: alpha[index] }}
              title={value}
            />
            <div className="mt-1 text-2xs leading-tight text-fg-3">
              <span className="mr-1 tabular-nums text-fg-2">{index + 1}</span>
              {RADIX_STEP_ROLES[index]}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function TokenSwatch({ token, className }: { token: string; className: string }) {
  const value = useLiveToken(token)
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        className={`size-6 shrink-0 rounded-sm border-[0.5px] border-line-chip ${className}`}
      />
      <span className="min-w-0">
        <span className="block truncate font-mono text-2xs text-fg-2">{token}</span>
        <span className="block truncate font-mono text-2xs text-fg-3">{value}</span>
      </span>
    </div>
  )
}

function TokenSwatchGrid({ label, tokens }: { label: string; tokens: [string, string][] }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-2xs font-medium text-fg-3">{label}</p>
      <div className="grid min-w-0 gap-x-4 gap-y-2 [grid-template-columns:repeat(auto-fill,minmax(150px,1fr))]">
        {tokens.map(([token, className]) => (
          <TokenSwatch key={token} token={token} className={className} />
        ))}
      </div>
    </div>
  )
}

const SURFACE_SWATCHES: [string, string][] = [
  ['--window', 'bg-window'],
  ['--panel', 'bg-panel'],
  ['--band', 'bg-band'],
  ['--raised', 'bg-raised'],
  ['--row-hover', 'bg-row-hover'],
  ['--nav-hover', 'bg-nav-hover'],
  ['--control', 'bg-control'],
  ['--control-hover', 'bg-control-hover'],
  ['--floating', 'bg-floating'],
  ['--select', 'bg-select'],
  ['--nav-active', 'bg-nav-active'],
  ['--highlight', 'bg-highlight'],
  ['--selected', 'bg-selected'],
  ['--sunken', 'bg-sunken'],
]

const TEXT_SWATCHES: [string, string][] = [
  ['--fg-1', 'bg-fg-1'],
  ['--fg-2', 'bg-fg-2'],
  ['--fg-3', 'bg-fg-3'],
  ['--fg-4', 'bg-fg-4'],
  ['--fg-nav', 'bg-fg-nav'],
  ['--fg-icon', 'bg-fg-icon'],
]

const BORDER_SWATCHES: [string, string][] = [
  ['--line-panel', 'bg-line-panel'],
  ['--line-chip', 'bg-line-chip'],
  ['--line-block', 'bg-line-block'],
  ['--line-table', 'bg-line-table'],
  ['--line-floating', 'bg-line-floating'],
  ['--line-inline', 'bg-line-inline'],
]

const SEMANTIC_SWATCHES: [string, string][] = [
  ['--primary', 'bg-primary'],
  ['--primary-foreground', 'bg-primary-foreground'],
  ['--destructive', 'bg-destructive'],
  ['--success', 'bg-success'],
  ['--ring', 'bg-ring'],
  ['--chart-1', 'bg-chart-1'],
  ['--chart-2', 'bg-chart-2'],
  ['--chart-3', 'bg-chart-3'],
  ['--chart-4', 'bg-chart-4'],
  ['--chart-5', 'bg-chart-5'],
]

const CONTENT_SWATCHES: [string, string][] = [
  ['--c-neutral', 'bg-c-neutral'],
  ['--c-slate', 'bg-c-slate'],
  ['--c-indigo', 'bg-c-indigo'],
  ['--c-cyan', 'bg-c-cyan'],
  ['--c-green', 'bg-c-green'],
  ['--c-yellow', 'bg-c-yellow'],
  ['--c-orange', 'bg-c-orange'],
  ['--c-pink', 'bg-c-pink'],
  ['--c-red', 'bg-c-red'],
]

const STATUS_SWATCHES: [string, string][] = [
  ['--status-backlog', 'bg-status-backlog'],
  ['--status-todo', 'bg-status-todo'],
  ['--status-in-progress', 'bg-status-in-progress'],
  ['--status-done', 'bg-status-done'],
  ['--status-canceled', 'bg-status-canceled'],
  ['--priority-urgent', 'bg-priority-urgent'],
  ['--priority-bar-on', 'bg-priority-bar-on'],
  ['--priority-bar-off', 'bg-priority-bar-off'],
  ['--due-overdue', 'bg-due-overdue'],
  ['--due-soon', 'bg-due-soon'],
  ['--due-normal', 'bg-due-normal'],
  ['--label-dot', 'bg-label-dot'],
  ['--avatar', 'bg-avatar'],
  ['--toggle-off-track', 'bg-toggle-off-track'],
  ['--comment-highlight', 'bg-comment-highlight'],
  ['--scrollbar-thumb', 'bg-scrollbar-thumb'],
]

const MEDIA_SWATCHES: [string, string][] = [
  ['--on-solid', 'bg-on-solid'],
  ['--on-solid-2', 'bg-on-solid-2'],
  ['--on-solid-3', 'bg-on-solid-3'],
  ['--on-solid-line', 'bg-on-solid-line'],
  ['--on-solid-fill', 'bg-on-solid-fill'],
  ['--on-solid-fill-hover', 'bg-on-solid-fill-hover'],
]

const SYNTAX_SWATCHES: [string, string][] = [
  ['--syntax-keyword', 'bg-syntax-keyword'],
  ['--syntax-function', 'bg-syntax-function'],
  ['--syntax-string', 'bg-syntax-string'],
  ['--syntax-plain', 'bg-syntax-plain'],
  ['--syntax-comment', 'bg-syntax-comment'],
  ['--syntax-number', 'bg-syntax-number'],
  ['--syntax-punctuation', 'bg-syntax-punctuation'],
  ['--syntax-variable', 'bg-syntax-variable'],
  ['--syntax-type', 'bg-syntax-type'],
]

function contrastText(key: ContrastKey | undefined, theme: 'light' | 'dark') {
  if (!key) return '—'
  const audit = TOKEN_AUDIT[theme]
  const value =
    key === 'fg1'
      ? audit.text.fg1
      : key === 'fg2'
        ? audit.text.fg2
        : key === 'fg3'
          ? audit.text.fg3
          : key === 'fg4'
            ? audit.text.fg4
            : key === 'link'
              ? audit.text.link
              : key === 'onPrimary'
                ? audit.onPrimary
                : key === 'ring'
                  ? audit.boundaries.ring
                  : key === 'field'
                    ? audit.boundaries.field
                    : key === 'switchOff'
                      ? audit.boundaries.switchOff
                      : key === 'thumbRing'
                        ? audit.boundaries.thumbRing
                        : key === 'success'
                          ? audit.status.success
                          : key === 'warning'
                            ? audit.status.warning
                            : key === 'danger'
                              ? audit.status.danger
                              : key === 'info'
                                ? audit.status.info
                                : audit.syntaxMin
  return `${value.toFixed(2)}:1`
}

function RoleRow({ role }: { role: ColourRole }) {
  const live = useLiveToken(role.token)
  const theme = useResolvedTheme()
  const contrast = contrastText(role.contrastKey, theme)
  const passes =
    !role.contrastKey ||
    role.contrastKey === 'field' ||
    Number.parseFloat(contrast) >= (role.contrastKey.startsWith('fg') || role.contrastKey === 'link' || role.contrastKey === 'onPrimary' || ['success', 'warning', 'danger', 'info', 'syntaxMin'].includes(role.contrastKey) ? 4.5 : 3)
  return (
    <tr className="border-t-[0.5px] border-line-table align-top">
      <td className="py-2 pr-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-xs border-[0.5px] border-line-chip"
            style={{ background: `var(${role.token})` }}
          />
          <code className="text-2xs text-fg-1">{role.token}</code>
        </div>
        <span className="mt-0.5 block text-2xs tabular-nums text-fg-3">{live}</span>
      </td>
      <td className="py-2 pr-3 text-xs text-fg-2">{role.job}</td>
      <td className="py-2 pr-3 text-xs text-fg-3">{role.usedBy}</td>
      <td className="py-2 pr-3 text-xs text-fg-3">{role.never}</td>
      <td className="py-2 pr-3 font-mono text-2xs text-fg-2">{role.light}</td>
      <td className="py-2 pr-3 font-mono text-2xs text-fg-2">{role.dark}</td>
      <td className="py-2 whitespace-nowrap">
        <span className={passes ? 'text-2xs tabular-nums text-fg-2' : 'text-2xs tabular-nums text-destructive'}>
          {contrast}
        </span>
        {role.contrastNote ? (
          <span className="block text-2xs text-fg-3">{role.contrastNote}</span>
        ) : null}
      </td>
    </tr>
  )
}

const SCENE_GRADIENT =
  'bg-[radial-gradient(120%_90%_at_50%_30%,#3c414b_0%,#21242a_48%,#121316_100%)]'

const MEDIA_INK_SAMPLE: Array<{ token: string; className: string; note: string }> = [
  { token: '--on-solid', className: 'text-on-solid', note: '18.9:1' },
  { token: '--on-solid-2', className: 'text-on-solid-2', note: '12.2:1' },
  { token: '--on-solid-3', className: 'text-on-solid-3', note: '7.2:1' },
]

/** Live media-ink ramp over a dark scene gradient, with measured ratios. */
function MediaInkDemo() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className={`relative overflow-hidden rounded-xl p-4 ${SCENE_GRADIENT}`}>
        <p className="mb-3 text-2xs font-medium text-on-solid-3">
          Ink ramp over the scene
        </p>
        <div className="flex flex-col gap-2.5">
          {MEDIA_INK_SAMPLE.map(({ token, className, note }) => (
            <div key={token} className="flex items-baseline justify-between gap-3">
              <span className={`text-sm font-medium ${className}`}>
                The office is ready
              </span>
              <span className={`font-mono text-2xs tabular-nums ${className}`}>
                {token} · {note}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-chip border-[0.5px] border-on-solid-line px-2 py-0.5 text-2xs text-on-solid">
            line 0.25
          </span>
          <span className="rounded-chip bg-on-solid-fill px-2 py-0.5 text-2xs text-on-solid">
            fill 0.10
          </span>
          <span className="rounded-chip bg-on-solid-fill-hover px-2 py-0.5 text-2xs text-on-solid">
            fill-hover 0.15
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2 text-xs text-fg-2">
        <p>
          Media ink is a <strong className="text-fg-1">white ramp</strong>, not a
          light/dark pair: controls floating over imagery, video and 3D always sit
          on a dark backdrop, so a theme flip must not recolor them. The values are
          theme-invariant by design (see the media group below).
        </p>
        <p>
          Text roles hold <strong className="text-fg-1">≥ 4.5:1</strong> against
          <code className="text-fg-1"> --media-scrim</code>. The ratios above are
          measured on the scene; the worst case (the scrim over a pure-white frame)
          still clears the floor: <code className="text-fg-1">10.0 / 7.1 / 4.8:1</code>.
          Lines and fills are non-text and carry no ratio.
        </p>
      </div>
    </div>
  )
}

export function ColoursPage() {
  const theme = useResolvedTheme()
  const palettes = {
    gray: grayPalette(theme),
    accent: accentPalette(theme),
  }
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Colours">
        Radix Slate + Indigo, 12 steps per scale. A role is a job, not a hue: each
        token has one value per theme, states derive by one step, and dark is
        authored rather than inverted. Values below are read live from{' '}
        <code className="text-fg-2">tokens.css</code>; light and dark columns are the
        committed values. Contrast is quoted where a floor applies (text, boundaries,
        status, syntax); surface tints have no ratio.
      </PageHeader>

      <div className="grid gap-3">
        <Scale label="Gray scale" steps={palettes.gray.steps} alpha={palettes.gray.alpha} />
        <Scale label="Accent scale" steps={palettes.accent.steps} alpha={palettes.accent.alpha} />
      </div>

      <Section
        title="Radix step map"
        description="Each Radix step has a defined job. We reuse the job, not the whole scale: a role may point at an alpha step where the tint must compose."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium whitespace-nowrap">Step</th>
                <th className="pb-1 pr-3 font-medium">Job</th>
                <th className="pb-1 pr-3 font-medium">Neutral map</th>
                <th className="pb-1 pr-3 font-medium">Accent map</th>
                <th className="pb-1 font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {RADIX_STEPS.map((row) => (
                <tr key={row.step} className="border-t-[0.5px] border-line-table align-top">
                  <td className="py-1.5 pr-3 text-xs tabular-nums whitespace-nowrap text-fg-2">{row.step}</td>
                  <td className="py-1.5 pr-3 text-xs text-fg-2">{row.job}</td>
                  <td className="py-1.5 pr-3 font-mono text-2xs text-fg-3">{row.neutral}</td>
                  <td className="py-1.5 pr-3 font-mono text-2xs text-fg-3">{row.accent}</td>
                  <td className="py-1.5 text-xs text-fg-3">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {COLOUR_GROUPS.map((group) => (
        <Section key={group.id} title={group.label} description={group.description}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1040px] border-collapse text-left">
              <thead>
                <tr className="text-2xs font-medium text-fg-3">
                  <th className="pb-1 pr-3 font-medium">Token · live</th>
                  <th className="pb-1 pr-3 font-medium">Job</th>
                  <th className="pb-1 pr-3 font-medium">Used by</th>
                  <th className="pb-1 pr-3 font-medium">Never for</th>
                  <th className="pb-1 pr-3 font-medium">Light</th>
                  <th className="pb-1 pr-3 font-medium">Dark</th>
                  <th className="pb-1 font-medium">Contrast</th>
                </tr>
              </thead>
              <tbody>
                {group.roles.map((role) => (
                  <RoleRow key={role.token} role={role} />
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ))}

      <Section
        title="Derivation rules"
        description="How hover, pressed, selected and disabled are made — and what is never allowed to change."
      >
        <RuleList items={DERIVATION_RULES} />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            '--row-hover',
            '--nav-active',
            '--selected',
            '--control',
            '--control-hover',
            '--primary',
            '--primary-hover',
            '--primary-pressed',
          ].map((token) => (
            <TokenChip key={token} token={token} />
          ))}
        </div>
      </Section>

      <Section
        title="The field-border exception"
        description="Read this before “fixing” a field border."
      >
        <div className="grid gap-2 text-xs text-fg-2 sm:grid-cols-2">
          <p>
            Fields, selects and textareas use <code className="text-fg-1">--line-block</code>{' '}
            (Slate 6), the same value as the outline button. The rest border sits below
            3:1 by choice so a field and a secondary button read as one object class.
            Focus is what makes the field unmistakable.
          </p>
          <p>
            Never compensate by darkening the rest border or weakening the focus ring.
            Focus becomes a <code className="text-fg-1">--ring</code> border plus the 1px
            focus line, which stays at or above 3:1 against the panel.
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="outline">Field · Slate 6</Badge>
          <Badge variant="outline">Outline button · Slate 6</Badge>
          <Badge variant="secondary">Focus · Indigo 9</Badge>
        </div>
      </Section>

      <Section
        title="Every token at a glance"
        description="The complete board, read live from the active theme: surfaces, ink, hairlines, semantic roles, the content palette, status and code syntax. Values are the raw custom properties, not hand-copied hex."
      >
        <div className="grid gap-4">
          <TokenSwatchGrid label="Surfaces" tokens={SURFACE_SWATCHES} />
          <TokenSwatchGrid label="Text roles" tokens={TEXT_SWATCHES} />
          <TokenSwatchGrid label="Borders (0.5px hairlines)" tokens={BORDER_SWATCHES} />
          <TokenSwatchGrid label="Semantic and chart series" tokens={SEMANTIC_SWATCHES} />
          <TokenSwatchGrid label="Content palette" tokens={CONTENT_SWATCHES} />
          <TokenSwatchGrid label="Status, priority, due" tokens={STATUS_SWATCHES} />
          <TokenSwatchGrid label="Code syntax" tokens={SYNTAX_SWATCHES} />
          <TokenSwatchGrid label="Media ink (theme-invariant)" tokens={MEDIA_SWATCHES} />
        </div>
      </Section>

      <Section
        title="Media ink and scrims"
        description="A second, theme-invariant ink ramp for UI that floats over imagery, video and the 3D room. --on-solid is the primary; -2 and -3 step the ink; line and fill cover the structure."
      >
        <MediaInkDemo />
      </Section>
    </div>
  )
}

const RADIUS_ROWS: Array<{ token: string; value: number; usedBy: string }> = [
  { token: '--radius-xs', value: 4, usedBy: 'Tiny in-content controls' },
  { token: '--radius-check', value: 4, usedBy: 'Checkbox' },
  { token: '--radius-sm', value: 6, usedBy: 'Code block, table, chip, small media' },
  { token: '--radius-md', value: 8, usedBy: 'Row, input, select, tooltip, menu item' },
  { token: '--radius-lg', value: 10, usedBy: 'Grouped list, settings popover' },
  { token: '--radius-xl', value: 14, usedBy: 'Menu, popover, dialog, command palette, toast' },
  { token: '--radius-hero', value: 18, usedBy: 'The one creation modal' },
  { token: '--radius-empty', value: 12, usedBy: 'Empty-state container' },
  { token: '--radius-bubble', value: 10, usedBy: 'Chat bubble' },
]

const ACTION_ROWS: Array<{ height: string; token: string; value: number }> = [
  { height: '20–24', token: '--radius-action-24', value: 6 },
  { height: '28', token: '--radius-action-28', value: 8 },
  { height: '32', token: '--radius-action-32', value: 10 },
]

export function RadiusPage() {
  const tokens = Object.keys(BASE_RADII).filter((token) => token.startsWith('--radius'))
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Radius">
        One base, everything derived. Base radius 10px · actions follow their
        height · containers follow the scale · floating surfaces grow with distance
        from the page · nested corners subtract the padding · nothing is fully round
        except radio.
      </PageHeader>

      <Section
        title="The scale"
        description="Every value is baked from --radius: 10px. Changing the base changes the system; never pick a corner by eye."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Token</th>
                <th className="pb-1 pr-3 font-medium">Value</th>
                <th className="pb-1 font-medium">Used by</th>
              </tr>
            </thead>
            <tbody>
              {RADIUS_ROWS.map((row) => (
                <tr key={row.token} className="border-t-[0.5px] border-line-table">
                  <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{row.token}</td>
                  <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-2">{row.value}px</td>
                  <td className="py-1.5 text-xs text-fg-3">{row.usedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Actions follow height"
        description="A taller action gets a larger corner, but never a pill. The two control ladders (28 and 32) keep buttons and fields visibly different objects."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-left">
              <thead>
                <tr className="text-2xs font-medium text-fg-3">
                  <th className="pb-1 pr-3 font-medium">Height</th>
                  <th className="pb-1 pr-3 font-medium">Token</th>
                  <th className="pb-1 font-medium">Radius</th>
                </tr>
              </thead>
              <tbody>
                {ACTION_ROWS.map((row) => (
                  <tr key={row.token} className="border-t-[0.5px] border-line-table">
                    <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-2">{row.height}px</td>
                    <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{row.token}</td>
                    <td className="py-1.5 text-xs tabular-nums text-fg-2">{row.value}px</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button size="xs" variant="secondary">24 · 6</Button>
              <Button size="default" variant="secondary">28 · 8</Button>
              <Button size="lg" variant="secondary">32 · 10</Button>
            </div>
            <p className="mt-2 text-2xs text-fg-3">
              Chips/badges use --radius-chip (6). Never stretch a 28 control to fill a
              32 slot; use the 32 variant.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Nested corners"
        description="Inner = outer − padding, clamped to at least 2px. Concentric corners look parallel; equal corners look pinched."
      >
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            ['Menu item', '14 − 6 = 8', 'rounded-xl p-1.5 → rounded-menu-item'],
            ['Row in a card', '10 − 1 = 9', 'rounded-lg → rounded-card-row'],
            ['Media in a chip', '6 − 6 → 2', 'rounded-chip → rounded-chip-media'],
          ].map(([label, formula, classes]) => (
            <div key={label} className="rounded-lg border-[0.5px] border-line-chip bg-raised p-2.5">
              <p className="text-xs font-medium text-fg-1">{label}</p>
              <p className="mt-0.5 font-mono text-2xs text-fg-2">{formula}</p>
              <p className="mt-0.5 font-mono text-2xs text-fg-3">{classes}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Nothing fully round, except radio"
        description="Radius stays below half the element’s smaller rendered side. The only exception is the radio button and its indicator; a radio is distinguished from a checkbox by its inner dot, not by being round."
      >
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch defaultChecked aria-label="Switch corner example" />
            <span className="text-2xs text-fg-3">track 6 · thumb 4</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-avatar bg-avatar text-center text-2xs text-on-solid">MW</span>
            <span className="text-2xs text-fg-3">avatar 6</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-dot bg-label-dot" />
            <span className="text-2xs text-fg-3">dot 2</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>K</Kbd>
            <span className="text-2xs text-fg-3">keycap 4</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-3.5 rounded-radio border-[0.5px] border-primary bg-primary p-0.5">
              <span className="block size-full rounded-radio bg-primary-foreground" />
            </span>
            <span className="text-2xs text-fg-3">radio 9999 (the one exception)</span>
          </div>
        </div>
      </Section>

      <Section title="Live values" description="Every radius token, read from the active theme.">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {tokens.map((token) => (
            <RadiusSwatch key={token} token={token} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function RadiusSwatch({ token }: { token: string }) {
  const value = useLiveToken(token)
  return (
    <div className="rounded-xl border-[0.5px] border-line-panel bg-panel p-2">
      <div
        className="mb-2 h-12 w-full border-[0.5px] border-line-chip bg-control"
        style={{ borderRadius: value === '—' ? 0 : value }}
      />
      <code className="block truncate text-2xs text-fg-2">{token}</code>
      <span className="text-2xs tabular-nums text-fg-3">{value}</span>
    </div>
  )
}

export function TypographyPage() {
  const rows = [
    ['--text-2xs', '11 / 16', 'Dense metadata, keycap labels'],
    ['--text-xs', '12 / 16', 'Button labels, table cells, meta'],
    ['--text-sm', '13 / 20', 'The UI default: rows, fields, menus'],
    ['--text-base', '15 / 24', 'Reading copy, prose, editor body'],
  ]
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Typography">
        Type is not changed by the palette. UI text stays Geist 13/450; prose keeps
        its reading measure and mono code. Hierarchy comes from size and the ink
        ladder, never from colour.
      </PageHeader>
      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Type scale" description="Line height is part of the token. UI weight 450; labels and titles 500; headings 600.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[360px] border-collapse text-left">
              <thead>
                <tr className="text-2xs font-medium text-fg-3">
                  <th className="pb-1 pr-3 font-medium">Token</th>
                  <th className="pb-1 pr-3 font-medium">Size / line</th>
                  <th className="pb-1 font-medium">Used by</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([token, size, usedBy]) => (
                  <tr key={token} className="border-t-[0.5px] border-line-table">
                    <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{token}</td>
                    <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-2">{size}</td>
                    <td className="py-1.5 text-xs text-fg-3">{usedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <TokenChip token="--font-weight-ui" />
            <TokenChip token="--tracking-body" />
            <TokenChip token="--tracking-display" />
          </div>
        </Section>
        <section className="rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
          <p className="text-3xl font-semibold tracking-display text-fg-1">Display 30/600</p>
          <p className="mt-2 text-xl font-semibold tracking-display text-fg-1">Heading 20/600</p>
          <p className="mt-2 text-base text-fg-2">
            Body 15/24. The quick brown fox jumps over the lazy dog.
          </p>
          <p className="mt-1 text-sm text-fg-2">UI 13/20. Dense interface copy and row titles.</p>
          <p className="mt-1 text-xs text-fg-3">Meta 12/16 · 450 weight · secondary ink.</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-fg-3">
            <Kbd>⌘</Kbd><Kbd>K</Kbd> keycaps use the keycap role radius.
          </div>
        </section>
      </div>
      <Section title="Rules" description="What keeps the type system from drifting.">
        <RuleList
          items={[
            'UI default is 13/20 at weight 450; 12/16 labels; 11/16 dense metadata. Body copy is 15/24.',
            'Tracking is neutral at 12 and below: -0.1px on 15px body, -0.16px on display.',
            'Reading measure is 805px (--measure); editor and article prose share it.',
            'Mono is used for code, tokens and tabular values — not for prose emphasis or UI labels.',
            'Never colour text to create hierarchy; use the fg ladder.',
          ]}
        />
      </Section>

      <Section
        title="Serif, mono and typeset"
        description="Geist Variable for UI, Noto Serif for content headings, JetBrains Mono for code. The docs profile is the reference for long-form content."
      >
        <div className="grid gap-3 lg:grid-cols-2">
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
            <p className="text-2xs font-medium text-fg-3">Noto Serif — font-heading</p>
            <p className="mt-2 font-heading text-2xl font-semibold text-fg-1">
              Heading in serif
            </p>
            <p className="mt-1 font-heading text-base text-fg-2">
              Body companion in Noto Serif, used by content typeset.
            </p>
          </div>
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-3 font-mono text-xs text-fg-2">
            <p className="mb-2 font-sans text-2xs font-medium text-fg-3">
              JetBrains Mono — font-mono
            </p>
            <p>const theme = tokens.resolve(mode)</p>
            <p className="text-fg-3">{'// 0123456789 — lch(97.94 0.5 282)'}</p>
          </div>
        </div>
        <div className="mt-3 rounded-lg border-[0.5px] border-line-chip p-3">
          <p className="mb-2 text-2xs font-medium text-fg-3">
            Typeset sample (docs profile)
          </p>
          <div className="typeset typeset-docs max-w-[37em]">
            <h1>Typeset heading</h1>
            <p>
              Body copy at the content measure. Inline code like{' '}
              <code>bg-control</code> sits inside running text, and{' '}
              <a href="#typography">a link</a> lifts one rung on hover.
            </p>
            <h2>Second level</h2>
            <p>
              Lists keep the density of the surrounding copy without adding extra
              margins between items.
            </p>
            <ul>
              <li>Tokens resolve per theme, never hard-coded</li>
              <li>Hairline borders at 0.5px everywhere</li>
              <li>Weights: 450 base, 500 labels, 600 headings</li>
            </ul>
            <blockquote>
              A short pull quote from the docs profile of the typeset stylesheet.
            </blockquote>
          </div>
        </div>
      </Section>
    </div>
  )
}

const HEIGHT_ROWS: Array<{ token: string; usedBy: string }> = [
  { token: '--h-chip', usedBy: 'Chips, breadcrumbs, small badges' },
  { token: '--h-toolbar', usedBy: 'Editor toolbar' },
  { token: '--h-control', usedBy: 'Default control: buttons, tabs, inputs, nav rows' },
  { token: '--h-select', usedBy: 'Select trigger' },
  { token: '--h-control-lg', usedBy: 'Large control: settings, page pills' },
  { token: '--h-group', usedBy: 'Group header row' },
  { token: '--h-header', usedBy: 'App header' },
  { token: '--h-row', usedBy: 'List row' },
  { token: '--h-row-lg', usedBy: 'Large list row' },
]

export function SpacingPage() {
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Spacing and density">
        A 4px rhythm and two control ladders. 28 is the default control; 32 is the
        large control; 24 is the chip. The palette does not change spacing, so these
        are the committed measurements.
      </PageHeader>

      <Section
        title="The height ladder"
        description="Every height and inset is a multiple of 4. A 32-high field and a 28-high button must read as different objects."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Token</th>
                <th className="pb-1 pr-3 font-medium">Value</th>
                <th className="pb-1 font-medium">Used by</th>
              </tr>
            </thead>
            <tbody>
              {HEIGHT_ROWS.map((row) => (
                <tr key={row.token} className="border-t-[0.5px] border-line-table">
                  <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{row.token}</td>
                  <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-2">
                    {BASE_HEIGHTS[row.token] ?? '—'}px
                  </td>
                  <td className="py-1.5 text-xs text-fg-3">{row.usedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Heights and gaps, drawn"
        description="The same ladder and the 4px scale as measured bars, so a 24 and a 28 never read as the same object."
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <p className="text-2xs font-medium text-fg-3">Control heights</p>
            {[
              ['h-chip', 24],
              ['h-toolbar', 26],
              ['h-control', 28],
              ['h-select', 30],
              ['h-control-lg', 32],
            ].map(([className, px]) => (
              <div key={className} className="flex items-center gap-2">
                <span
                  className={`w-16 shrink-0 rounded-sm border-[0.5px] border-line-chip bg-control ${className}`}
                />
                <span className="font-mono text-2xs text-fg-3">
                  {className} · {px}px
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-2xs font-medium text-fg-3">Row heights</p>
            {[
              ['h-group', 36],
              ['h-row', 44],
              ['h-row-lg', 48],
            ].map(([className, px]) => (
              <div key={className} className="flex items-center gap-2">
                <span
                  className={`w-16 shrink-0 rounded-sm border-[0.5px] border-line-chip bg-control ${className}`}
                />
                <span className="font-mono text-2xs text-fg-3">
                  {className} · {px}px
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-2xs font-medium text-fg-3">Gap scale</p>
            {[
              ['gap-1', 4],
              ['gap-1.5', 6],
              ['gap-2', 8],
              ['gap-3', 12],
              ['gap-4', 16],
              ['gap-6', 24],
            ].map(([className, px]) => (
              <div key={className} className="flex items-center gap-2">
                <span className={`flex w-16 shrink-0 items-center ${className}`}>
                  <span className="size-2 rounded-xs bg-control" />
                  <span className="size-2 rounded-xs bg-control" />
                </span>
                <span className="font-mono text-2xs text-fg-3">
                  {className} · {px}px
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="The two ladders" description="Side by side, never mixed.">
          <div className="rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
            <div className="flex flex-wrap items-end gap-2">
              <Button size="xs" variant="outline">24</Button>
              <Button size="default" variant="outline">28</Button>
              <Button size="lg" variant="outline">32</Button>
            </div>
            <p className="mt-2 text-2xs text-fg-3">
              24 → px-2 · 28 → px-2.5 · 32 → px-3. Padding is ≈0.35 × height.
            </p>
          </div>
          <div className="mt-2 rounded-lg border-[0.5px] border-line-chip p-2.5">
            <p className="text-xs font-medium text-fg-1">Never stretch a ladder</p>
            <p className="mt-0.5 text-2xs text-fg-3">
              A 28-high control in a 32 slot uses the 32 variant, not a stretched 28.
            </p>
          </div>
        </Section>

        <Section title="The 4px rhythm" description="One scale for gaps, padding and inset; choose the step by relationship, not by feel.">
          <div className="flex flex-col gap-2">
            {[4, 8, 12, 16, 24, 32].map((size) => (
              <div key={size} className="flex items-center gap-3 text-2xs text-fg-3">
                <span className="w-6 tabular-nums">{size}</span>
                <span className="h-2 bg-fg-3/30" style={{ width: size * 4 }} />
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Layout" description="Committed measurements used by the shell and reading pages.">
          <div className="flex flex-wrap gap-1.5">
            {['--panel-inset', '--measure', '--h-header', '--hairline'].map((token) => (
              <TokenChip key={token} token={token} />
            ))}
          </div>
          <p className="mt-2 text-xs text-fg-3">
            Panel inset 8 · reading measure 805 · header 44 · hairline 0.5. Dialog
            body 16 16 24; grid cells 0 12; field label gap 4.
          </p>
        </Section>
        <Section title="Type in the rhythm" description="Type tokens are part of density, not a separate foundation.">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-chip bg-control px-2 py-0.5 text-2xs text-fg-2">
              11/16
            </span>
            <span className="rounded-chip bg-control px-2 py-0.5 text-xs text-fg-2">
              12/16
            </span>
            <span className="rounded-chip bg-control px-2 py-0.5 text-sm text-fg-2">
              13/20
            </span>
            <span className="rounded-chip bg-control px-2 py-0.5 text-base text-fg-2">
              15/24
            </span>
          </div>
          <p className="mt-2 text-xs text-fg-3">
            UI weight {BASE_TYPE.uiWeight}, labels {BASE_TYPE.mediumWeight}, headings{' '}
            {BASE_TYPE.semiboldWeight}.
          </p>
        </Section>
      </div>
    </div>
  )
}

const ELEVATION_SHADOWS: Array<{ className: string; name: string; note: string }> = [
  { className: 'shadow-panel', name: 'panel', note: 'app panel' },
  { className: 'shadow-button', name: 'button', note: 'primary buttons, switch thumb' },
  { className: 'shadow-menu', name: 'menu', note: 'menus, popovers, tooltips, toasts' },
  { className: 'shadow-inline', name: 'inline', note: 'inline toolbars' },
  { className: 'shadow-modal', name: 'modal', note: 'dialogs, command palette' },
  { className: 'shadow-card-ring', name: 'card-ring', note: 'board cards (no border)' },
]

const ELEVATION_ROWS: Array<{ token: string; usedBy: string }> = [
  { token: '--elev-panel', usedBy: 'Content panel inset over the window' },
  { token: '--elev-button', usedBy: 'Primary and raised controls' },
  { token: '--elev-menu', usedBy: 'Menus, popovers, tooltips, hover cards, toasts' },
  { token: '--elev-modal', usedBy: 'Dialogs, command palette, creation modal' },
  { token: '--elev-inline', usedBy: 'Inline toolbars and link cards' },
  { token: '--elev-card-ring', usedBy: 'Board cards (ring, no border)' },
]

export function ElevationPage() {
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Elevation">
        Pages are flat; elevation starts at controls. Five black-alpha stacks,
        smallest for a control and largest for a modal. Light lifts with shadow;
        dark lifts with value and keeps a tighter shadow.
      </PageHeader>

      <Section title="The five stacks" description="A floating surface carries its --line-floating border and exactly one shadow. Do not stack shadows to prove depth.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Token</th>
                <th className="pb-1 pr-3 font-medium">Layer</th>
                <th className="pb-1 font-medium">Used by</th>
              </tr>
            </thead>
            <tbody>
              {ELEVATION_ROWS.map((row) => (
                <tr key={row.token} className="border-t-[0.5px] border-line-table">
                  <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{row.token}</td>
                  <td className="py-1.5 pr-3 text-xs text-fg-2">
                    {row.token === '--elev-card-ring' ? 'ring' : row.token.replace('--elev-', '')}
                  </td>
                  <td className="py-1.5 text-xs text-fg-3">{row.usedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ELEVATION_ROWS.map((row) => (
            <ElevationSample key={row.token} token={row.token} />
          ))}
        </div>
      </Section>

      <Section
        title="On panel and on raised"
        description="The same shadow reads differently on --panel and --raised, so compare both before choosing a rung."
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {[
            ['On bg-panel', 'bg-panel'],
            ['On bg-raised', 'bg-raised'],
          ].map(([label, surface]) => (
            <div key={label} className={`rounded-lg border-[0.5px] border-line-chip p-3 ${surface}`}>
              <p className="mb-2 text-2xs font-medium text-fg-3">{label}</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {ELEVATION_SHADOWS.map((shadow) => (
                  <div key={shadow.name} className="flex flex-col items-center gap-1">
                    <span
                      aria-hidden="true"
                      className={`size-12 rounded-md bg-raised ${shadow.className}`}
                    />
                    <span className="font-mono text-2xs text-fg-3">{shadow.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-2 grid gap-1 text-xs text-fg-3 sm:grid-cols-2">
          {ELEVATION_SHADOWS.map((shadow) => (
            <li key={shadow.name}>
              <span className="font-mono text-2xs text-fg-2">shadow-{shadow.name}</span>
              {' — '}
              {shadow.note}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Light and dark" description="The same surface role, authored twice.">
        <div className="grid gap-2 text-xs text-fg-2 sm:grid-cols-2">
          <p>
            In light, --floating is #fcfcfd — the page colour — and only the shadow
            proves it floats. In dark, --floating is #212225, one step above the panel
            (#18191b), so it separates with the shadow switched off.
          </p>
          <p>
            The dark ladder is strict: window #111113 → panel #18191b → floating/raised
            #212225. Never compute a dark surface by flipping a light value.
          </p>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['--elev-panel', '--elev-button', '--elev-menu', '--elev-modal', '--elev-inline'].map(
            (token) => (
              <TokenChip key={token} token={token} />
            )
          )}
        </div>
      </Section>
    </div>
  )
}

function ElevationSample({ token }: { token: string }) {
  const value = useLiveToken(token)
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
      <div
        className="mb-3 grid h-20 place-items-center rounded-xl border-[0.5px] border-line-floating bg-floating text-xs text-fg-3"
        style={{ boxShadow: value === '—' ? undefined : value }}
      >
        Floating surface
      </div>
      <code className="block text-2xs text-fg-2">{token}</code>
      <span className="block truncate text-2xs text-fg-3">{value}</span>
    </div>
  )
}

const ANIMATIONS: { id: string; label: string; className: string }[] = [
  { id: 'pop-in', label: 'pop-in', className: 'animate-pop-in' },
  { id: 'pop-out', label: 'pop-out', className: 'animate-pop-out' },
  { id: 'dialog-in', label: 'dialog-in', className: 'animate-dialog-in' },
  { id: 'toast-in', label: 'toast-in', className: 'animate-toast-in' },
]

const MOTION_ROWS: Array<{ interaction: string; value: string; token: string }> = [
  { interaction: 'Hover in', value: '0ms', token: '--dur-instant' },
  { interaction: 'Hover out', value: '150ms', token: '--dur-hover-out' },
  { interaction: 'Chips, tabs, small fades', value: '100ms', token: '--dur-quick' },
  { interaction: 'Dialogs, panels', value: '250ms', token: '--dur-regular' },
  { interaction: 'Larger transitions', value: '350ms', token: '--dur-slow' },
  { interaction: 'Menu / popover / tooltip in', value: '90ms', token: '--dur-pop-in' },
  { interaction: 'Menu / popover / tooltip out', value: '130ms', token: '--dur-pop-out' },
  { interaction: 'Toast in', value: '400ms', token: '--dur-toast' },
  { interaction: 'Dialog exit', value: '300ms', token: '--dur-dialog-out' },
  { interaction: 'Dialog backdrop exit', value: '280ms', token: '--dur-dialog-backdrop-out' },
  { interaction: 'Progress indeterminate sweep', value: '1400ms', token: '--dur-indeterminate' },
]

const MOTION_TOKENS = [
  '--dur-instant',
  '--dur-quick',
  '--dur-hover-out',
  '--dur-regular',
  '--dur-slow',
  '--dur-pop-in',
  '--dur-pop-out',
  '--dur-toast',
  '--dur-dialog-out',
  '--dur-dialog-backdrop-out',
  '--dur-indeterminate',
  '--ease-pop',
  '--ease-out-expo',
  '--ease-press',
  '--ease-overshoot',
]

export function MotionPage() {
  const [animation, setAnimation] = React.useState<string | null>(null)

  function replay(id: string) {
    // Force a remount so the animation replays even on repeat clicks.
    setAnimation(null)
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimation(id)))
  }

  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Motion">
        Controls answer instantly and settle gently: hover in is 0ms, hover out
        150ms. Floating layers arrive fast and leave quickly. Every duration
        collapses to 0ms under prefers-reduced-motion.
      </PageHeader>

      <Section title="Durations by interaction" description="Use the token, not a hand-typed millisecond value.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="text-2xs font-medium text-fg-3">
                <th className="pb-1 pr-3 font-medium">Interaction</th>
                <th className="pb-1 pr-3 font-medium">Duration</th>
                <th className="pb-1 font-medium">Token</th>
              </tr>
            </thead>
            <tbody>
              {MOTION_ROWS.map((row) => (
                <tr key={row.token} className="border-t-[0.5px] border-line-table">
                  <td className="py-1.5 pr-3 text-xs text-fg-2">{row.interaction}</td>
                  <td className="py-1.5 pr-3 text-xs tabular-nums text-fg-2">{row.value}</td>
                  <td className="py-1.5 font-mono text-2xs text-fg-3">{row.token}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 grid gap-2 text-xs text-fg-2 sm:grid-cols-2">
          <p>
            Easings: --ease-out-expo (entrances), --ease-press (controls),
            --ease-pop (floating surfaces, critically damped), and the two dialog
            springs for exits.
          </p>
          <p>
            Popovers enter at scale .98 + fade. Menus leave with --dur-pop-out.
            Dialogs use the spring pair. Accordions resize over 100–180ms and chevrons
            rotate over 100ms; tooltips open after ≈440ms and close instantly. Never
            animate a path that ignores reduced motion.
          </p>
        </div>
      </Section>

      <div className="grid gap-3 lg:grid-cols-2">
        <Section title="Replay" description="The four entrance/exit curves, live.">
          <div className="flex h-28 items-center justify-center rounded-md border-[0.5px] border-line-chip bg-sunken">
            {animation ? (
              <div
                key={animation}
                className={`flex h-16 w-28 items-center justify-center rounded-md border-[0.5px] border-line-chip bg-raised text-xs font-medium text-fg-2 shadow-menu ${
                  ANIMATIONS.find((item) => item.id === animation)?.className ?? ''
                }`}
              >
                {animation}
              </div>
            ) : (
              <span className="text-xs text-fg-4">idle</span>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ANIMATIONS.map((item) => (
              <Button key={item.id} variant="secondary" size="xs" onClick={() => replay(item.id)}>
                {item.label}
              </Button>
            ))}
          </div>
        </Section>
        <Section title="Hover" description="The one place the in/out asymmetry is visible.">
          <button
            type="button"
            className="h-control rounded-action-28 bg-control px-2.5 text-xs font-medium text-fg-2 outline-none transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:duration-instant"
          >
            Hover me
          </button>
          <p className="mt-2 text-xs text-fg-3">
            The fill snaps in on hover and fades out over --dur-hover-out. The same
            rule applies to selection and press; no motion on a state change.
          </p>
        </Section>
      </div>

      <Section title="Tokens and easings" description="Read live from tokens.css.">
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {MOTION_TOKENS.map((token) => (
            <TokenChip key={token} token={token} />
          ))}
        </div>
      </Section>
    </div>
  )
}

const ICON_SIZES: Array<{ size: string; className: string; usedBy: string }> = [
  { size: '12', className: 'size-3', usedBy: 'Dense metadata, inside a 24px chip' },
  { size: '14', className: 'size-3.5', usedBy: 'Default inline and control icon' },
  { size: '16', className: 'size-4', usedBy: 'Toolbar, button, menu item' },
  { size: '20', className: 'size-5', usedBy: 'Empty state, nav object' },
]

export function IconsPage() {
  const icons = [
    ['Search', SearchIcon],
    ['Inbox', InboxIcon],
    ['Bell', BellIcon],
    ['Calendar', CalendarIcon],
    ['Check', CheckIcon],
    ['Circle', CircleDotIcon],
    ['Copy', CopyIcon],
    ['Layers', LayersIcon],
    ['Plus', PlusIcon],
    ['Settings', SettingsIcon],
    ['Star', StarIcon],
    ['User', UserIcon],
    ['ArrowRight', ArrowRightIcon],
  ] as const
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title="Icons">
        Hugeicons, stroke-rounded, one family through the Icon wrapper. Sizes follow
        the job; stroke stays 2 on the 24×24 grid. Icons take ink tokens and never
        introduce a colour the text beside them does not have.
      </PageHeader>

      <Section title="Sizes" description="Pick by density, never to fill a box.">
        <div className="grid gap-2 sm:grid-cols-2">
          {ICON_SIZES.map((row) => (
            <div
              key={row.size}
              className="flex items-center gap-3 rounded-lg border-[0.5px] border-line-chip bg-raised p-2.5"
            >
              <span className="grid size-8 place-items-center rounded-md bg-control">
                <SearchIcon className={row.className} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-fg-1">{row.size}px</p>
                <p className="text-2xs text-fg-3">{row.usedBy}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rules" description="What keeps icons consistent across every family.">
        <RuleList
          items={[
            'Hugeicons only, through the Icon wrapper in src/components/icons/icon.tsx. Never import a raw icon set in a component.',
            'Stroke 2 on the 24×24 grid. At 14px that renders ≈1.17 device px; at 16px ≈1.33.',
            'Ink: --fg-3 for decorative icons, --fg-1 or the surrounding text colour when the icon carries the action.',
            'An icon-only control needs a real aria-label, a 28px minimum hit area and the tooltip pattern.',
            'Do not mix families, sizes or colours in one row; the label sets the ink.',
          ]}
        />
      </Section>

      <Section title="Specimen" description="The mapped set at a glance. Click to copy the name.">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {icons.map(([label, Icon]) => (
            <button
              key={label}
              type="button"
              className="flex flex-col items-center gap-2 rounded-xl border-[0.5px] border-line-panel bg-panel p-3 text-fg-2 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
              onClick={() => navigator.clipboard?.writeText(label).catch(() => {})}
            >
              <Icon className="size-4" />
              <span className="text-2xs text-fg-3">{label}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">14px control</Badge>
          <Badge variant="outline">16px menu</Badge>
          <Button size="xs" variant="outline"><PlusIcon /> Add</Button>
          <span className="inline-flex items-center gap-1 text-2xs text-fg-3">
            <XIcon className="size-3" /> decorative
          </span>
        </div>
      </Section>
    </div>
  )
}
