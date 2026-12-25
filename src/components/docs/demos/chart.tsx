import type * as React from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '#/components/ui/chart'

const SERIES = [
  { key: 'design', label: 'Design' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'platform', label: 'Platform' },
  { key: 'docs', label: 'Docs' },
  { key: 'support', label: 'Support' },
  { key: 'ai', label: 'AI' },
] as const

const data = [
  { month: 'Feb', design: 6, frontend: 14, backend: 11, mobile: 8, platform: 9, docs: 5, support: 7, ai: 4 },
  { month: 'Mar', design: 7, frontend: 16, backend: 13, mobile: 9, platform: 10, docs: 6, support: 8, ai: 5 },
  { month: 'Apr', design: 8, frontend: 17, backend: 12, mobile: 10, platform: 11, docs: 6, support: 9, ai: 5 },
  { month: 'May', design: 9, frontend: 20, backend: 15, mobile: 11, platform: 13, docs: 7, support: 10, ai: 6 },
  { month: 'Jun', design: 8, frontend: 19, backend: 14, mobile: 12, platform: 12, docs: 6, support: 11, ai: 7 },
  { month: 'Jul', design: 10, frontend: 21, backend: 16, mobile: 13, platform: 14, docs: 7, support: 12, ai: 8 },
  { month: 'Aug', design: 9, frontend: 20, backend: 15, mobile: 14, platform: 13, docs: 8, support: 13, ai: 8 },
  { month: 'Sep', design: 11, frontend: 23, backend: 18, mobile: 15, platform: 15, docs: 9, support: 14, ai: 9 },
  { month: 'Oct', design: 10, frontend: 22, backend: 17, mobile: 16, platform: 14, docs: 8, support: 15, ai: 9 },
  { month: 'Nov', design: 12, frontend: 24, backend: 19, mobile: 17, platform: 16, docs: 9, support: 16, ai: 10 },
]

const config = {
  design: { label: 'Design', color: 'var(--chart-1)' },
  frontend: { label: 'Frontend', color: 'var(--chart-2)' },
  backend: { label: 'Backend', color: 'var(--chart-3)' },
  mobile: { label: 'Mobile', color: 'var(--chart-4)' },
  platform: { label: 'Platform', color: 'var(--chart-5)' },
  docs: { label: 'Docs', color: 'var(--chart-6)' },
  support: { label: 'Support', color: 'var(--chart-7)' },
  ai: { label: 'AI', color: 'var(--chart-8)' },
} satisfies ChartConfig

const axis = (
  <>
    <CartesianGrid vertical={false} stroke="var(--line-panel)" />
    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
    <YAxis tickLine={false} axisLine={false} width={34} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} itemSorter={null} />
  </>
)

function Panel({
  title,
  hint,
  children,
}: {
  title: string
  hint: string
  children: React.ReactNode
}) {
  return (
    <section className="flex min-w-0 flex-col gap-1 rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-xs font-medium text-fg-2">{title}</h3>
        <span className="text-2xs text-fg-4 tabular-nums">{hint}</span>
      </div>
      {children}
    </section>
  )
}

export default function ChartDemo() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline gap-2">
        <h3 className="text-sm font-medium text-fg-1">Issues by team</h3>
        <span className="text-xs text-fg-3">Feb – Nov · eight categorical series</span>
        <span className="ml-auto text-2xs text-fg-3 tabular-nums">
          +92% volume since Feb
        </span>
      </div>

      <Panel title="Issues per team by month" hint="line · 8 series">
        <ChartContainer config={config} className="h-[230px] w-full">
          <LineChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
            {axis}
            {SERIES.map((series) => (
              <Line
                key={series.key}
                dataKey={series.key}
                type="monotone"
                stroke={`var(--color-${series.key})`}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </Panel>

      <div className="grid gap-2 md:grid-cols-2">
        <Panel title="Volume by team" hint="stacked bars · 8 series">
          <ChartContainer config={config} className="h-[210px] w-full">
            <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
              {axis}
              {SERIES.map((series) => (
                <Bar
                  key={series.key}
                  dataKey={series.key}
                  stackId="team"
                  fill={`var(--color-${series.key})`}
                  isAnimationActive={false}
                />
              ))}
            </BarChart>
          </ChartContainer>
        </Panel>
        <Panel title="Team mix" hint="stacked area · 8 series">
          <ChartContainer config={config} className="h-[210px] w-full">
            <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
              {axis}
              {SERIES.map((series) => (
                <Area
                  key={series.key}
                  dataKey={series.key}
                  stackId="team"
                  type="monotone"
                  stroke={`var(--color-${series.key})`}
                  fill={`var(--color-${series.key})`}
                  fillOpacity={0.24}
                  isAnimationActive={false}
                />
              ))}
            </AreaChart>
          </ChartContainer>
        </Panel>
      </div>

      <p className="text-xs text-fg-3">
        Hover any point or bar for its tooltip; the legend names all eight team
        colours. Radix steps are ordered so neighbouring series differ in hue and
        lightness in both themes.
      </p>
    </div>
  )
}
