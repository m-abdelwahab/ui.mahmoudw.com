import * as React from 'react'
import { codeToHtml, createCssVariablesTheme, type ShikiTransformer } from 'shiki'
import { transformerNotationDiff, transformerNotationHighlight } from '@shikijs/transformers'

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockWrapButton,
} from '#/components/ui/code-block'

const shikiTheme = createCssVariablesTheme({
  variablePrefix: '--shiki-',
  variableDefaults: {},
})

const dataAttrs: ShikiTransformer = {
  name: 'data-attrs',
  line(node) {
    const classes = Array.isArray(node.properties.class)
      ? node.properties.class
      : String(node.properties.class ?? '').split(/\s+/)
    if (classes.includes('highlighted')) node.properties['data-highlighted-line'] = ''
    if (classes.includes('diff')) {
      node.properties['data-diff'] = classes.includes('add')
        ? 'add'
        : classes.includes('remove')
          ? 'remove'
          : 'mark'
    }
  },
}

const snippets = [
  {
    id: 'tokens-map',
    title: 'tokens.css',
    lang: 'css',
    code: `/* [!code highlight]
   Colour: Radix Slate + Indigo, baked as literals per theme. */
:root {
  --primary: #3e63dd; /* indigo 9 */
  --primary-foreground: #ffffff;
  --line-block: #d9d9e0; /* slate 6 */
  --ring: #3e63dd; /* indigo 8 */
}
.dark,
:root[data-theme="dark"] {
  --panel: #18191b; /* slate 2 */
  --line-block: #363a3f; /* slate 6 */
}`,
  },
  {
    id: 'button',
    title: 'Button.tsx',
    lang: 'tsx',
    code: `export function Button({ variant = 'default', ...props }) {
  // [!code highlight]
  return (
    <button
      data-variant={variant}
      className="rounded-action-28 bg-primary"
      {...props}
    />
  )
}`,
  },
  {
    id: 'tokens',
    title: 'tokens.css',
    lang: 'css',
    code: `:root {
  --radius: 10px;
  --radius-xl: 14px;
  --radius-action-28: 8px;
  --syntax-keyword: #3a5bc7; /* indigo 11 */
  --syntax-string: #193b2d; /* green 12 */
}`,
  },
  {
    id: 'shell',
    title: 'build.sh',
    lang: 'bash',
    code: `#!/usr/bin/env bash
set -euo pipefail
npm run generate-theme-tokens
npx tsc --noEmit
npx vitest run
echo "theme ready"`,
  },
  {
    id: 'json',
    title: 'theme.json',
    lang: 'json',
    code: `{
  "gray": "slate",
  "accent": "indigo",
  "baseRadius": 10,
  "actions": "follows-height",
  "chips": "follows-height"
}`,
  },
  {
    id: 'diff',
    title: 'radius.patch',
    lang: 'diff',
    code: `- --radius-xl: 12px;
+ --radius-xl: 14px;
- --radius-action-28: 9999px;
+ --radius-action-28: 8px;
  --radius-md: 8px;`,
  },
] as const

interface RenderedLine {
  html: string
  variant: 'default' | 'highlighted' | 'added' | 'removed'
}

function renderedLines(html: string): RenderedLine[] {
  const match = /<code[^>]*>([\s\S]*)<\/code>/.exec(html)
  const inner = match?.[1] ?? html
  const doc = new DOMParser().parseFromString(`<div>${inner}</div>`, 'text/html')
  return [...doc.querySelectorAll('.line')].map((line) => {
    const classes = line.className.split(/\s+/)
    const variant = classes.includes('highlighted')
      ? 'highlighted'
      : classes.includes('diff')
        ? classes.includes('add')
          ? 'added'
          : classes.includes('remove')
            ? 'removed'
            : 'highlighted'
        : line.textContent?.startsWith('+ ')
          ? 'added'
          : line.textContent?.startsWith('- ')
            ? 'removed'
            : 'default'
    return { html: line.innerHTML, variant }
  })
}

export function CodeShowcase() {
  const [lines, setLines] = React.useState<Record<string, RenderedLine[]>>({})

  React.useEffect(() => {
    let alive = true
    Promise.all(
      snippets.map(async (snippet) => {
        const rendered = await codeToHtml(snippet.code, {
          lang: snippet.lang,
          theme: shikiTheme,
          transformers: [
            transformerNotationHighlight(),
            transformerNotationDiff(),
            dataAttrs,
          ],
        })
        return [snippet.id, renderedLines(rendered)] as const
      })
    )
      .then((entries) => {
        if (alive) setLines(Object.fromEntries(entries))
      })
      .catch(() => {
        if (alive) setLines({})
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="syntax" className="flex flex-col gap-2">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-fg-1">Code block</h2>
          <p className="text-xs text-fg-3">
            Real Shiki CSS-variable highlighting on the theme&apos;s syntax tokens.
          </p>
        </div>
        <span className="text-2xs text-fg-3">TS · TSX · CSS · shell · JSON · diff</span>
      </div>
      <div className="grid gap-3 xl:grid-cols-2">
        {snippets.map((snippet) => (
          <CodeBlock
            key={snippet.id}
            data-line-numbers=""
            className="min-w-0"
          >
            <CodeBlockHeader>
              <CodeBlockTitle>{snippet.title}</CodeBlockTitle>
            </CodeBlockHeader>
            <CodeBlockActions>
              <CodeBlockCopyButton value={snippet.code} />
              <CodeBlockWrapButton />
            </CodeBlockActions>
            <CodeBlockContent lineNumbers>
              {(lines[snippet.id] ?? [{ html: '', variant: 'default' }]).map((line, index) => (
                <CodeBlockLine key={index} variant={line.variant}>
                  <span dangerouslySetInnerHTML={{ __html: line.html }} />
                </CodeBlockLine>
              ))}
            </CodeBlockContent>
          </CodeBlock>
        ))}
      </div>
    </section>
  )
}
