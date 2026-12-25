import * as React from 'react'
import { createFileRoute, redirect, useParams } from '@tanstack/react-router'

import { CodeShowcase } from '#/components/docs/CodeShowcase'
import { FamilyPage } from '#/components/docs/FamilyPage'
import {
  ColoursPage,
  ElevationPage,
  IconsPage,
  MotionPage,
  RadiusPage,
  SpacingPage,
  TypographyPage,
} from '#/components/docs/FoundationPages'
import {
  AccessibilityPage,
  ContentPage,
  DataVizPage,
  ThemingPage,
} from '#/components/docs/FoundationGuidancePages'
import { PrinciplesPage } from '#/components/docs/PrinciplesPage'
import AiInlineDemo from '#/components/docs/demos/ai-inline'
import ImageGenerationDemo from '#/components/docs/demos/image-generation'

export const Route = createFileRoute('/_docs/$page')({
  beforeLoad: ({ params }) => {
    // Folded pages keep their old URLs working.
    if (params.page === 'icon-button') {
      throw redirect({ to: '/$page', params: { page: 'button' } })
    }
    if (params.page === 'questionnaire-enhancements') {
      throw redirect({ to: '/$page', params: { page: 'questionnaire' } })
    }
  },
  component: DesignPageRoute,
})

const FOUNDATIONS: Record<string, React.ComponentType> = {
  principles: PrinciplesPage,
  colours: ColoursPage,
  radius: RadiusPage,
  typography: TypographyPage,
  spacing: SpacingPage,
  elevation: ElevationPage,
  motion: MotionPage,
  icons: IconsPage,
  accessibility: AccessibilityPage,
  'data-visualisation': DataVizPage,
  'content-and-writing': ContentPage,
  theming: ThemingPage,
}

function DesignPageRoute() {
  const { page } = useParams({ strict: false }) as { page?: string }
  const id = page ?? ''

  const Foundation = FOUNDATIONS[id]
  if (Foundation) return <Foundation />

  if (id === 'code-block') {
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <div>
          <h2 className="text-base font-semibold text-fg-1">Code block</h2>
          <p className="text-xs text-fg-3">
            The Shiki CSS-variable theme on the live syntax tokens, in six languages.
          </p>
        </div>
        <CodeShowcase />
      </div>
    )
  }

  if (id === 'ai-inline' || id === 'image-generation') {
    const isInline = id === 'ai-inline'
    const Demo = isInline ? AiInlineDemo : ImageGenerationDemo
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <div>
          <h2 className="text-base font-semibold text-fg-1">
            {isInline ? 'AI inline' : 'Image generation'}
          </h2>
          <p className="max-w-2xl text-xs text-fg-3">
            {isInline
              ? 'The bubble-menu composer and preview panel: edit or ask about a selection, review a word-level diff, then replace, insert, copy, retry or discard. Local deterministic rules, streamed word by word and labelled “Sample AI”.'
              : 'The /image slash card: prompt, halftone forming field with stage and progress, a deterministic local SVG result, retry and insert. No model or network call.'}
          </p>
        </div>
        <section className="min-w-0 rounded-xl border-[0.5px] border-line-panel bg-panel p-4">
          <Demo />
        </section>
      </div>
    )
  }

  return <FamilyPage id={id} />
}
