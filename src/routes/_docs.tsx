import { createFileRoute } from '@tanstack/react-router'

import '#/styles/shiki.css'

import { DocsLayout } from '#/components/docs/DocsLayout'

export const Route = createFileRoute('/_docs')({
  head: () => ({
    meta: [{ title: 'UI — Mahmoud Abdelwahab' }],
  }),
  component: DocsLayout,
})
