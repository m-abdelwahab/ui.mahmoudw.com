"use client"

import * as React from "react"
import { cn } from "cn"

import {
  BellIcon,
  BracesIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  DatabaseIcon,
  EllipsisIcon,
  FilterIcon,
  FlashIcon,
  FlowchartIcon,
  HandIcon,
  InfoIcon,
  LayersIcon,
  ListTodoIcon,
  PanelRightIcon,
  PencilIcon,
  PlusIcon,
  PointerIcon,
  SearchIcon,
  SparklesIcon,
  TriangleAlertIcon,
} from "#/components/icons/icon"
import { Badge } from "#/components/ui/badge"
import { Button } from "#/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import { Input } from "#/components/ui/input"
import { Kbd } from "#/components/ui/kbd"
import { ScrollArea } from "#/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select"
import { Separator } from "#/components/ui/separator"
import { Switch } from "#/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group"
import { ConfirmDialog } from "#/components/app/confirm-dialog"
import {
  ADD_BUTTON_SIZE,
  CATEGORY_LABEL,
  NODE_HEIGHT,
  NODE_META,
  NODE_PAD_X,
  NODE_PAD_Y,
  NODE_WIDTH,
  WORKFLOW_FIELDS,
  WORKFLOW_VARIABLES,
  addLibraryNode,
  arrangeNodes,
  canvasSize,
  demoWorkflowNodes,
  duplicateNode,
  filterLibrary,
  insertVariable,
  isNodeConfigured,
  nodeDescription,
  removeNode,
  updateNode,
  workflowEdges,
  workflowReadiness,
  workflowWarnings,
  type WorkflowField,
  type WorkflowLibraryItem,
  type WorkflowNode,
  type WorkflowNodeCategory,
  type WorkflowNodeKind,
} from "#/components/app/workflow-model"

/* ------------------------------------------------------------------ tokens */

const NODE_ICON: Record<WorkflowNodeKind, React.ReactNode> = {
  trigger: <FlashIcon />,
  filter: <FilterIcon />,
  delay: <ClockIcon />,
  update: <PencilIcon />,
  notify: <BellIcon />,
  task: <ListTodoIcon />,
  agent: <SparklesIcon />,
}

const CATEGORY_TILE: Record<WorkflowNodeCategory, string> = {
  trigger: "bg-c-green/15 text-c-green",
  condition: "bg-c-yellow/15 text-c-yellow",
  record: "bg-c-indigo/15 text-c-indigo",
  task: "bg-c-cyan/15 text-c-cyan",
  ai: "bg-c-pink/15 text-c-pink",
  utility: "bg-c-orange/15 text-c-orange",
  notify: "bg-c-slate/15 text-c-slate",
}

const CATEGORY_ICON: Record<WorkflowNodeCategory, React.ReactNode> = {
  trigger: <FlashIcon />,
  condition: <FilterIcon />,
  record: <DatabaseIcon />,
  task: <ListTodoIcon />,
  ai: <SparklesIcon />,
  utility: <ClockIcon />,
  notify: <BellIcon />,
}

/** Floating panel width; the canvas keeps this much room so blocks can clear it. */
const PANEL_WIDTH = 344

/* ------------------------------------------------------------------- node */

export interface WorkflowNodeCardProps {
  node: WorkflowNode
  selected?: boolean
  onSelect?: () => void
  className?: string
}

/** One canvas node. Also usable on its own for state specimens. */
export const WorkflowNodeCard = React.forwardRef<
  HTMLButtonElement,
  WorkflowNodeCardProps
