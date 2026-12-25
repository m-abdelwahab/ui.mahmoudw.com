import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Textarea } from '#/components/ui/textarea'
import { Mermaid } from '#/components/ui/mermaid'
import {
  MERMAID_BROKEN_SAMPLE,
  MERMAID_SAMPLES,
} from '#/demo/mermaid'

const ITEMS = Object.fromEntries(
  MERMAID_SAMPLES.map((sample) => [sample.id, sample.label])
)

function DiagramCard({ code, label }: { code: string; label: string }) {
  return (
    <figure className="flex min-w-0 flex-col gap-1.5">
      <figcaption className="text-xs font-medium text-fg-2">{label}</figcaption>
      <Mermaid code={code} className="bg-panel" />
    </figure>
  )
}

/**
 * Mermaid diagrams across every common Pele type. The playground edits the
 * source and re-renders through the same theme tokens the rest of the system
 * uses; the grid below shows each type, then the three states and a forced
 * light/dark pair.
 */
export default function MermaidDemo() {
  const [sampleId, setSampleId] = React.useState('flowchart')
  const [code, setCode] = React.useState(
    () => MERMAID_SAMPLES[0]?.code ?? ''
  )

  const load = (id: string) => {
    const sample = MERMAID_SAMPLES.find((entry) => entry.id === id)
    if (!sample) return
    setSampleId(id)
    setCode(sample.code)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-fg-1">Diagram playground</h3>
          <p className="mt-0.5 max-w-2xl text-xs text-fg-3">
            Pele renders Mermaid source to SVG synchronously. Edit the source and
            the diagram re-renders against the live tokens.
          </p>
        </div>
        <Badge variant="outline" size="sm">
          Sample data · Mahmoud Learns
        </Badge>
      </div>

      <div className="grid min-w-0 gap-3 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Select
              items={ITEMS}
              value={sampleId}
              onValueChange={(value) => load(String(value))}
            >
              <SelectTrigger className="w-44" aria-label="Diagram example">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MERMAID_SAMPLES.map((sample) => (
                  <SelectItem key={sample.id} value={sample.id}>
                    {sample.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => load(sampleId)}
            >
              Reset
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCode(MERMAID_BROKEN_SAMPLE)}
            >
              Break syntax
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setCode('')}>
              Clear
            </Button>
          </div>
          <label className="flex min-w-0 flex-col gap-1 text-xs text-fg-3">
            <span>Source</span>
            <Textarea
              value={code}
              onChange={(event) => setCode(event.target.value)}
              spellCheck={false}
              rows={14}
              className="min-h-[300px] resize-y font-mono text-xs font-[450] leading-5"
            />
          </label>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xs text-fg-3">Preview</span>
          <Mermaid code={code} className="flex-1" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium text-fg-1">Every common type</h3>
        <p className="text-xs text-fg-3">
          One live example per diagram type — each follows the active theme
          through the token bridge.
        </p>
        <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {MERMAID_SAMPLES.map((sample) => (
            <DiagramCard
              key={sample.id}
              label={sample.label}
              code={sample.code}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium text-fg-1">States</h3>
        <div className="grid min-w-0 gap-4 lg:grid-cols-3">
          <DiagramCard
            label="Valid"
            code={MERMAID_SAMPLES.find((sample) => sample.id === 'state')!.code}
          />
          <DiagramCard label="Empty" code="" />
          <DiagramCard label="Syntax error" code={MERMAID_BROKEN_SAMPLE} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium text-fg-1">Light and dark</h3>
        <p className="text-xs text-fg-3">
          The same source in a light and a forced-dark subtree; only the
          `--pele-*` mapping changes.
        </p>
        <div className="grid min-w-0 gap-3 md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2 rounded-md border-[0.5px] border-line-chip bg-panel p-3">
            <span className="text-xs text-fg-3">Light</span>
            <Mermaid code={MERMAID_SAMPLES[0].code} className="bg-raised" />
          </div>
          <div className="dark flex min-w-0 flex-col gap-2 rounded-md border-[0.5px] border-line-chip bg-panel p-3 text-fg-1">
            <span className="text-xs text-fg-3">Dark</span>
            <Mermaid code={MERMAID_SAMPLES[0].code} className="bg-raised" />
          </div>
        </div>
      </div>
    </div>
  )
}
