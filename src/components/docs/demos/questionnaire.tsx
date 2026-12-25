import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireOther,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireSummary,
  QuestionnaireTitle,
} from '#/components/ui/questionnaire'

const SUMMARY_ITEMS = [
  {
    name: 'experience',
    label: 'How often do you open the lab?',
    choices: {
      daily: 'Every day',
      weekly: 'A few times a week',
      rarely: 'Rarely',
    },
  },
  {
    name: 'topics',
    label: 'Tune next',
    choices: {
      colour: 'Colour roles',
      radius: 'Roundness',
      contrast: 'Contrast',
      motion: 'Motion',
    },
  },
  { name: 'goal', label: 'First pass' },
  {
    name: 'priority',
    label: 'Next step',
    choices: { ship: 'Ship the preset', explore: 'Keep exploring' },
  },
] as const

function readAnswers(form: HTMLFormElement) {
  const data = new FormData(form)
  const answers: Record<string, string[]> = {}
  for (const [name, value] of data.entries()) {
    if (typeof value !== 'string' || !value.trim()) continue
    const list = (answers[name] ??= [])
    if (!list.includes(value)) list.push(value)
  }
  return answers
}

type ShortcutMode = 'letters' | 'numbers' | 'both'

const MODES: { value: ShortcutMode; label: string }[] = [
  { value: 'letters', label: 'A–E' },
  { value: 'numbers', label: '1–9' },
  { value: 'both', label: 'Both' },
]

export default function QuestionnaireDemo() {
  const [mode, setMode] = React.useState<ShortcutMode>('both')
  const [submitted, setSubmitted] = React.useState<Record<string, string[]>>()
  const [attempt, setAttempt] = React.useState(0)

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Design system feedback</span>
        <div className="flex items-center gap-1">
          <span className="mr-1 text-2xs text-fg-4">Keys</span>
          <div role="group" aria-label="Keyboard shortcuts" className="flex gap-1">
            {MODES.map((item) => (
              <Button
                key={item.value}
                type="button"
                size="xs"
                variant={mode === item.value ? 'secondary' : 'outline'}
                aria-pressed={mode === item.value}
                onClick={() => setMode(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-fg-3">
        Enhancement pass (#79): progress bar, grid and inline choice layouts, the
        inline Other answer, A–E / 1–9 / both shortcuts, and the submitted summary.
      </p>

      <Questionnaire
        key={attempt}
        className="max-w-md"
        shortcuts={mode}
        items={[
          {
            name: 'experience',
            required: true,
            choices: [
              { value: 'daily' },
              { value: 'weekly' },
              { value: 'rarely' },
              { value: '__other' },
            ],
          },
          {
            name: 'topics',
            choices: [
              { value: 'colour' },
              { value: 'radius' },
              { value: 'contrast' },
              { value: 'motion' },
            ],
          },
          {
            name: 'goal',
            required: true,
          },
          {
            name: 'priority',
            required: true,
            choices: [{ value: 'ship' }, { value: 'explore' }],
          },
        ]}
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(readAnswers(event.currentTarget))
        }}
      >
        <QuestionnaireProgress variant="bar" />

        <QuestionnaireItem name="experience" required>
          <QuestionnaireTitle>How often do you open the design system?</QuestionnaireTitle>
          <QuestionnaireDescription>
            This changes which presets we put first. Pick one, or type your own.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="daily">
              Every day
              <QuestionnaireChoiceDescription>
                I am tuning it live while I work
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="weekly">A few times a week</QuestionnaireChoice>
            <QuestionnaireChoice value="rarely">Rarely</QuestionnaireChoice>
            <QuestionnaireOther name="experience" placeholder="Something else…" />
          </QuestionnaireChoices>
        </QuestionnaireItem>

        <QuestionnaireItem name="topics" multiple>
          <QuestionnaireTitle>Which parts should we tune next?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Select any that apply. Skipping keeps the current defaults.
          </QuestionnaireDescription>
          <QuestionnaireChoices layout="grid">
            <QuestionnaireChoice value="colour">Colour roles</QuestionnaireChoice>
            <QuestionnaireChoice value="radius">Roundness</QuestionnaireChoice>
            <QuestionnaireChoice value="contrast">Contrast</QuestionnaireChoice>
            <QuestionnaireChoice value="motion">Motion</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>

        <QuestionnaireItem name="goal" required>
          <QuestionnaireTitle>What should the first pass cover?</QuestionnaireTitle>
          <QuestionnaireDescription>
            One sentence is enough. Press Enter to continue.
          </QuestionnaireDescription>
          <QuestionnaireInput
            aria-label="First pass"
            placeholder="The three status colours, in both themes"
          />
        </QuestionnaireItem>

        <QuestionnaireItem name="priority" required>
          <QuestionnaireTitle>What should happen next?</QuestionnaireTitle>
          <QuestionnaireChoices layout="inline">
            <QuestionnaireChoice value="ship" size="compact">
              Ship the preset
            </QuestionnaireChoice>
            <QuestionnaireChoice value="explore" size="compact">
              Keep exploring
            </QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>

      {submitted ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" size="sm">
              Sample submission
            </Badge>
            <Button
              type="button"
              size="xs"
              variant="ghost"
              className="ml-auto"
              onClick={() => {
                setSubmitted(undefined)
                setAttempt((value) => value + 1)
                setMode('both')
              }}
            >
              Reset
            </Button>
          </div>
          <QuestionnaireSummary answers={submitted} items={SUMMARY_ITEMS} />
        </div>
      ) : (
        <p className="text-xs text-fg-3" role="status">
          {mode === 'numbers'
            ? 'Press 1–9 to pick, Enter to continue, ⌘↵ to submit.'
            : mode === 'letters'
              ? 'Press A–D to pick, Enter to continue, ⌘↵ to submit.'
              : 'Letters or numbers pick, Enter continues, ⌘↵ submits.'}
        </p>
      )}
    </div>
  )
}
