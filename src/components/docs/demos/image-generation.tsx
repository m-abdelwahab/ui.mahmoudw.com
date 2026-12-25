import * as React from 'react'

import { ImageGeneration, useImageGeneration } from '#/components/ui/image-generation'
import { SAMPLE_IMAGE_PROMPT, generateImageSvg } from '#/components/ui/ai-image'
import { Badge } from '#/components/ui/badge'
import { ImageIcon } from '#/components/icons/icon'

export default function ImageGenerationDemo() {
  const [prompt, setPrompt] = React.useState('Blue coast at dusk, calm water, soft light')
  const run = useImageGeneration({ prompt, durationMs: 2200 })
  const [inserted, setInserted] = React.useState<Array<{ prompt: string; src: string }>>([])
  const doneSrc = React.useMemo(() => generateImageSvg('Blue coast at dusk', 4), [])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ImageIcon className="size-4 text-fg-3" />
        <h3 className="text-sm font-medium text-fg-1">Image generation card</h3>
        <Badge variant="secondary">Sample AI</Badge>
        <span className="text-2xs text-fg-3">local deterministic SVG · no network</span>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-xl border-[0.5px] border-line-panel bg-panel p-3">
          <p className="mb-2 text-2xs font-medium text-fg-3">
            Interactive — prompt, forming states, retry and insert
          </p>
          <ImageGeneration
            prompt={prompt}
            onPromptChange={setPrompt}
            status={run.status}
            progress={run.progress}
            stage={run.stage}
            src={run.src}
            seed={run.seed}
            onGenerate={() => run.start(prompt)}
            onRetry={() => run.start(prompt)}
            onInsert={(src, imagePrompt) =>
              setInserted((items) => [{ prompt: imagePrompt, src }, ...items].slice(0, 3))
            }
            className="max-w-xl"
          />
          <p className="mt-2 text-2xs text-fg-4">
            Type a prompt containing “fail” to see the error state.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="rounded-xl border-[0.5px] border-line-chip bg-panel p-2">
            <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Forming · 46%</p>
            <ImageGeneration
              prompt="Forest valley after rain"
              status="generating"
              progress={46}
              stage="Sketching shapes"
              seed={7}
            />
          </div>
          <div className="rounded-xl border-[0.5px] border-line-chip bg-panel p-2">
            <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Done</p>
            <ImageGeneration
              prompt="Blue coast at dusk"
              status="done"
              progress={100}
              src={doneSrc}
              seed={4}
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
        <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">
          Inserted images ({inserted.length})
        </p>
        {inserted.length ? (
          <div className="grid gap-2 sm:grid-cols-3">
            {inserted.map((item, index) => (
              <figure key={`${item.prompt}-${index}`} className="min-w-0">
                <img
                  src={item.src}
                  alt={item.prompt}
                  className="aspect-[3/2] w-full rounded-md border-[0.5px] border-line-chip object-cover"
                />
                <figcaption className="mt-1 truncate text-2xs text-fg-3">
                  {item.prompt}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="px-0.5 text-xs text-fg-3">
            Insert below adds the generated SVG to the page. Try it on the interactive card.
          </p>
        )}
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip bg-panel p-2">
        <p className="mb-1.5 px-0.5 text-2xs font-medium text-fg-3">Prompt variants</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            SAMPLE_IMAGE_PROMPT,
            'Forest valley after rain',
            'Night sky over a quiet lake',
          ].map((item, index) => (
            <figure key={item} className="min-w-0">
              <img
                src={generateImageSvg(item, index + 2)}
                alt={item}
                className="aspect-[3/2] w-full rounded-md border-[0.5px] border-line-chip object-cover"
              />
              <figcaption className="mt-1 truncate text-2xs text-fg-3">{item}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
