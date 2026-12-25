import { createFileRoute } from '@tanstack/react-router'

import { OverviewPage } from '#/components/docs/OverviewPage'

export const Route = createFileRoute('/_docs/')({
  component: OverviewPage,
})
