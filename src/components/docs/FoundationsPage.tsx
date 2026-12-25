import * as React from 'react'

import {
  ColoursPage,
  ElevationPage,
  IconsPage,
  MotionPage,
  RadiusPage,
  SpacingPage,
  TypographyPage,
} from './FoundationPages'
import {
  AccessibilityPage,
  ContentPage,
  DataVizPage,
  ThemingPage,
} from './FoundationGuidancePages'
import { PrinciplesPage } from './PrinciplesPage'
import { OnThisPage, type TocItem } from './OnThisPage'

interface FoundationBlock {
  id: string
  label: string
  Component: React.ComponentType
}

const BLOCKS: FoundationBlock[] = [
  { id: 'principles', label: 'Principles', Component: PrinciplesPage },
  { id: 'colours', label: 'Colours', Component: ColoursPage },
  { id: 'theming', label: 'Theming', Component: ThemingPage },
  { id: 'radius', label: 'Radius', Component: RadiusPage },
  { id: 'spacing', label: 'Spacing', Component: SpacingPage },
  { id: 'elevation', label: 'Elevation', Component: ElevationPage },
  { id: 'typography', label: 'Typography', Component: TypographyPage },
  { id: 'content', label: 'Content & writing', Component: ContentPage },
  { id: 'motion', label: 'Motion', Component: MotionPage },
  { id: 'icons', label: 'Icons', Component: IconsPage },
  { id: 'accessibility', label: 'Accessibility', Component: AccessibilityPage },
  { id: 'data-visualisation', label: 'Data visualisation', Component: DataVizPage },
]

const TOC: TocItem[] = BLOCKS.map(({ id, label }) => ({ id, label }))

export function FoundationsPage() {
  return (
    <div className="flex min-w-0 items-start gap-8">
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <header className="min-w-0">
          <h2 className="text-base font-semibold text-fg-1">Foundations</h2>
          <p className="mt-1 max-w-2xl text-xs text-fg-3">
            The rules and tokens every component is built from: principles, colour and
            theming, shape and depth, type and writing, motion, and icons, accessibility
            and data visualisation. Every value below is read live from{' '}
            <code>tokens.css</code>.
          </p>
        </header>

        {BLOCKS.map(({ id, label, Component }, index) => (
          <section
            key={id}
            id={id}
            className={`min-w-0 scroll-mt-20 ${index > 0 ? 'border-t-[0.5px] border-line-panel pt-8' : ''}`}
            aria-label={label}
          >
            <Component />
          </section>
        ))}
      </div>
      <OnThisPage items={TOC} />
    </div>
  )
}
