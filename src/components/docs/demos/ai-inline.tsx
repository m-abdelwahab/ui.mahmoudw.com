import * as React from 'react'

import { AiPrompt } from '#/components/ui/ai-prompt'
import { AiResponse, type AiResponseStatus } from '#/components/ui/ai-response'
import {
  answerAbout,
  streamChunks,
  transform,
  type AiMode,
} from '#/components/ui/ai-transform'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { SparklesIcon } from '#/components/icons/icon'

const SELECTION =
  'We really just need to make sure the release notes are clear. The team can review them tomorrow. Basically, the details can wait until next week.'

type Phase = 'compose' | AiResponseStatus

export default function AiInlineDemo() {
  const [mode, setMode] = React.useState<AiMode>('edit')
  const [quote, setQuote] = React.useState(SELECTION)
  const [inserted, setInserted] = React.useState<string[]>([])
  const [phase, setPhase] = React.useState<Phase>('compose')
  const [result, setResult] = React.useState('')
  const [visible, setVisible] = React.useState('')
  const [prompt, setPrompt] = React.useState('')
  const [progress, setProgress] = React.useState(0)
  const [stage, setStage] = React.useState('Reading the selection')
  const [error, setError] = React.useState<string>()
  const [notice, setNotice] = React.useState('')
  const timer = React.useRef<number | null>(null)
  const ticker = React.useRef<number | null>(null)

  const stop = React.useCallback(() => {
    if (timer.current != null) window.clearTimeout(timer.current)
    if (ticker.current != null) window.clearInterval(ticker.current)
    timer.current = null
    ticker.current = null
  }, [])

  React.useEffect(() => () => stop(), [stop])

  const submit = (request: string, nextMode: AiMode) => {
    stop()
    const next = transform({ mode: nextMode, text: quote, prompt: request })
    setMode(nextMode)
    setPrompt(request)
    setResult(next)
    setVisible('')
    setProgress(8)
    setPhase('thinking')
    setNotice('')
    setError(undefined)
    if (/fail|error|broken/i.test(request)) {
      setError('The sample transformer stopped before it produced a revision.')
      timer.current = window.setTimeout(() => setPhase('error'), 500)
      return
    }
    timer.current = window.setTimeout(() => {
      setPhase('streaming')
      setStage(nextMode === 'ask' ? 'Drafting an answer' : 'Writing a revision')
      const chunks = streamChunks(next)
      let index = 0
      ticker.current = window.setInterval(() => {
        index = Math.min(chunks.length, index + 2)
        setVisible(chunks.slice(0, index).join(''))
        setProgress(Math.round((index / chunks.length) * 100))
        if (index >= chunks.length) {
          stop()
          setVisible(next)
          setProgress(100)
          setPhase('done')
        }
      }, 32)
    }, 620)
  }

  const reset = () => {
    stop()
    setPhase('compose')
    setVisible('')
    setPrompt('')
    setResult('')
    setProgress(0)
    setError(undefined)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SparklesIcon className="size-4 text-fg-3" />
        <h3 className="text-sm font-medium text-fg-1">Ask AI in the bubble menu</h3>
        <Badge variant="secondary">Sample AI</Badge>
        <span className="text-2xs text-fg-3">
          deterministic local rules · streamed word by word
        </span>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-panel bg-panel p-3">
        <p className="text-2xs font-medium tracking-wide text-fg-4 uppercase">Document excerpt</p>
        <p className="mt-1 text-sm leading-relaxed text-fg-2">
          <span className="rounded-xs bg-selected px-0.5 text-fg-1">{quote}</span>
        </p>
        {inserted.length ? (
          <div className="mt-2 flex flex-col gap-1 border-l-2 border-line-chip pl-2">
            {inserted.map((text, index) => (
              <p key={index} className="text-sm text-fg-3">
                {text}
              </p>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mx-auto w-full max-w-2xl rounded-xl border-[0.5px] border-line-chip bg-panel p-2">
        {phase === 'compose' ? (
          <AiPrompt
            mode={mode}
            onModeChange={setMode}
            value={prompt}
            onValueChange={setPrompt}
            onSubmit={submit}
            onClose={reset}
            selection={quote}
            autoFocus={false}
          />
        ) : (
          <AiResponse
            status={phase}
            mode={mode}
            prompt={prompt}
            original={quote}
            result={result}
            visibleText={visible}
            progress={progress}
            stage={stage}
            error={error}
            onReplace={() => {
              setQuote(result)
              setNotice('Replaced the selection — one undo step in the editor.')
              reset()
            }}
            onInsert={() => {
              setInserted((items) => [...items, result])
              setNotice('Inserted below the selection.')
              reset()
            }}
            onRetry={() => submit(prompt, mode)}
            onDiscard={reset}
            onClose={reset}
          />
        )}
      </div>

      {notice ? <p className="text-xs text-fg-3">{notice}</p> : null}

      <div className="grid gap-2 md:grid-cols-3">
        <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
          <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Thinking</p>
          <AiResponse status="thinking" original={SELECTION} progress={12} />
        </div>
        <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
          <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Streaming · 46%</p>
          <AiResponse
            status="streaming"
            original={SELECTION}
            result={transform({ mode: 'edit', text: SELECTION, action: 'shorter' })}
            visibleText="We need the release notes to be clear."
            progress={46}
            stage="Writing a revision"
          />
        </div>
        <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
          <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Error</p>
          <AiResponse
            status="error"
            original={SELECTION}
            error="The sample transformer stopped at the second sentence."
            onRetry={() => submit('Try again', 'edit')}
          />
        </div>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
        <div className="mb-1.5 flex items-center gap-2 px-0.5">
          <p className="text-2xs font-medium text-fg-3">Ask about selection — answer only</p>
          <Button
            size="xs"
            variant="ghost"
            className="ml-auto"
            onClick={() => submit('What is this about?', 'ask')}
          >
            Ask a question
          </Button>
        </div>
        <AiResponse
          status="done"
          mode="ask"
          prompt="What is this about?"
          original={quote}
          result={answerAbout(quote, 'What is this about?')}
          onInsert={() => {
            setInserted((items) => [...items, answerAbout(quote, 'What is this about?')])
            setNotice('Answer inserted below — the selection is untouched.')
          }}
        />
      </div>
    </div>
  )
}
