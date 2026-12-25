import * as React from 'react'
import type { MouseEvent } from 'react'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '#/components/ui/pagination'
import { Button } from '#/components/ui/button'

function windowFor(page: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, 'gap', total]
  if (page >= total - 3) return [1, 'gap', total - 4, total - 3, total - 2, total - 1, total]
  return [1, 'gap', page - 1, page, page + 1, 'gap', total]
}

const TOTAL = 12
const PER_PAGE = 20

export default function PaginationDemo() {
  const [page, setPage] = React.useState(3)

  function go(event: MouseEvent, next: number) {
    event.preventDefault()
    if (next >= 1 && next <= TOTAL) setPage(next)
  }

  const from = (page - 1) * PER_PAGE + 1
  const to = Math.min(page * PER_PAGE, 219)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 text-xs text-fg-3">
        <span className="tabular-nums">
          Showing {from}–{to} of 219 issues
        </span>
        <span className="tabular-nums">{PER_PAGE} per page</span>
      </div>

      <Pagination>
        <PaginationContent className="flex-wrap gap-1">
          <PaginationItem>
            <PaginationPrevious
              href="#pagination"
              aria-disabled={page === 1}
              onClick={(event) => go(event, page - 1)}
            />
          </PaginationItem>
          {windowFor(page, TOTAL).map((entry, index) =>
            entry === 'gap' ? (
              <PaginationItem key={`gap-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={entry}>
                <PaginationLink
                  href="#pagination"
                  isActive={entry === page}
                  onClick={(event) => go(event, entry)}
                >
                  {entry}
                </PaginationLink>
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext
              href="#pagination"
              aria-disabled={page === TOTAL}
              onClick={(event) => go(event, page + 1)}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <div className="flex items-center gap-1.5">
        <Button variant="outline" size="xs" disabled={page === 1} onClick={() => setPage(1)}>
          First
        </Button>
        <Button
          variant="outline"
          size="xs"
          disabled={page === 1}
          onClick={() => setPage((value) => Math.max(1, value - 1))}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="xs"
          disabled={page === TOTAL}
          onClick={() => setPage((value) => Math.min(TOTAL, value + 1))}
        >
          Next
        </Button>
        <Button variant="ghost" size="xs" disabled={page === TOTAL} onClick={() => setPage(TOTAL)}>
          Last
        </Button>
      </div>

      <p className="text-xs text-fg-3" role="status">
        Page {page} of {TOTAL} · the active link is aria-current and takes the
        control fill. Arrow keys move between links.
      </p>
    </div>
  )
}
