import REGISTRY from '#/generated/registry-index.json'
import { REPO_COMPONENTS } from './component-inventory'
import { pageForComponent } from './component-pages'

export const REGISTRY_URL = 'https://ui.mahmoudw.com/r'

const ITEM_BY_FILE = new Map<string, string>()
for (const item of REGISTRY) {
  if (item.name === 'all' || item.name === 'tokens') continue
  for (const file of item.files) {
    if (file.startsWith('src/components/')) ITEM_BY_FILE.set(file, item.name)
  }
}

/** Registry items whose components are documented on the page `id`. */
export function installItemsForPage(id: string): string[] {
  const names = new Set<string>()
  for (const entry of REPO_COMPONENTS) {
    if (pageForComponent(entry.file) !== `/${id}`) continue
    const item = ITEM_BY_FILE.get(`src/components/${entry.file}`)
    if (item) names.add(item)
  }
  return [...names].sort()
}

export const REGISTRY_ITEMS = REGISTRY
