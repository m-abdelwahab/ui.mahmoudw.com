import * as React from 'react'
import { FileCodeIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockWrapButton,
} from '#/components/ui/code-block'

const TOKENS = `import { applyTheme } from './theme'

export function resolveRoles(theme: 'light' | 'dark') {
  const roles = {
    window: theme === 'dark' ? 'gray-1' : 'gray-1',
    panel: theme === 'dark' ? 'gray-2' : 'gray-2',
    control: 'gray-3',
  }

  return applyTheme(roles)
}`

const DIFF = [
  '  const theme = "light"',
  '  const accent = "#5e6ad2"',
  '  const accent = "var(--primary)"',
]

export default function CodeBlockDemo() {
  const [runs, setRuns] = React.useState(0)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">theme-tokens.ts</span>
        <Badge variant="outline" size="sm">TypeScript</Badge>
      </div>

      <CodeBlock size="sm" defaultWrap>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon /> theme-tokens.ts
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={TOKENS} />
            <CodeBlockWrapButton />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers startLine={1}>
          <CodeBlockLine>{"import { applyTheme } from './theme'"}</CodeBlockLine>
          <CodeBlockLine>{''}</CodeBlockLine>
          <CodeBlockLine>{"export function resolveRoles(theme: 'light' | 'dark') {"}</CodeBlockLine>
          <CodeBlockLine variant="highlighted">{'  const roles = {'}</CodeBlockLine>
          <CodeBlockLine>{'    window: theme === \'dark\' ? \'gray-1\' : \'gray-1\','}</CodeBlockLine>
          <CodeBlockLine>{'    panel: theme === \'dark\' ? \'gray-2\' : \'gray-2\','}</CodeBlockLine>
          <CodeBlockLine>{'    control: \'gray-3\','}</CodeBlockLine>
          <CodeBlockLine>{'  }'}</CodeBlockLine>
          <CodeBlockLine>{''}</CodeBlockLine>
          <CodeBlockLine>{'  return applyTheme(roles)'}</CodeBlockLine>
          <CodeBlockLine>{'}'}</CodeBlockLine>
          <CodeBlockLine>{'// Long line: wrapping soft-wraps it to the block width; wrap off scrolls horizontally instead of clipping it.'}</CodeBlockLine>
        </CodeBlockContent>
        <CodeBlockFooter>
          <span>lines 1–11</span>
          <Button
            variant="ghost"
            size="xs"
            className="ml-auto"
            onClick={() => setRuns((value) => value + 1)}
          >
            {runs ? `Run again (${runs})` : 'Run'}
          </Button>
        </CodeBlockFooter>
      </CodeBlock>

      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>theme-tokens.diff</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={DIFF.join('\n')} />
            <CodeBlockWrapButton />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockLine>{'  const theme = "light"'}</CodeBlockLine>
          <CodeBlockLine variant="removed">{'  const accent = "#5e6ad2"'}</CodeBlockLine>
          <CodeBlockLine variant="added">{'  const accent = "var(--primary)"'}</CodeBlockLine>
        </CodeBlockContent>
      </CodeBlock>

      <p className="text-xs text-fg-3" role="status">
        Copy writes the full snippet and flips its icon to a check for two
        seconds; the wrap toggle is per block (the first starts wrapped) and
        announces its state with aria-pressed. Hover reveals the action pill.
      </p>
    </div>
  )
}
