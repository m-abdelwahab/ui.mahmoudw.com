import * as React from 'react'

import { RotateCcwIcon } from '#/components/icons/icon'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Workflow, type WorkflowValue } from '#/components/app/workflow'
import {
  demoWorkflowNodes,
  workflowReadiness,
} from '#/components/app/workflow-model'

function initialValue(): WorkflowValue {
  return {
    name: 'Deal moved to Won',
    nodes: demoWorkflowNodes(),
  }
}

export default function WorkflowDemo() {
  const [value, setValue] = React.useState<WorkflowValue>(initialValue)
  const readiness = workflowReadiness(value.nodes)
  const unconfigured = readiness.total - readiness.ready

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <Workflow
        value={value}
        onValueChange={setValue}
        defaultSelectedId="create-task"
        className="h-[500px]"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-0.5">
        <span className="flex items-center gap-1.5 text-xs text-fg-3">
          <Badge variant={unconfigured > 0 ? 'destructive' : 'outline'} size="sm">
            {unconfigured > 0
              ? unconfigured === 1
                ? '1 block needs configuration'
                : `${unconfigured} blocks need configuration`
              : 'Every block is configured'}
          </Badge>
          <span className="tabular-nums">
            {readiness.ready} of {readiness.total} ready
          </span>
        </span>
        <span className="hidden text-2xs text-fg-4 sm:inline">
          Pick a block, fill its fields, insert a variable, add a block from the
          library.
        </span>
        <Button
          variant="ghost"
          size="xs"
          className="ml-auto -mr-1.5"
          onClick={() => setValue(initialValue())}
        >
          <RotateCcwIcon />
          Reset draft
        </Button>
      </div>
    </div>
  )
}
