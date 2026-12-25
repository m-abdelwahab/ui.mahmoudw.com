import * as React from 'react'

import { Button } from '#/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import {
  FilterChip,
  FilterChipAdd,
  FilterChipRemove,
  FilterChipSegment,
  FilterChipValue,
} from '#/components/ui/filter-chip'

const attributes = ['Status', 'Priority', 'Owner', 'Company'] as const
type Attribute = (typeof attributes)[number]

const operators = ['is', 'is not', 'contains', 'is empty'] as const

const valuesByAttribute: Record<Attribute, string[]> = {
  Status: ['In progress', 'Todo', 'Backlog', 'Done'],
  Priority: ['Urgent', 'High', 'Medium', 'Low'],
  Owner: ['Ines Calloway', 'Tobias Renn', 'Petra Sandoval', 'Dario Venn'],
  Company: ['Northbeam Cloud', 'Querykit', 'Formwell', 'Typelane'],
}

interface Filter {
  id: number
  attribute: Attribute
  operator: string
  value: string
}

const initialFilters: Filter[] = [
  { id: 1, attribute: 'Status', operator: 'is not', value: 'Done' },
  { id: 2, attribute: 'Owner', operator: 'is', value: 'Ines Calloway' },
  { id: 3, attribute: 'Priority', operator: 'is', value: 'High' },
]

function FilterControl({
  filter,
  size,
  onChange,
  onRemove,
}: {
  filter: Filter
  size: 'default' | 'lg'
  onChange: (next: Partial<Filter>) => void
  onRemove: () => void
}) {
  const values = valuesByAttribute[filter.attribute]
  const name = `${filter.attribute} ${filter.operator} ${filter.value}`
  return (
    <FilterChip label={name} size={size}>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          render={
            <FilterChipSegment
              part="start"
              aria-label={`Filter attribute: ${filter.attribute}`}
            />
          }
        >
          {filter.attribute}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-44">
          {attributes.map((attribute) => (
            <DropdownMenuItem
              key={attribute}
              onClick={() =>
                onChange({
                  attribute,
                  value: valuesByAttribute[attribute][0],
                })
              }
            >
              {attribute}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          render={
            <FilterChipSegment
              part="middle"
              aria-label={`Filter operator: ${filter.operator}`}
            />
          }
        >
          {filter.operator}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-36">
          {operators.map((operator) => (
            <DropdownMenuItem
              key={operator}
              onClick={() => onChange({ operator })}
            >
              {operator}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          render={
            <FilterChipSegment
              part="middle"
              aria-label={`Filter value: ${filter.value}`}
            >
              <FilterChipValue>{filter.value}</FilterChipValue>
            </FilterChipSegment>
          }
        />
        <DropdownMenuContent align="start" className="min-w-48">
          <DropdownMenuRadioGroup
            value={filter.value}
            onValueChange={(value) => onChange({ value })}
          >
            {values.map((value) => (
              <DropdownMenuRadioItem key={value} value={value}>
                {value}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <FilterChipRemove label={`Remove filter ${name}`} onClick={onRemove} />
    </FilterChip>
  )
}

export default function FilterChipDemo() {
  const [filters, setFilters] = React.useState(initialFilters)
  const [size, setSize] = React.useState<'default' | 'lg'>('default')
  const nextId = React.useRef(4)

  const update = (id: number, next: Partial<Filter>) =>
    setFilters((current) =>
      current.map((filter) => (filter.id === id ? { ...filter, ...next } : filter)),
    )

  const add = () => {
    const id = nextId.current++
    setFilters((current) => [
      ...current,
      { id, attribute: 'Company', operator: 'is', value: 'Northbeam Cloud' },
    ])
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Saved view · Sponsors</h3>
        <div className="flex items-center gap-1">
          <Button
            size="xs"
            variant={size === 'default' ? 'secondary' : 'ghost'}
            aria-pressed={size === 'default'}
            onClick={() => setSize('default')}
          >
            28
          </Button>
          <Button
            size="xs"
            variant={size === 'lg' ? 'secondary' : 'ghost'}
            aria-pressed={size === 'lg'}
            onClick={() => setSize('lg')}
          >
            32
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {filters.map((filter) => (
          <FilterControl
            key={filter.id}
            filter={filter}
            size={size}
            onChange={(next) => update(filter.id, next)}
            onRemove={() =>
              setFilters((current) => current.filter((item) => item.id !== filter.id))
            }
          />
        ))}
        <FilterChipAdd onClick={add}>Filter</FilterChipAdd>
        <FilterChip
          label="Locked filter: Company is Typelane"
          size={size}
          className="opacity-60"
        >
          <FilterChipSegment part="start" disabled>
            Company
          </FilterChipSegment>
          <FilterChipSegment part="middle" disabled>
            is
          </FilterChipSegment>
          <FilterChipSegment part="middle" disabled>
            <FilterChipValue>Typelane</FilterChipValue>
          </FilterChipSegment>
          <FilterChipRemove
            disabled
            label="Remove locked filter"
          />
        </FilterChip>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-md border-[0.5px] border-line-chip bg-raised px-2.5 py-2">
        <span className="text-xs text-fg-3">
          {filters.length} filters · {Math.max(2, 24 - filters.length * 3)} issues
        </span>
        <Button
          size="xs"
          variant="ghost"
          disabled={filters.length === 0}
          onClick={() => setFilters([])}
        >
          Clear all
        </Button>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {filters.length
          ? `Editing “${filters[0].attribute} ${filters[0].operator} ${filters[0].value}” — every segment opens its own picker.`
          : 'No filters. Add one to narrow the view.'}
      </p>
    </div>
  )
}
