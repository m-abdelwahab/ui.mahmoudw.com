import { createFileRoute } from '@tanstack/react-router'

import { FoundationsPage } from '#/components/docs/FoundationsPage'

export const Route = createFileRoute('/_docs/foundations')({
  component: FoundationsPage,
})
