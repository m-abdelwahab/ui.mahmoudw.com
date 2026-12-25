#!/usr/bin/env node
/**
 * Generates registry.json (shadcn registry format) from the extracted source,
 * then `shadcn build` writes public/r/<name>.json for every item.
 *
 * Every UI component, app composition and shared helper is an item; each item
 * declares its external npm dependencies and the sibling items it imports.
 * `all` bundles the whole library, `tokens` ships the theme layer.
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src')
const HOMEPAGE = 'https://ui.mahmoudw.com'
const REGISTRY_NAME = 'mahmoudw-ui'
// Full item URLs so sibling dependencies resolve against this registry when installed.
const REGISTRY_BASE = (process.env.REGISTRY_BASE_URL || HOMEPAGE).replace(/\/$/, '')

/** @param {string} dir @param {(f:string)=>boolean} skip */
function walk(dir, skip = () => false) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full, skip))
    else if (!skip(full)) out.push(full)
  }
  return out.sort()
}

const rel = (file) => path.relative(ROOT, file).split(path.sep).join('/')
const isSource = (file) => /\.(tsx?|css)$/.test(file) && !/\.test\.tsx?$/.test(file)
const titleCase = (name) =>
  name
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

function descriptionOf(file, fallback) {
  const text = fs.readFileSync(file, 'utf8')
  const match = text.match(/^\s*\/\*\*?\s*\n?([\s\S]*?)\*\//)
  if (match) {
    const line = match[1]
      .split('\n')
      .map((l) => l.replace(/^\s*\*\s?/, '').trim())
      .filter(Boolean)
      .find((l) => !l.startsWith('@'))
    if (line) return line.replace(/\s+/g, ' ').slice(0, 180)
  }
  const line = text.match(/^\/\/\s*(.+)$/m)
  if (line) return line[1].replace(/\s+/g, ' ').slice(0, 180)
  return fallback
}

/** item name -> { type, files: [repo-relative path], title, description } */
const items = new Map()

function addItem(name, type, files, title, description) {
  if (items.has(name)) throw new Error(`duplicate item ${name}`)
  items.set(name, { name, type, files, title, description })
}

// The media player is one family with internal relative imports: ship it as one item.
const mediaPlayerFiles = walk(path.join(SRC, 'components/ui/media-player')).filter(isSource)
addItem(
  'media-player',
  'registry:ui',
  mediaPlayerFiles.map(rel),
  'Media player',
  'Video and audio players with composable transport controls, timeline, captions, PiP and volume.'
)

const uiFiles = walk(path.join(SRC, 'components/ui')).filter(
  (f) => isSource(f) && !f.includes(`${path.sep}media-player${path.sep}`)
)
for (const file of uiFiles) {
  const name = path.basename(file).replace(/\.\w+$/, '')
  addItem(
    name,
    'registry:ui',
    [rel(file)],
    titleCase(name),
    descriptionOf(file, `${titleCase(name)} UI component.`)
  )
}

const appFiles = walk(path.join(SRC, 'components/app')).filter(isSource)
for (const file of appFiles) {
  const base = path.basename(file).replace(/\.\w+$/, '')
  const name = items.has(base) ? `app-${base}` : base
  addItem(
    name,
    'registry:component',
    [rel(file)],
    titleCase(base),
    descriptionOf(file, `${titleCase(base)} app composition.`)
  )
}

addItem(
  'icon',
  'registry:component',
  ['src/components/icons/icon.tsx'],
  'Icon',
  'Hugeicons stroke-rounded icon set mapped onto one 24x24 grid at 12/14/16/20px.'
)
addItem('utils', 'registry:lib', ['src/lib/utils.ts'], 'Utils', 'The cn() class-name merge helper.')
addItem(
  'selection',
  'registry:lib',
  ['src/lib/selection.ts'],
  'Selection',
  'Selection helpers used by the bulk selection and list-row components.'
)
addItem(
  'mermaid-render',
  'registry:lib',
  ['src/lib/mermaid/render.ts', 'src/lib/mermaid/theme.ts'],
  'Mermaid renderer',
  'Zero-dependency Mermaid renderer themed through the design tokens.'
)
addItem(
  'use-touch-primary',
  'registry:hook',
  ['src/hooks/use-touch-primary.ts'],
  'useTouchPrimary',
  'Pointer media hook used by the scroll area.'
)
// App compositions default to the site's sample workspace, so the data they
// import ships alongside them.
addItem(
  'demo-issues',
  'registry:lib',
  ['src/demo/issues.ts'],
  'Sample issues',
  'Issue, project, label and status sample types and records used by app compositions.'
)
addItem(
  'demo-commands',
  'registry:lib',
  ['src/demo/commands.ts'],
  'Sample commands',
  'Command groups used by the command menu and reminders compositions.'
)
addItem(
  'demo-workspace',
  'registry:lib',
  ['src/demo/workspace.ts'],
  'Sample workspace',
  'Teams, projects, users and issue collections used by the app shell and inbox.'
)
addItem(
  'tokens',
  'registry:style',
  ['src/styles/tokens.css'],
  'Design tokens',
  'Radix Slate + Indigo colour roles, radius, type, spacing, elevation and motion tokens with light and dark themes.'
)

// ---------------------------------------------------------------------------
// Imports: external dependencies + sibling registry items.
// ---------------------------------------------------------------------------
const allFileToItem = new Map()
for (const item of items.values()) for (const file of item.files) allFileToItem.set(file, item.name)

const EXT_SKIP = new Set(['react', 'react-dom'])
function packageOf(spec) {
  if (spec.startsWith('@')) return spec.split('/').slice(0, 2).join('/')
  return spec.split('/')[0]
}
function resolveLocal(spec, fromFile) {
  let base
  if (spec.startsWith('#/')) base = path.join(SRC, spec.slice(2))
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(path.join(ROOT, fromFile)), spec)
  else return null
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.css`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return rel(candidate)
  }
  return undefined
}

const IMPORT_RE = /(?:\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)['"]([^'"\n]+)['"]/g
for (const item of items.values()) {
  const deps = new Set()
  const registryDeps = new Set()
  for (const file of item.files) {
    if (!/\.(tsx?|css)$/.test(file)) continue
    const text = fs.readFileSync(path.join(ROOT, file), 'utf8')
    for (const match of text.matchAll(IMPORT_RE)) {
      const spec = match[1]
      if (spec.startsWith('#/') || spec.startsWith('.')) {
        const resolved = resolveLocal(spec, file)
        if (resolved === undefined) {
          console.warn(`[registry] unresolved local import ${spec} in ${file}`)
          continue
        }
        const target = allFileToItem.get(resolved)
        if (target && target !== item.name) registryDeps.add(target)
        else if (!target) console.warn(`[registry] import ${spec} in ${file} is not in an item`)
      } else if (!spec.startsWith('node:')) {
        const pkg = packageOf(spec)
        if (!EXT_SKIP.has(pkg)) deps.add(pkg)
      }
    }
  }
  item.dependencies = [...deps]
    .filter((d) => !d.startsWith('#'))
    .sort()
  item.registryDependencies = [...registryDeps].sort()
}

// ---------------------------------------------------------------------------
// registry.json — shadcn build inlines file contents into public/r/*.json.
// ---------------------------------------------------------------------------
const TYPE_BY_ITEM_TYPE = {
  'registry:ui': 'registry:ui',
  'registry:component': 'registry:component',
  'registry:lib': 'registry:lib',
  'registry:hook': 'registry:hook',
}
const registryItems = [...items.values()].map((item) => ({
  name: item.name,
  type: item.type,
  title: item.title,
  description: item.description,
  ...(item.dependencies.length ? { dependencies: item.dependencies } : {}),
  ...(item.registryDependencies.length
    ? {
        registryDependencies: item.registryDependencies.map(
          (name) => `${REGISTRY_BASE}/r/${name}.json`
        ),
      }
    : {}),
  files: item.files.map((file) => {
    const type = file.endsWith('.css') ? 'registry:file' : TYPE_BY_ITEM_TYPE[item.type]
    return { path: file, type, target: file }
  }),
}))

// `all`: every file in one add.
const allFiles = [...items.values()].flatMap((item) => item.files)
const allDeps = [...new Set([...items.values()].flatMap((item) => item.dependencies ?? []))].sort()
registryItems.push({
  name: 'all',
  type: 'registry:block',
  title: 'Everything',
  description: 'Every component, app composition, icon, helper and the token layer in one install.',
  dependencies: allDeps,
  files: allFiles.map((file) => ({
    path: file,
    type: file.endsWith('.css') ? 'registry:file' : 'registry:file',
    target: file,
  })),
})

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: REGISTRY_NAME,
  homepage: HOMEPAGE,
  items: registryItems,
}
fs.writeFileSync(path.join(ROOT, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`)

// Lightweight index for the docs site (no file contents).
const index = registryItems.map((item) => ({
  name: item.name,
  title: item.title,
  description: item.description,
  type: item.type,
  dependencies: item.dependencies ?? [],
  registryDependencies: item.registryDependencies ?? [],
  files: item.files.map((f) => f.path),
}))
fs.mkdirSync(path.join(SRC, 'generated'), { recursive: true })
fs.writeFileSync(
  path.join(SRC, 'generated/registry-index.json'),
  `${JSON.stringify(index, null, 2)}\n`
)

console.log(`[registry] ${registryItems.length} items written to registry.json`)

const cli = path.join(ROOT, 'node_modules/.bin/shadcn')
if (fs.existsSync(cli)) {
  const result = spawnSync(cli, ['build', 'registry.json', '-o', 'public/r'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (result.status !== 0) process.exit(result.status ?? 1)
} else {
  console.warn('[registry] shadcn CLI not found — skipped building public/r')
}
