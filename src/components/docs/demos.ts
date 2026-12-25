import type * as React from 'react'

type DemoComponent = React.ComponentType

const demoModules = import.meta.glob<{ default: DemoComponent }>('./demos/*.tsx', {
  eager: true,
})

export const DEMOS: Record<string, DemoComponent> = {}
for (const [path, module] of Object.entries(demoModules)) {
  if (!module.default) continue
  DEMOS[path.slice('./demos/'.length, -'.tsx'.length)] = module.default
}

export function getDemo(id: string): DemoComponent | undefined {
  return DEMOS[id]
}
