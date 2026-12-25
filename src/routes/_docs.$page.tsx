import { createFileRoute, useParams } from '@tanstack/react-router'

import { FamilyPage } from '#/components/docs/FamilyPage'

export const Route = createFileRoute('/_docs/$page')({
  component: DesignPageRoute,
})

function DesignPageRoute() {
  const { page } = useParams({ strict: false }) as { page?: string }
  return <FamilyPage id={page ?? ''} />
}
