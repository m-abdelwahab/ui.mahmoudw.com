/**
 * Workflow builder model — pure layout, validation and library logic.
 * The UI lives in `workflow.tsx`; this file has no React so it can be tested.
 *
 * The builder model: trigger/block canvas, config panel, checklist and block
 * library, rebuilt with the app's control grammar.
 */

export type WorkflowNodeKind =
  | "trigger"
  | "filter"
  | "delay"
  | "update"
  | "notify"
  | "task"
  | "agent"

export type WorkflowNodeCategory =
  | "trigger"
  | "condition"
  | "record"
  | "task"
  | "ai"
  | "utility"
  | "notify"

export interface WorkflowNode {
  id: string
  kind: WorkflowNodeKind
  title: string
  x: number
  y: number
  config: Record<string, string>
  continueOnError?: boolean
}

export type WorkflowFieldControl = "text" | "select"

export interface WorkflowFieldOption {
  value: string
  label: string
}

export interface WorkflowField {
  key: string
  label: string
  control?: WorkflowFieldControl
  optional?: boolean
  required?: boolean
  placeholder?: string
  options?: WorkflowFieldOption[]
}

export const NODE_WIDTH = 200
export const NODE_HEIGHT = 72
export const NODE_GAP = 40
export const NODE_PAD_X = 28
export const NODE_PAD_Y = 92
export const ADD_BUTTON_SIZE = 20

const option = (value: string): WorkflowFieldOption => ({ value, label: value })

/** Every configurable field, in panel order. `required` drives the warning. */
export const WORKFLOW_FIELDS: Record<WorkflowNodeKind, WorkflowField[]> = {
  trigger: [
    {
      key: "event",
      label: "Event",
      control: "select",
      required: true,
      options: [
        option("Deal stage changed"),
        option("Record created"),
        option("Record updated"),
      ],
    },
    {
      key: "object",
      label: "Object",
      control: "select",
      required: true,
      options: [option("Deals"), option("Companies"), option("People")],
    },
    {
      key: "to",
      label: "Becomes",
      required: true,
      placeholder: "Won",
    },
  ],
  filter: [
    {
      key: "attribute",
      label: "Attribute",
      control: "select",
      required: true,
      options: [option("Deal stage"), option("Deal value"), option("Owner")],
    },
    {
      key: "operator",
      label: "Operator",
      control: "select",
      required: true,
      options: [option("is"), option("is not"), option("is any of")],
    },
    { key: "value", label: "Value", required: true, placeholder: "Won" },
  ],
  delay: [
    {
      key: "duration",
      label: "Duration",
      required: true,
      placeholder: "60",
    },
    {
      key: "unit",
      label: "Unit",
      control: "select",
      required: true,
      options: ["Minutes", "Hours", "Days"].map(option),
    },
  ],
  update: [
    {
      key: "attribute",
      label: "Attribute",
      control: "select",
      required: true,
      options: [option("Next step"), option("Stage"), option("Owner")],
    },
    { key: "value", label: "Value", required: true, placeholder: "A value" },
  ],
  notify: [
    {
      key: "recipient",
      label: "Recipient",
      control: "select",
      required: true,
      options: [option("Mahmoud"), option("Production team")],
    },
    {
      key: "message",
      label: "Message",
      required: true,
      placeholder: "Write a message…",
    },
  ],
  task: [
    {
      key: "title",
      label: "Task content",
      required: true,
      placeholder: "What needs doing?",
    },
    { key: "due", label: "Due", optional: true, placeholder: "Select a date…" },
    {
      key: "linked",
      label: "Linked records",
      control: "select",
      optional: true,
      placeholder: "Select a record",
      options: [
        option("The triggering deal"),
        option("The deal's company"),
      ],
    },
    {
      key: "assignees",
      label: "Assignees",
      control: "select",
      optional: true,
      placeholder: "Select actors",
      options: [option("Mahmoud"), option("Production team")],
    },
  ],
  agent: [
    {
      key: "prompt",
      label: "Prompt",
      required: true,
      placeholder: "Describe what the agent should do",
    },
    {
      key: "output",
      label: "Output mode",
      control: "select",
      required: true,
      options: [option("Plaintext"), option("Structured")],
    },
  ],
}

export const NODE_META: Record<
  WorkflowNodeKind,
  { label: string; category: WorkflowNodeCategory }
> = {
  trigger: { label: "Trigger", category: "trigger" },
  filter: { label: "Filter", category: "condition" },
  delay: { label: "Delay", category: "utility" },
  update: { label: "Update record", category: "record" },
  notify: { label: "Notification", category: "notify" },
  task: { label: "Task", category: "task" },
  agent: { label: "AI agent", category: "ai" },
}

export const CATEGORY_LABEL: Record<WorkflowNodeCategory, string> = {
  trigger: "Triggers",
  condition: "Conditions",
  record: "Records",
  task: "Tasks",
  ai: "AI & agents",
  utility: "Utilities",
  notify: "Notifications",
}

export interface WorkflowLibraryItem {
  id: string
  name: string
  note: string
  kind: WorkflowNodeKind
  category: WorkflowNodeCategory
}