>(function WorkflowNodeCard({ node, selected = false, onSelect, className }, ref) {
  const meta = NODE_META[node.kind]
  const description = nodeDescription(node)
  const warning = !isNodeConfigured(node)

  return (
    <button
      ref={ref}
      type="button"
      data-slot="workflow-node"
      data-kind={node.kind}
      data-category={meta.category}
      data-selected={selected || undefined}
      data-invalid={warning || undefined}
      aria-pressed={selected}
      aria-label={`${node.title}. ${description}${warning ? ". Needs configuration." : ""}`}
      onClick={onSelect}
      className={cn(
        "group/node relative flex min-h-[72px] w-[200px] shrink-0 flex-col justify-center gap-1 rounded-lg border-[0.5px] bg-raised px-3 py-2 text-left outline-none select-none",
        "transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
        warning ? "border-destructive/40" : "border-line-chip",
        selected
          ? "border-ring ring-1 ring-ring"
          : "hover:border-line-inline hover:bg-row-hover",
        className,
      )}
    >
      <span className="flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-sm [&_svg]:size-3.5",
            CATEGORY_TILE[meta.category],
          )}
        >
          {NODE_ICON[node.kind]}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm leading-5 font-medium text-fg-1">
            {node.title}
          </span>
          <span
            className={cn(
              "truncate text-xs leading-4 font-ui text-fg-3",
              warning && "pr-4",
            )}
          >
            {description}
          </span>
        </span>
      </span>

      {warning ? (
        <span
          className="absolute right-1.5 bottom-1.5 text-destructive"
          title="This block needs configuration"
        >
          <TriangleAlertIcon className="size-3.5" />
        </span>
      ) : null}

      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-dot border-[0.5px] border-line-chip bg-raised transition-colors duration-hover-out group-hover/node:border-line-inline"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-dot border-[0.5px] border-line-chip bg-raised transition-colors duration-hover-out group-hover/node:border-line-inline"
      />
    </button>
  )
})

/* ------------------------------------------------------------------ field */

