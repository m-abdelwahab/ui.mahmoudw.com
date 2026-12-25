import * as React from 'react'
import { ArrowUpRightIcon, StarIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Progress } from '#/components/ui/progress'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '#/components/ui/carousel'
import { mockIssues } from '#/demo/issues'

const SLIDES = [
  {
    id: 'atlas',
    title: 'Atlas Design System',
    summary: 'Tokens, primitives and the component gallery in one place.',
    progress: 72,
    issues: 18,
    owner: 'AP',
    tag: 'Cycle 24',
  },
  {
    id: 'ledger',
    title: 'Ledger Payments',
    summary: 'Partial refunds, retries and the merchant dashboard.',
    progress: 48,
    issues: 11,
    owner: 'SW',
    tag: 'Cycle 24',
  },
  {
    id: 'drift',
    title: 'Drift Mobile App',
    summary: 'Offline queue, tab bar targets and biometric unlock.',
    progress: 33,
    issues: 7,
    owner: 'MO',
    tag: 'Backlog',
  },
  {
    id: 'beacon',
    title: 'Beacon Marketing Site',
    summary: 'Hero rendering, alt text and the pricing table.',
    progress: 61,
    issues: 9,
    owner: 'LT',
    tag: 'Cycle 23',
  },
  {
    id: 'docs',
    title: 'Design-token Docs',
    summary: 'The audit, the role table and the migration notes.',
    progress: 90,
    issues: 4,
    owner: 'AP',
    tag: 'Review',
  },
  {
    id: 'ops',
    title: 'Workspace Ops',
    summary: 'Billing, seats and the invite flow.',
    progress: 25,
    issues: 6,
    owner: 'MW',
    tag: 'Planned',
  },
]

export default function CarouselDemo() {
  const [api, setApi] = React.useState<CarouselApi>(undefined)
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (!api) return
    const onSelect = () => setIndex(api.selectedScrollSnap())
    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)
    return () => {
      api.off('select', onSelect)
      api.off('reInit', onSelect)
    }
  }, [api])

  const slide = SLIDES[index] ?? SLIDES[0]

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">
          {index + 1} of {SLIDES.length} · {mockIssues.length} issues across projects
        </span>
        <span className="flex items-center gap-1 text-2xs text-fg-3">
          <StarIcon className="size-3" /> Pinned projects
        </span>
      </div>

      <Carousel setApi={setApi} opts={{ align: 'start', loop: true }} className="w-full">
        <CarouselContent>
          {SLIDES.map((item) => (
            <CarouselItem key={item.id} className="basis-full">
              <div className="flex h-[180px] flex-col justify-between rounded-lg border-[0.5px] border-line-chip bg-raised p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-fg-1">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-fg-3">
                      {item.summary}
                    </p>
                  </div>
                  <Badge variant="outline" size="sm">{item.tag}</Badge>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Progress value={item.progress} aria-label={`${item.title} progress`} />
                  <div className="flex items-center gap-2 text-2xs text-fg-3">
                    <Avatar className="size-4">
                      <AvatarFallback className="text-[7px]">{item.owner}</AvatarFallback>
                    </Avatar>
                    <span className="tabular-nums">{item.issues} open</span>
                    <span className="tabular-nums">{item.progress}% done</span>
                    <Button variant="ghost" size="xs" className="ml-auto">
                      Open <ArrowUpRightIcon />
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-3" />
        <CarouselNext className="-right-3" />
      </Carousel>

      <div className="flex items-center justify-center gap-1.5">
        {SLIDES.map((item, dotIndex) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to ${item.title}`}
            aria-current={dotIndex === index}
            onClick={() => api?.scrollTo(dotIndex)}
            className={`h-2 w-2 rounded-dot transition-colors duration-hover-out ${
              dotIndex === index ? 'bg-primary' : 'bg-control hover:bg-control-hover'
            }`}
          />
        ))}
      </div>

      <p className="text-xs text-fg-3" role="status">
        Showing {slide.title}. Drag, use the arrows, ArrowLeft/ArrowRight, or a
        square dot.
      </p>
    </div>
  )
}