export const WORKFLOW_LIBRARY: WorkflowLibraryItem[] = [
  {
    id: "stage-changed",
    name: "Deal stage changed",
    note: "A deal moves to another stage",
    kind: "trigger",
    category: "trigger",
  },
  {
    id: "record-created",
    name: "Record created",
    note: "A record is added to an object",
    kind: "trigger",
    category: "trigger",
  },
  {
    id: "record-updated",
    name: "Record updated",
    note: "Any attribute changes",
    kind: "trigger",
    category: "trigger",
  },
  {
    id: "filter",
    name: "Filter",
    note: "Stop unless conditions match",
    kind: "filter",
    category: "condition",
  },
  {
    id: "delay",
    name: "Delay",
    note: "Wait for a fixed time",
    kind: "delay",
    category: "utility",
  },
  {
    id: "wait-until",
    name: "Wait until",
    note: "Wait for a date or moment",
    kind: "delay",
    category: "utility",
  },
  {
    id: "update-record",
    name: "Update record",
    note: "Change attributes on the deal",
    kind: "update",
    category: "record",
  },
  {
    id: "create-record",
    name: "Create record",
    note: "A new record from these fields",
    kind: "update",
    category: "record",
  },
  {
    id: "create-task",
    name: "Create task",
    note: "Add a task to a record",
    kind: "task",
    category: "task",
  },
  {
    id: "update-task",
    name: "Update task",
    note: "Change a task's content",
    kind: "task",
    category: "task",
  },
  {
    id: "custom-agent",
    name: "Custom agent",
    note: "Prompt an agent with record data",
    kind: "agent",
    category: "ai",
  },
  {
    id: "summarize-record",
    name: "Summarize record",
    note: "Write a short brief",
    kind: "agent",
    category: "ai",
  },
  {
    id: "send-notification",
    name: "Send notification",
    note: "Tell a member about it",
    kind: "notify",
    category: "notify",
  },
  {
    id: "send-request",
    name: "Send request",
    note: "Ask someone to approve",
    kind: "notify",
    category: "notify",
  },
]

export const WORKFLOW_VARIABLES = [
  "{Deal name}",
  "{Deal value}",
  "{Owner}",
  "{Company domain}",
] as const

/* ---------------------------------------------------------------- layout */

export function arrangeNodes(nodes: WorkflowNode[]): WorkflowNode[] {
  return nodes.map((node, index) => ({
    ...node,
    x: NODE_PAD_X + index * (NODE_WIDTH + NODE_GAP),
    y: NODE_PAD_Y,
  }))
}

export function nextNodeX(nodes: WorkflowNode[]): number {
  if (nodes.length === 0) return NODE_PAD_X
  return Math.max(...nodes.map((node) => node.x + NODE_WIDTH)) + NODE_GAP
}

export function canvasSize(
  nodes: WorkflowNode[],
  rightInset = 0,
): { width: number; height: number } {
  const right = Math.max(
    NODE_PAD_X + NODE_WIDTH,
    ...nodes.map((node) => node.x + NODE_WIDTH),
  )
  const bottom = Math.max(
    NODE_PAD_Y + NODE_HEIGHT,
    ...nodes.map((node) => node.y + NODE_HEIGHT),
  )
  return {
    // Room for the add-block square after the last node, plus any floating
    // side panel that should not permanently cover the last block.
    width: right + ADD_BUTTON_SIZE + NODE_PAD_X + 24 + rightInset,
    height: bottom + NODE_PAD_Y,
  }
}

export interface WorkflowEdge {
  id: string
  from: string
  to: string
  d: string
}

/** Left-to-right cubic edges, in node order. */
export function workflowEdges(nodes: WorkflowNode[]): WorkflowEdge[] {
  const ordered = [...nodes].sort((a, b) => a.x - b.x)
  return ordered.slice(0, -1).map((from, index) => {
    const to = ordered[index + 1]
    const sx = from.x + NODE_WIDTH
    const sy = from.y + NODE_HEIGHT / 2
    const ex = to.x
    const ey = to.y + NODE_HEIGHT / 2
    const mid = (sx + ex) / 2
    return {
      id: `${from.id}->${to.id}`,
      from: from.id,
      to: to.id,
      d: `M${sx} ${sy} C${mid} ${sy}, ${mid} ${ey}, ${ex} ${ey}`,
    }
  })
}

/* ---------------------------------------------------------- descriptions */

function clean(value: string | undefined): string {
  return value?.trim() ?? ""
}

