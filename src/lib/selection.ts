/**
 * Grouped selection for list rows and table rows.
 *
 * A selected row is a run `start` when the row before it (in the same visual
 * group) is not selected, and a run `end` when the row after it is not
 * selected. A lone selected row is therefore both `start` and `end`; a middle
 * row in a run is neither. Groups are separate arrays so a group header (or
 * any other visual break) always starts a new run.
 */
export interface SelectionEdges {
  start: boolean
  end: boolean
}

export function computeSelectionEdges(
  groups: readonly (readonly string[])[],
  selectedIds: readonly string[] | ReadonlySet<string>
): Map<string, SelectionEdges> {
  const selected =
    selectedIds instanceof Set ? selectedIds : new Set(selectedIds)
  const edges = new Map<string, SelectionEdges>()

  for (const group of groups) {
    for (let index = 0; index < group.length; index++) {
      const id = group[index]
      if (!selected.has(id)) continue
      const previous = index > 0 && selected.has(group[index - 1])
      const next = index < group.length - 1 && selected.has(group[index + 1])
      edges.set(id, { start: !previous, end: !next })
    }
  }

  return edges
}
