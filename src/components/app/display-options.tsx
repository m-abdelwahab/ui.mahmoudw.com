import type { ComponentProps } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select"
import { Toggle } from "#/components/ui/toggle"
import { PopoverContent } from "#/components/ui/popover"
import { Button } from "#/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group"
import { cn } from "cn"

export type IssueView = "list" | "board"

export interface DisplayOptionsValue {
  view: IssueView
  grouping: string
  subGrouping: string
  ordering: string
  showCompleted: string
  /** Visible row properties. */
  properties: string[]
}

export const displayOptionsDefaults: DisplayOptionsValue = {
  view: "list",
  grouping: "project",
  subGrouping: "none",
  ordering: "priority",
  showCompleted: "all",
  properties: [
    "ID",
    "Status",
    "Assignee",
    "Due date",
    "Labels",
    "Created",
  ],
}

const PROPERTY_TOGGLES = [
  "ID",
  "Status",
  "Assignee",
  "Creator",
  "Due date",
  "Milestone",
  "Labels",
  "Links",
  "Created",
  "Updated",
] as const

const GROUPING_OPTIONS = [
  { value: "project", label: "Project" },
  { value: "status", label: "Status" },
  { value: "priority", label: "Priority" },
  { value: "assignee", label: "Assignee" },
  { value: "none", label: "No grouping" },
]

const SUB_GROUPING_OPTIONS = [
  { value: "none", label: "No grouping" },
  { value: "priority", label: "Priority" },
  { value: "assignee", label: "Assignee" },
]

const ORDERING_OPTIONS = [
  { value: "priority", label: "Priority" },
  { value: "manual", label: "Manual" },
  { value: "created", label: "Created" },
  { value: "due-date", label: "Due date" },
]

const SHOW_COMPLETED_OPTIONS = [
  { value: "all", label: "All issues" },
  { value: "hide", label: "Hide completed" },
]

export interface DisplayOptionsProps
  extends ComponentProps<typeof PopoverContent> {
  value: DisplayOptionsValue
  onValueChange?: (value: DisplayOptionsValue) => void
  onReset?: () => void
}

function OptionRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex h-8 items-center justify-between gap-2">
      <span className="text-xs font-medium text-fg-2">{label}</span>
      {children}
    </div>
  )
}

function SmallSelect({
  value,
  onValueChange,
  options,
  "aria-label": ariaLabel,
}: {
  value: string
  onValueChange?: (value: string) => void
  options: ReadonlyArray<{ value: string; label: string }>
  "aria-label"?: string
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => onValueChange?.(next as string)}
    >
      <SelectTrigger
        size="sm"
        aria-label={ariaLabel}
        className="h-chip w-[124px] px-2 text-xs font-ui [&_svg]:size-3"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/**
 * Display-options popover content (301 wide, rounded-xl floating):
 * List|Board segmented control, Grouping / Sub-grouping / Ordering /
 * "Show completed" selects, property toggle chips, Reset / "Set default for
 * everyone" footer. Controlled via `value` / `onValueChange`.
 *
 * Usage: `<Popover><PopoverTrigger … /><DisplayOptions value={v} onValueChange={set} /></Popover>`
 */
export function DisplayOptions({
  value,
  onValueChange,
  onReset,
  className,
  ...props
}: DisplayOptionsProps) {
  const patch = (partial: Partial<DisplayOptionsValue>) =>
    onValueChange?.({ ...value, ...partial })

  return (
    <PopoverContent
      align="end"
      className={cn("w-[301px] gap-3 rounded-xl", className)}
      {...props}
    >
      <ToggleGroup
        spacing={0}
        size="sm"
        className="w-full rounded-action-24 border-[0.5px] border-line-chip p-0.5"
        value={[value.view]}
        onValueChange={(next) => {
          const view = (next as IssueView[])[0]
          if (view) patch({ view })
        }}
      >
        <ToggleGroupItem value="list" className="flex-1 justify-center">
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="board" className="flex-1 justify-center">
          Board
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="flex flex-col">
        <OptionRow label="Grouping">
          <SmallSelect
            aria-label="Grouping"
            value={value.grouping}
            onValueChange={(grouping) => patch({ grouping })}
            options={GROUPING_OPTIONS}
          />
        </OptionRow>
        <OptionRow label="Sub-grouping">
          <SmallSelect
            aria-label="Sub-grouping"
            value={value.subGrouping}
            onValueChange={(subGrouping) => patch({ subGrouping })}
            options={SUB_GROUPING_OPTIONS}
          />
        </OptionRow>
        <OptionRow label="Ordering">
          <SmallSelect
            aria-label="Ordering"
            value={value.ordering}
            onValueChange={(ordering) => patch({ ordering })}
            options={ORDERING_OPTIONS}
          />
        </OptionRow>
        <OptionRow label="Show completed">
          <SmallSelect
            aria-label="Show completed"
            value={value.showCompleted}
            onValueChange={(showCompleted) => patch({ showCompleted })}
            options={SHOW_COMPLETED_OPTIONS}
          />
        </OptionRow>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {PROPERTY_TOGGLES.map((property) => {
          const pressed = value.properties.includes(property)
          return (
            <Toggle
              key={property}
              size="sm"
              variant="outline"
              pressed={pressed}
              onPressedChange={() =>
                patch({
                  properties: pressed
                    ? value.properties.filter((item) => item !== property)
                    : [...value.properties, property],
                })
              }
              className="w-full justify-center"
            >
              {property}
            </Toggle>
          )
        })}
      </div>

      {/* Negative margins: the ghost buttons keep their hit area while their
          labels sit on the row text line (spec §4b alignment rule 1). */}
      <div className="-mx-2 flex items-center justify-between">
        <Button
          variant="ghost"
          size="xs"
          onClick={() =>
            onReset
              ? onReset()
              : onValueChange?.({ ...displayOptionsDefaults })
          }
        >
          Reset
        </Button>
        <Button variant="ghost" size="xs">
          Set default for everyone
        </Button>
      </div>
    </PopoverContent>
  )
}
