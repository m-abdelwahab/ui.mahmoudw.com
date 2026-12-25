import { CalendarIcon, PlusIcon, TargetIcon, UserIcon } from "#/components/icons/icon"
import { cn } from "cn"

import {
  issuePriorityLabels,
  issueStatusLabels,
  type Issue,
} from "#/demo/issues"
import { formatDay } from "#/components/app/date"
import { IssueAvatar } from "#/components/app/issue-avatar"
import { LabelChip } from "#/components/app/label-chip"
import { PriorityIcon } from "#/components/app/priority-icon"
import { PropertyPill } from "#/components/app/property-pill"
import { StatusIcon } from "#/components/app/status-icon"

export type PickerKind =
  | "status"
  | "priority"
  | "assignee"
  | "dueDate"
  | "labels"
  | "project"
  | "milestone"

export interface PropertiesRailProps {
  issue: Issue
  /**
   * Which picker is currently open (highlights the matching pill). The
   * pickers themselves are rendered by the caller — this component only
   * reports intent through onOpenPicker.
   */
  openPicker?: PickerKind | null
  onOpenPicker?: (kind: PickerKind) => void
  className?: string
}

interface RailSection {
  kind: PickerKind | null
  title: string
  content: React.ReactNode
}

/**
 * Issue-detail properties rail: sections of 28px property pills,
 * heading 13/500 fg-3 (px-2, h-4), 9px to the first pill, pills on a 32px
 * pitch (gap 4), sections ≈34px apart.
 * Sections: Status · Priority · Assignee · Due date · Labels · Project
 * (+ "Set milestone" child with a tree connector).
 */
export function PropertiesRail({
  issue,
  openPicker,
  onOpenPicker,
  className,
}: PropertiesRailProps) {
  const sections: RailSection[] = [
    {
      kind: "status",
      title: "Status",
      content: (
        <PropertyPill
          open={openPicker === "status"}
          onClick={() => onOpenPicker?.("status")}
          icon={<StatusIcon status={issue.status} />}
        >
          {issueStatusLabels[issue.status]}
        </PropertyPill>
      ),
    },
    {
      kind: "priority",
      title: "Priority",
      content: (
        <PropertyPill
          open={openPicker === "priority"}
          onClick={() => onOpenPicker?.("priority")}
          icon={<PriorityIcon priority={issue.priority} />}
        >
          {issuePriorityLabels[issue.priority]}
        </PropertyPill>
      ),
    },
    {
      kind: "assignee",
      title: "Assignee",
      content: (
        <PropertyPill
          open={openPicker === "assignee"}
          onClick={() => onOpenPicker?.("assignee")}
          icon={
            issue.assignee ? (
              <IssueAvatar
                user={issue.assignee}
                className="size-4 text-[8px]"
              />
            ) : (
              <UserIcon className="text-fg-3" />
            )
          }
        >
          {issue.assignee?.name ?? "Unassigned"}
        </PropertyPill>
      ),
    },
    {
      kind: "dueDate",
      title: "Due date",
      content: (
        <PropertyPill
          open={openPicker === "dueDate"}
          onClick={() => onOpenPicker?.("dueDate")}
          icon={<CalendarIcon className="text-fg-3" />}
        >
          {issue.dueDate ? formatDay(issue.dueDate) : "Set date"}
        </PropertyPill>
      ),
    },
    {
      kind: "labels",
      title: "Labels",
      content: (
        <div className="flex flex-wrap items-center gap-1">
          {issue.labels.map((label) => (
            <LabelChip key={label.name} label={label} />
          ))}
          <button
            type="button"
            aria-label="Add label"
            onClick={() => onOpenPicker?.("labels")}
            className="grid size-6 place-items-center rounded-action-24 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
          >
            <PlusIcon className="size-3.5" />
          </button>
        </div>
      ),
    },
    {
      kind: "project",
      title: "Project",
      content: (
        <div className="flex flex-col gap-1">
          <PropertyPill
            open={openPicker === "project"}
            onClick={() => onOpenPicker?.("project")}
            icon={
              <span
                className="grid size-3.5 place-items-center text-[11px] leading-none"
                style={{ color: issue.project.color }}
                aria-hidden
              >
                {issue.project.icon}
              </span>
            }
          >
            {issue.project.name}
          </PropertyPill>
          {/* "Set milestone" child, indented 24 with a tree connector */}
          <div className="ml-1.5 flex items-center">
            <span
              aria-hidden
              className="-mt-3 h-6 w-5 rounded-bl-md border-b-[0.5px] border-l-[0.5px] border-line-chip"
            />
            <PropertyPill
              open={openPicker === "milestone"}
              onClick={() => onOpenPicker?.("milestone")}
              icon={<TargetIcon className="text-fg-3" />}
            >
              Set milestone
            </PropertyPill>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div
      data-slot="properties-rail"
      className={cn("flex flex-col gap-[34px]", className)}
    >
      {sections.map((section) => (
        <section key={section.title} className="flex flex-col">
          <h3 className="flex h-4 items-center px-2 text-sm font-medium text-fg-3">
            {section.title}
          </h3>
          <div className="mt-[9px] flex flex-col items-start gap-1">
            {section.content}
          </div>
        </section>
      ))}
    </div>
  )
}
