import * as React from 'react'

import { Button } from '#/components/ui/button'
import {
  ActivityHeatmap,
  type HeatmapDay,
} from '#/components/ui/activity-heatmap'

const DAY = 86_400_000

function makeDays(from: string, to: string, seed: number): HeatmapDay[] {
  const start = Date.parse(`${from}T00:00:00Z`)
  const end = Date.parse(`${to}T00:00:00Z`)
  const days: HeatmapDay[] = []
  for (let epoch = start; epoch <= end; epoch += DAY) {
    const date = new Date(epoch)
    const weekday = date.getUTCDay()
    const week = Math.floor((epoch - start) / DAY / 7)
    let count = 0
    if (weekday !== 0 && weekday !== 6) {
      count = (seed + weekday * 3 + week * 5 + date.getUTCDate()) % 9
    }
    if ((date.getUTCDate() + seed) % 23 === 0) count += 9
    if (week % 13 === 6) count = Math.max(0, count - 5)
    if (weekday === 6) count = 0
    days.push({ date: date.toISOString().slice(0, 10), count })
  }
  return days
}

const DAYS_2026 = makeDays('2026-01-01', '2026-11-29', 4)
const DAYS_2025 = makeDays('2025-01-01', '2025-12-31', 11)
const REVIEWS = DAYS_2026.slice(-84).map((day, index) => ({
  date: day.date,
  count: index % 5 === 0 ? 0 : (day.count % 5) + (index % 3),
}))

export default function ActivityHeatmapDemo() {
  const [period, setPeriod] = React.useState<'2026' | '2025'>('2026')
  const [selected, setSelected] = React.useState<string | null>('2026-11-24')
  const [selectedReview, setSelectedReview] = React.useState<string | null>(null)
  const days = period === '2026' ? DAYS_2026 : DAYS_2025

  return (
    <div className="flex flex-col gap-4">
      <ActivityHeatmap
        days={days}
        label={`Contributions in ${period}`}
        period={period}
        unit={{ one: 'contribution', other: 'contributions' }}
        selectedDate={selected}
        onSelectDate={setSelected}
        actions={
          <div className="flex items-center gap-1">
            {(['2026', '2025'] as const).map((year) => (
              <Button
                key={year}
                size="xs"
                variant={period === year ? 'secondary' : 'ghost'}
                aria-pressed={period === year}
                onClick={() => {
                  setPeriod(year)
                  setSelected(null)
                }}
              >
                {year}
              </Button>
            ))}
          </div>
        }
      />

      <div className="border-t-[0.5px] border-line-panel pt-3">
        <ActivityHeatmap
          days={REVIEWS}
          label="Reviews in the last twelve weeks"
          period="the last 12 weeks"
          unit={{ one: 'review', other: 'reviews' }}
          weekStartsOn={1}
          selectedDate={selectedReview}
          onSelectDate={setSelectedReview}
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-2xs text-fg-3">
        <span>
          {selected
            ? `Selected ${selected} · onSelectDate received the day`
            : 'Click a day, or focus the grid and use the arrow keys'}
        </span>
        <span className="ml-auto">
          Legend swatches filter one level; press again to clear.
        </span>
      </div>
    </div>
  )
}