function ConfigField({
  node,
  field,
  onChange,
}: {
  node: WorkflowNode
  field: WorkflowField
  onChange: (node: WorkflowNode, key: string, value: string) => void
}) {
  const id = React.useId()
  const value = node.config[field.key] ?? ""
  const required = Boolean(field.required)
  const options = field.options ?? []
  const items = Object.fromEntries(options.map((item) => [item.value, item.label]))
  const acceptsText = field.control !== "select"

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex min-h-5 items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-fg-3">
          {field.label}
          {field.optional ? (
            <span className="font-normal text-fg-4"> (optional)</span>
          ) : null}
        </label>
        {acceptsText ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="size-5 text-fg-4 hover:text-fg-2"
                  aria-label={`Insert a variable in ${field.label}`}
                />
              }
            >
              <BracesIcon className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Insert variable</DropdownMenuLabel>
                {WORKFLOW_VARIABLES.map((variable) => (
                  <DropdownMenuItem
                    key={variable}
                    onClick={() =>
                      onChange(node, field.key, insertVariable(value, variable))
                    }
                  >
                    <BracesIcon className="text-fg-3" />
                    {variable}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
      </div>

      {acceptsText ? (
        <Input
          id={id}
          value={value}
          placeholder={field.placeholder}
          aria-required={required || undefined}
          className="h-control-lg"
          onChange={(event) => onChange(node, field.key, event.target.value)}
        />
      ) : (
        <Select
          items={items}
          value={value || null}
          onValueChange={(next) => onChange(node, field.key, String(next ?? ""))}
        >
          <SelectTrigger
            id={id}
            aria-label={field.label}
            aria-required={required || undefined}
            className="h-control-lg w-full"
          >
            <SelectValue placeholder={field.placeholder ?? "Select…"} />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {options.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ panel */

type PanelKind = "checklist" | "block" | "library"

function PanelHeader({
  title,
  back,
  onBack,
  onCollapse,
}: {
  title: string
  back?: boolean
  onBack?: () => void
  onCollapse: () => void
}) {
  return (
    <header className="flex h-11 shrink-0 items-center gap-1 border-b-[0.5px] border-line-panel px-2">
      {back ? (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Back to the overview"
          onClick={onBack}
        >
          <ChevronLeftIcon />
        </Button>
      ) : null}
      <h4 className="min-w-0 truncate px-1 text-xs font-medium text-fg-2">
        {title}
      </h4>
      <Button
        variant="ghost"
        size="icon-sm"
        className="ml-auto"
        aria-label="Collapse the side panel"
        onClick={onCollapse}
      >
        <PanelRightIcon />
      </Button>
    </header>
  )
}

function ChecklistPanel({
  nodes,
  selectedId,
  onOpen,
  onOpenLibrary,
}: {
  nodes: WorkflowNode[]
  selectedId: string | null
  onOpen: (id: string) => void
  onOpenLibrary: () => void
}) {
  const readiness = workflowReadiness(nodes)
  const ordered = [...nodes].sort((a, b) => a.x - b.x)

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h5 className="text-sm font-semibold text-fg-1">Checklist</h5>
        <span className="text-2xs text-fg-3">
          {readiness.ready} of {readiness.total} ready
        </span>
      </div>

      <div className="flex flex-col gap-0.5" role="list" aria-label="Workflow blocks">
        {ordered.map((node) => {
          const warning = workflowWarnings([node])[0]
          const selected = selectedId === node.id
          return (
            <div key={node.id} role="listitem">
              <button
                type="button"
                onClick={() => onOpen(node.id)}
                className={cn(
                  "flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left outline-none transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
                  selected ? "bg-selected" : "hover:bg-row-hover",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-px flex size-5 shrink-0 items-center justify-center rounded-xs",
                    warning
                      ? "text-destructive"
                      : "text-success [&_svg]:size-3.5",
                  )}
                >
                  {warning ? (
                    <TriangleAlertIcon className="size-3.5" />
                  ) : (
                    <CheckIcon className="size-3.5" />
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-xs font-medium text-fg-2">
                    {node.title}
                  </span>
                  <span
                    className={cn(
                      "truncate text-2xs",
                      warning ? "text-destructive" : "text-fg-3",
                    )}
                  >
                    {warning ? warning.text : nodeDescription(node)}
                  </span>
                </span>
                <ChevronRightIcon className="mt-0.5 size-3 shrink-0 text-fg-4" />
              </button>
            </div>
          )
        })}
      </div>

      <Separator />

      <Button variant="outline" size="sm" onClick={onOpenLibrary}>
        <PlusIcon />
        Add block
      </Button>

      <p className="text-2xs leading-relaxed text-fg-3">
        Every block runs in order, left to right. A warning names the input that is
        missing; nothing runs until the workflow is published.
      </p>
    </div>
  )
}

function BlockPanel({
  node,
  onBack,
  onCollapse,
  onConfigure,
  onContinueOnError,
  onDuplicate,
  onDelete,
}: {
  node: WorkflowNode
  onBack: () => void
  onCollapse: () => void
  onConfigure: (node: WorkflowNode, key: string, value: string) => void
  onContinueOnError: (node: WorkflowNode, checked: boolean) => void
  onDuplicate: (node: WorkflowNode) => void
  onDelete: (node: WorkflowNode) => void
}) {
  const meta = NODE_META[node.kind]
  const fields = WORKFLOW_FIELDS[node.kind]

  return (
    <>
      <PanelHeader title="Configure block" back onBack={onBack} onCollapse={onCollapse} />
      <ScrollArea
        className="min-h-0 flex-1"
        maskHeight={28}
        maskClassName="[--scroll-mask:var(--floating)]"
      >
        <div className="flex flex-col gap-4 p-3">
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-md [&_svg]:size-4",
                CATEGORY_TILE[meta.category],
              )}
            >
              {NODE_ICON[node.kind]}
            </span>
            <div className="min-w-0 flex-1">
              <h5 className="truncate text-[15px] leading-tight font-semibold text-fg-1">
                {node.title}
              </h5>
              <p className="mt-0.5 text-xs text-fg-3">{meta.label} · System</p>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${node.title} options`}
                  />
                }
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Block</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => onDuplicate(node)}>
                    Duplicate block
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  disabled={node.kind === "trigger"}
                  onClick={() => onDelete(node)}
                >
                  Delete block
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <p className="text-xs leading-relaxed text-fg-3">
            {nodeDescription(node)}
          </p>

          <Separator />

          <h6 className="text-xs font-semibold text-fg-2">Configuration</h6>

          <div className="flex flex-col gap-3">
            {fields.map((field) => (
              <ConfigField
                key={field.key}
                node={node}
                field={field}
                onChange={onConfigure}
              />
            ))}
          </div>
        </div>
      </ScrollArea>

      {node.kind !== "trigger" ? (
        <div className="flex shrink-0 flex-col gap-2.5 border-t-[0.5px] border-line-panel px-3 py-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-xs font-medium text-fg-2">
                Continue on error
              </span>
              <span className="text-2xs leading-relaxed text-fg-3">
                Keep later blocks running when this one fails.
              </span>
            </div>
            <Switch
              checked={node.continueOnError ?? false}
              onCheckedChange={(checked) => onContinueOnError(node, checked)}
              aria-label="Continue on error"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-fg-2">Cost</span>
            <Badge variant="outline" size="sm">
              1 credit
            </Badge>
          </div>
        </div>
      ) : null}
    </>
  )
}

function LibraryPanel({
  query,
  onQuery,
  filter,
  onFilter,
  hasTrigger,
  onAdd,
  onBack,
  onCollapse,
}: {
  query: string
  onQuery: (value: string) => void
  filter: "all" | "trigger" | "block"
  onFilter: (value: "all" | "trigger" | "block") => void
  hasTrigger: boolean
  onAdd: (item: WorkflowLibraryItem) => void
  onBack: () => void
  onCollapse: () => void
}) {
  const groups = filterLibrary(query, filter)

  return (
    <>
      <PanelHeader title="Block library" back onBack={onBack} onCollapse={onCollapse} />
      <ScrollArea
        className="min-h-0 flex-1"
        maskHeight={28}
        maskClassName="[--scroll-mask:var(--floating)]"
      >
        <div className="flex flex-col gap-3 p-3">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-fg-3" />
            <Input
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder="Search blocks"
              aria-label="Search blocks"
              className="pl-8"
            />
          </div>

          <ToggleGroup
            value={[filter]}
            onValueChange={(next: string[]) => {
              const value = next[0]
              if (value === "all" || value === "trigger" || value === "block") {
                onFilter(value)
              }
            }}
            size="sm"
            spacing={0.5}
            className="w-full"
            aria-label="Library filter"
          >
            <ToggleGroupItem value="all" className="flex-1">
              All
            </ToggleGroupItem>
            <ToggleGroupItem value="trigger" className="flex-1">
              Triggers
            </ToggleGroupItem>
            <ToggleGroupItem value="block" className="flex-1">
              Steps
            </ToggleGroupItem>
          </ToggleGroup>

          {groups.length === 0 ? (
            <div
              role="status"
              className="flex flex-col items-center gap-1 rounded-md border-[0.5px] border-dashed border-line-chip px-3 py-6 text-center"
            >
              <p className="text-xs font-medium text-fg-2">No matches</p>
              <p className="text-2xs text-fg-3">
                Try “task”, “notify” or “delay”.
              </p>
            </div>
          ) : (
            groups.map((group) => (
              <section
                key={group.category}
                aria-label={CATEGORY_LABEL[group.category]}
                className="flex flex-col gap-0.5"
              >
                <p className="flex h-7 items-center gap-1.5 px-1 text-xs font-medium text-fg-3">
                  <span aria-hidden="true" className="[&_svg]:size-3">
                    {CATEGORY_ICON[group.category]}
                  </span>
                  {CATEGORY_LABEL[group.category]}
                </p>
                {group.items.map((item) => {
                  const inUse = item.kind === "trigger" && hasTrigger
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={inUse}
                      onClick={() => onAdd(item)}
                      className={cn(
                        "flex w-full items-start gap-2 rounded-md p-1.5 text-left outline-none transition-colors duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
                        inUse ? "opacity-60" : "hover:bg-row-hover",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-sm [&_svg]:size-3.5",
                          CATEGORY_TILE[item.category],
                        )}
                      >
                        {CATEGORY_ICON[item.category]}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-xs font-medium text-fg-2">
                          {item.name}
                        </span>
                        <span className="truncate text-2xs text-fg-3">
                          {item.note}
                        </span>
                      </span>
                      {inUse ? (
                        <Badge variant="outline" size="sm" className="mt-0.5">
                          In use
                        </Badge>
                      ) : (
                        <PlusIcon className="mt-1 size-3.5 shrink-0 text-fg-4" />
                      )}
                    </button>
                  )
                })}
              </section>
            ))
          )}

          <p className="text-2xs leading-relaxed text-fg-3">
            Blocks are added after the last step. Every new block starts
            unconfigured and shows a warning until its required fields are filled.
          </p>
        </div>
      </ScrollArea>
    </>
  )
}

/* --------------------------------------------------------------- workflow */

export interface WorkflowValue {
  name: string
  nodes: WorkflowNode[]
}

export interface WorkflowProps {
  value?: WorkflowValue
  defaultValue?: WorkflowValue
  onValueChange?: (value: WorkflowValue) => void
  defaultSelectedId?: string | null
  className?: string
}

/** A full workflow builder: canvas, block panel and library. Draft only. */
export const Workflow = React.forwardRef<HTMLDivElement, WorkflowProps>(
  function Workflow(
    {
      value,
      defaultValue,
      onValueChange,
      defaultSelectedId = null,
      className,
    },
    ref,
  ) {
    const [internal, setInternal] = React.useState<WorkflowValue>(
      () =>
        defaultValue ?? {
          name: "Deal moved to Won",
          nodes: demoWorkflowNodes(),
        },
    )
    const current = value ?? internal

    const [selectedId, setSelectedId] = React.useState<string | null>(
      defaultSelectedId,
    )
    const [panel, setPanel] = React.useState<PanelKind>(
      defaultSelectedId ? "block" : "checklist",
    )
    const [panelOpen, setPanelOpen] = React.useState(true)
    const [libraryFilter, setLibraryFilter] = React.useState<
      "all" | "trigger" | "block"
    >("all")
    const [query, setQuery] = React.useState("")
    const [zoom, setZoom] = React.useState(100)
    const [mode, setMode] = React.useState<"pointer" | "hand">("pointer")
    const [panning, setPanning] = React.useState(false)
    const [pendingDelete, setPendingDelete] = React.useState<WorkflowNode | null>(
      null,
    )

    const viewportRef = React.useRef<HTMLDivElement | null>(null)
    const [viewportSize, setViewportSize] = React.useState({
      width: 0,
      height: 0,
    })
    const panRef = React.useRef<{
      x: number
      y: number
      left: number
      top: number
    } | null>(null)

    React.useEffect(() => {
      const element = viewportRef.current
      if (!element) return
      const update = () =>
        setViewportSize({
          width: element.clientWidth,
          height: element.clientHeight,
        })
      const observer = new ResizeObserver(update)
      observer.observe(element)
      update()
      return () => observer.disconnect()
    }, [])

    const commit = React.useCallback(
      (next: WorkflowValue) => {
        if (value === undefined) setInternal(next)
        onValueChange?.(next)
      },
      [onValueChange, value],
    )

    const commitNodes = React.useCallback(
      (nodes: WorkflowNode[]) => {
        commit({ ...current, nodes })
      },
      [commit, current],
    )

    const nodes = current.nodes
    const selected = nodes.find((node) => node.id === selectedId) ?? null
    const scale = zoom / 100
    const natural = canvasSize(nodes, panelOpen ? PANEL_WIDTH - 24 : 0)
    const edges = workflowEdges(nodes)
    const contentWidth = Math.max(natural.width * scale, viewportSize.width)
    const contentHeight = Math.max(natural.height * scale, viewportSize.height)
    const offsetY = Math.max(
      0,
      (contentHeight - natural.height * scale) / 2,
    )
    const markerId = `wf-arrow-${React.useId().replace(/:/g, "")}`
    const last = [...nodes].sort((a, b) => a.x - b.x).at(-1)
    const hasTrigger = nodes.some((node) => node.kind === "trigger")

    const openNode = React.useCallback((id: string) => {
      setSelectedId(id)
      setPanel("block")
      setPanelOpen(true)
    }, [])

    const openChecklist = React.useCallback(() => {
      setSelectedId(null)
      setPanel("checklist")
      setPanelOpen(true)
    }, [])

    const openLibrary = React.useCallback(() => {
      setPanel("library")
      setPanelOpen(true)
    }, [])

    const configure = React.useCallback(
      (node: WorkflowNode, key: string, next: string) => {
        commitNodes(
          updateNode(nodes, node.id, (target) => ({
            config: { ...target.config, [key]: next },
          })),
        )
      },
      [commitNodes, nodes],
    )

    const setContinueOnError = React.useCallback(
      (node: WorkflowNode, checked: boolean) => {
        commitNodes(updateNode(nodes, node.id, { continueOnError: checked }))
      },
      [commitNodes, nodes],
    )

    const addItem = React.useCallback(
      (item: WorkflowLibraryItem) => {
        if (item.kind === "trigger" && hasTrigger) return
        let id = item.id
        let suffix = 2
        while (nodes.some((node) => node.id === id)) {
          id = `${item.id}-${suffix}`
          suffix += 1
        }
        const node = addLibraryNode(nodes, item, id)
        commitNodes([...nodes, node])
        setSelectedId(id)
        setPanel("block")
        setQuery("")
        requestAnimationFrame(() => {
          const element = viewportRef.current
          if (!element) return
          const right = (node.x + NODE_WIDTH) * scale
          const visible = element.clientWidth - PANEL_WIDTH - 16
          if (right > element.scrollLeft + visible) {
            element.scrollTo({ left: right - visible, behavior: "smooth" })
          }
        })
      },
      [commitNodes, hasTrigger, nodes, scale],
    )

    const duplicate = React.useCallback(
      (node: WorkflowNode) => {
        const next = duplicateNode(nodes, node.id)
        commitNodes(next)
        const copy = next.find((candidate) => !nodes.some((n) => n.id === candidate.id))
        if (copy) openNode(copy.id)
      },
      [commitNodes, nodes, openNode],
    )

    const requestDelete = React.useCallback(
      (node: WorkflowNode) => {
        if (node.kind === "trigger") return
        setPendingDelete(node)
      },
      [],
    )

    const confirmDelete = React.useCallback(() => {
      if (!pendingDelete) return
      const next = removeNode(nodes, pendingDelete.id)
      commitNodes(next)
      setPendingDelete(null)
      setSelectedId(null)
      setPanel("checklist")
    }, [commitNodes, nodes, pendingDelete])

    const organise = React.useCallback(() => {
      commitNodes(arrangeNodes(nodes))
    }, [commitNodes, nodes])

    const fit = React.useCallback(() => {
      const element = viewportRef.current
      if (!element) return
      const ratio = Math.min(
        1,
        (element.clientWidth - 48) / Math.max(natural.width, 1),
      )
      setZoom(Math.max(50, Math.min(100, Math.round(ratio * 100))))
    }, [natural.width])

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        return
      }
      if (event.key === "b" || event.key === "B") {
        event.preventDefault()
        openLibrary()
      }
      if (
        event.key === "Backspace" &&
        selected &&
        selected.kind !== "trigger"
      ) {
        event.preventDefault()
        requestDelete(selected)
      }
      if (event.key === "0" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setZoom(100)
      }
      if (event.key === "Escape") {
        openChecklist()
      }
    }

    const startPan = (event: React.PointerEvent<HTMLDivElement>) => {
      if (mode !== "hand" || event.button !== 0) return
      if (
        (event.target as HTMLElement).closest(
          '[data-slot="workflow-panel"], [data-slot="workflow-toolbar"]',
        )
      ) {
        return
      }
      const element = viewportRef.current
      if (!element) return
      panRef.current = {
        x: event.clientX,
        y: event.clientY,
        left: element.scrollLeft,
        top: element.scrollTop,
      }
      setPanning(true)
      event.currentTarget.setPointerCapture?.(event.pointerId)
      event.preventDefault()
    }

    const movePan = (event: React.PointerEvent<HTMLDivElement>) => {
      const pan = panRef.current
      const element = viewportRef.current
      if (!pan || !element) return
      element.scrollLeft = pan.left - (event.clientX - pan.x)
      element.scrollTop = pan.top - (event.clientY - pan.y)
    }

    const endPan = () => {
      panRef.current = null
      setPanning(false)
    }

    return (
      <div
        ref={ref}
        data-slot="workflow"
        className={cn(
          "flex min-h-0 w-full flex-col overflow-hidden rounded-lg border-[0.5px] border-line-panel bg-panel",
          className,
        )}
      >
        <header className="flex h-11 shrink-0 items-center gap-2 border-b-[0.5px] border-line-panel px-2.5">
          <span aria-hidden="true" className="text-fg-3 [&_svg]:size-4">
            <FlowchartIcon />
          </span>
          <span className="text-xs text-fg-3">Workflows</span>
          <ChevronRightIcon className="size-3 text-fg-4" />
          <h3 className="min-w-0 truncate text-sm font-medium text-fg-1">
            {current.name}
          </h3>
          <Badge variant="outline" size="sm" className="ml-1">
            Draft
          </Badge>
          <span className="ml-auto hidden items-center gap-1.5 text-2xs text-fg-4 sm:flex">
            <InfoIcon className="size-3.5" />
            Nothing runs or publishes
          </span>
        </header>

        <div
          role="region"
          aria-label="Workflow canvas. Press B for the block library, Backspace to delete the selected block, Command 0 to reset zoom."
          data-slot="workflow-canvas"
          tabIndex={0}
          className={cn(
            "relative min-h-0 flex-1 outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-[-1px]",
            mode === "hand" && (panning ? "cursor-grabbing" : "cursor-grab"),
          )}
          onKeyDown={onKeyDown}
          onPointerDown={startPan}
          onPointerMove={movePan}
          onPointerUp={endPan}
          onPointerCancel={endPan}
          onPointerLeave={endPan}
        >
          <div className="absolute inset-0">
            <ScrollArea
              viewportRef={viewportRef}
              className="h-full w-full"
              maskHeight={16}
              maskClassName="[--scroll-mask:var(--panel)]"
            >
            <div
              className="relative"
              style={{
                width: contentWidth,
                height: contentHeight,
              }}
            >
              <div
                className="relative origin-top-left"
                style={{
                  width: natural.width,
                  height: natural.height,
                  transform: `translateY(${offsetY}px) scale(${scale})`,
                }}
              >
                <svg
                  aria-hidden="true"
                  width={natural.width}
                  height={natural.height}
                  className="pointer-events-none absolute inset-0 overflow-visible"
                >
                  <defs>
                    <marker
                      id={markerId}
                      viewBox="0 0 8 8"
                      refX="7"
                      refY="4"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M0 0 L8 4 L0 8 z" className="fill-line-chip" />
                    </marker>
                  </defs>
                  {edges.map((edge) => (
                    <path
                      key={edge.id}
                      d={edge.d}
                      fill="none"
                      strokeWidth={1}
                      markerEnd={`url(#${markerId})`}
                      className="stroke-line-chip"
                    />
                  ))}
                </svg>

                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="absolute"
                    style={{ left: node.x, top: node.y }}
                  >
                    <WorkflowNodeCard
                      node={node}
                      selected={selectedId === node.id}
                      onSelect={
                        mode === "pointer" ? () => openNode(node.id) : undefined
                      }
                    />
                  </div>
                ))}

                <Button
                  variant="default"
                  size="icon-xs"
                  aria-label="Add block"
                  className="absolute rounded-xs p-0 shadow-button [&_svg:not([class*='size-'])]:size-3"
                  style={{
                    left: last
                      ? last.x + NODE_WIDTH + 16
                      : NODE_PAD_X,
                    top: (last?.y ?? NODE_PAD_Y) + NODE_HEIGHT / 2 - ADD_BUTTON_SIZE / 2,
                    width: ADD_BUTTON_SIZE,
                    height: ADD_BUTTON_SIZE,
                  }}
                  onClick={openLibrary}
                >
                  <PlusIcon />
                </Button>
              </div>
            </div>
            </ScrollArea>
          </div>

          <div
            role="toolbar"
            aria-label="Canvas tools"
            data-slot="workflow-toolbar"
            className="absolute bottom-3 left-1/2 z-10 flex h-11 -translate-x-1/2 items-center gap-1 rounded-toolbar border-[0.5px] border-line-floating bg-floating p-1 shadow-menu"
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1.5 px-2 text-fg-2"
                    aria-label={`Zoom ${zoom}%`}
                  />
                }
              >
                <SearchIcon className="size-3.5" />
                <span className="tabular-nums">{zoom}%</span>
                <ChevronDownIcon className="size-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="center">
                {[50, 75, 100, 125, 150].map((level) => (
                  <DropdownMenuItem key={level} onClick={() => setZoom(level)}>
                    {level}%
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={fit}>Fit to canvas</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-line-floating" />

            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Hand tool"
              aria-pressed={mode === "hand"}
              className={mode === "hand" ? "bg-selected text-fg-1" : undefined}
              onClick={() => setMode("hand")}
            >
              <HandIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Pointer tool"
              aria-pressed={mode === "pointer"}
              className={mode === "pointer" ? "bg-selected text-fg-1" : undefined}
              onClick={() => setMode("pointer")}
            >
              <PointerIcon />
            </Button>

            <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-line-floating" />

            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Organise blocks"
              onClick={organise}
            >
              <LayersIcon />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5"
              onClick={openLibrary}
            >
              <PlusIcon className="size-3.5" />
              Add block
              <Kbd>B</Kbd>
            </Button>
          </div>

          {panelOpen ? (
            <aside
              aria-label="Workflow side panel"
              data-slot="workflow-panel"
              className="absolute inset-y-2 right-2 z-20 flex flex-col overflow-hidden rounded-xl border-[0.5px] border-line-floating bg-floating shadow-menu"
              style={{ width: `min(${PANEL_WIDTH}px, calc(100% - 1rem))` }}
            >
              {panel === "checklist" ? (
                <>
                  <PanelHeader
                    title="Overview"
                    onCollapse={() => setPanelOpen(false)}
                  />
                  <ScrollArea
                    className="min-h-0 flex-1"
                    maskHeight={28}
                    maskClassName="[--scroll-mask:var(--floating)]"
                  >
                    <ChecklistPanel
                      nodes={nodes}
                      selectedId={selectedId}
                      onOpen={openNode}
                      onOpenLibrary={openLibrary}
                    />
                  </ScrollArea>
                </>
              ) : null}

              {panel === "block" && selected ? (
                <BlockPanel
                  node={selected}
                  onBack={openChecklist}
                  onCollapse={() => setPanelOpen(false)}
                  onConfigure={configure}
                  onContinueOnError={setContinueOnError}
                  onDuplicate={duplicate}
                  onDelete={requestDelete}
                />
              ) : null}

              {panel === "block" && !selected ? (
                <>
                  <PanelHeader
                    title="Block"
                    back
                    onBack={openChecklist}
                    onCollapse={() => setPanelOpen(false)}
                  />
                  <p className="p-3 text-xs text-fg-3">
                    Select a block on the canvas to configure it.
                  </p>
                </>
              ) : null}

              {panel === "library" ? (
                <LibraryPanel
                  query={query}
                  onQuery={setQuery}
                  filter={libraryFilter}
                  onFilter={setLibraryFilter}
                  hasTrigger={hasTrigger}
                  onAdd={addItem}
                  onBack={openChecklist}
                  onCollapse={() => setPanelOpen(false)}
                />
              ) : null}
            </aside>
          ) : (
            <Button
              variant="outline"
              size="icon-sm"
              className="absolute top-2 right-2 z-20 bg-floating shadow-menu"
              aria-label="Open the side panel"
              onClick={() => setPanelOpen(true)}
            >
              <PanelRightIcon />
            </Button>
          )}

          {pendingDelete ? (
            <ConfirmDialog
              open
              onOpenChange={(open) => {
                if (!open) setPendingDelete(null)
              }}
              title={`Delete “${pendingDelete.title}”?`}
              description="This removes the block and its connections. Blocks after it keep their settings."
              confirmLabel="Delete block"
              onConfirm={confirmDelete}
            />
          ) : null}
        </div>
      </div>
    )
  },
)

Workflow.displayName = "Workflow"

export type { WorkflowNode, WorkflowNodeKind, WorkflowLibraryItem }