/** The second line on a node. Never empty: it invites configuration. */
export function nodeDescription(node: WorkflowNode): string {
  const config = node.config
  switch (node.kind) {
    case "trigger": {
      const object = clean(config.object) || "Records"
      const event = clean(config.event) || "an event happens"
      const to = clean(config.to)
      return `${object} · ${event.toLowerCase()}${to ? ` to ${to}` : ""}`
    }
    case "filter": {
      const attribute = clean(config.attribute)
      const operator = clean(config.operator)
      const value = clean(config.value)
      return attribute && operator && value
        ? `${attribute} ${operator} ${value}`
        : "Choose a condition"
    }
    case "delay": {
      const duration = clean(config.duration)
      const unit = clean(config.unit) || "days"
      return duration ? `Wait ${duration} ${unit.toLowerCase()}` : "No duration set"
    }
    case "update": {
      const attribute = clean(config.attribute)
      const value = clean(config.value)
      return attribute && value ? `Set ${attribute} to “${value}”` : "Nothing to update yet"
    }
    case "notify":
      return clean(config.recipient)
        ? `Notify ${config.recipient}`
        : "Choose who to notify"
    case "task":
      return clean(config.title) || "Add task content"
    case "agent":
      return clean(config.prompt) || "Add a prompt"
  }
}

/* ------------------------------------------------------------- validation */

export interface WorkflowWarning {
  id: string
  field: string
  text: string
}

export function nodeWarnings(node: WorkflowNode): WorkflowWarning[] {
  return WORKFLOW_FIELDS[node.kind]
    .filter((field) => field.required && !clean(node.config[field.key]))
    .map((field) => ({
      id: node.id,
      field: field.key,
      text: `${field.label} is required`,
    }))
}

/** Every warning in canvas order. */
export function workflowWarnings(nodes: WorkflowNode[]): WorkflowWarning[] {
  return [...nodes]
    .sort((a, b) => a.x - b.x)
    .flatMap((node) => nodeWarnings(node))
}

export function isNodeConfigured(node: WorkflowNode): boolean {
  return nodeWarnings(node).length === 0
}

export function workflowReadiness(nodes: WorkflowNode[]): {
  ready: number
  total: number
} {
  return {
    ready: nodes.filter(isNodeConfigured).length,
    total: nodes.length,
  }
}

/* ---------------------------------------------------------------- updates */

export function updateNode(
  nodes: WorkflowNode[],
  id: string,
  patch: Partial<WorkflowNode> | ((node: WorkflowNode) => Partial<WorkflowNode>),
): WorkflowNode[] {
  return nodes.map((node) =>
    node.id === id
      ? { ...node, ...(typeof patch === "function" ? patch(node) : patch) }
      : node,
  )
}

export function removeNode(nodes: WorkflowNode[], id: string): WorkflowNode[] {
  return nodes.filter((node) => node.id !== id)
}

export function duplicateNode(nodes: WorkflowNode[], id: string): WorkflowNode[] {
  const source = nodes.find((node) => node.id === id)
  if (!source) return nodes
  let copyId = `${id}-copy`
  let suffix = 2
  while (nodes.some((node) => node.id === copyId)) {
    copyId = `${id}-copy-${suffix}`
    suffix += 1
  }
  const copy: WorkflowNode = {
    ...source,
    id: copyId,
    title: `${source.title} copy`,
    x: nextNodeX(nodes),
    config: { ...source.config },
  }
  return [...nodes, copy]
}

export function addLibraryNode(
  nodes: WorkflowNode[],
  item: WorkflowLibraryItem,
  id: string,
): WorkflowNode {
  return {
    id,
    kind: item.kind,
    title: item.name,
    x: nextNodeX(nodes),
    y: NODE_PAD_Y,
    config: {},
  }
}

/** Append a variable at the end of a field value. */
export function insertVariable(value: string, variable: string): string {
  const current = value.trimEnd()
  return current ? `${current} ${variable}` : variable
}

/* ---------------------------------------------------------------- library */

export function filterLibrary(
  query: string,
  filter: "all" | "trigger" | "block",
): { category: WorkflowNodeCategory; items: WorkflowLibraryItem[] }[] {
  const needle = query.trim().toLowerCase()
  const order: WorkflowNodeCategory[] = [
    "trigger",
    "condition",
    "record",
    "task",
    "ai",
    "utility",
    "notify",
  ]

  return order
    .map((category) => ({
      category,
      items: WORKFLOW_LIBRARY.filter(
        (item) =>
          item.category === category &&
          (filter === "all" ||
            (filter === "trigger" && item.kind === "trigger") ||
            (filter === "block" && item.kind !== "trigger")) &&
          (needle === "" ||
            `${item.name} ${item.note}`.toLowerCase().includes(needle)),
      ),
    }))
    .filter((group) => group.items.length > 0)
}

/* -------------------------------------------------------------- demo data */

/** Trigger → unconfigured task → configured notification. */
export function demoWorkflowNodes(): WorkflowNode[] {
  return arrangeNodes([
    {
      id: "trigger",
      kind: "trigger",
      title: "Deal moved to Won",
      x: 0,
      y: 0,
      config: { event: "Deal stage changed", object: "Deals", to: "Won" },
    },
    {
      id: "create-task",
      kind: "task",
      title: "Create production task",
      x: 0,
      y: 0,
      config: { title: "", due: "", linked: "", assignees: "" },
    },
    {
      id: "notify",
      kind: "notify",
      title: "Notify the production team",
      x: 0,
      y: 0,
      config: {
        recipient: "Mahmoud",
        message: "{Deal name} is ready for production",
      },
    },
  ])
}
