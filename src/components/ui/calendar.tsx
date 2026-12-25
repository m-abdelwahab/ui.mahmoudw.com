"use client"

import * as React from "react"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "#/components/ui/button.tsx"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "#/components/icons/icon"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  size = "default",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
  /** "lg" renders reminder-dialog month table (~246px wide). */
  size?: "default" | "lg"
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar bg-background p-2 [--cell-radius:var(--radius-action-28)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        size === "lg" && "[--cell-size:--spacing(8.75)]",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      labels={{
        // DayPicker's default ("PPPP") ordinals the day ("November 1st,
        // 2026"), which axe's label-content-name-mismatch flags because the
        // visible day number isn't a standalone word in the name. Use a
        // non-ordinal form so the visible "1" is part of the label.
        labelDayButton: (date, modifiers) => {
          let label = date.toLocaleDateString(locale?.code, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
          if (modifiers.today) label = `Today, ${label}`
          if (modifiers.selected) label = `${label}, selected`
          return label
        },
      }}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row md:gap-6",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 text-fg-3 select-none hover:text-fg-1 aria-disabled:opacity-60",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 text-fg-3 select-none hover:text-fg-1 aria-disabled:opacity-60",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-(--cell-radius)",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-floating opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-medium text-fg-1 select-none",
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-fg-3",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-xs text-xs font-[450] text-fg-3 select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-2 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-xs font-[450] text-fg-3 select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none",
          defaultClassNames.day
        ),
        // Range band: cells stay flush so the middle reads as one continuous
        // strip. The start/end rounding lives on the day button (data attrs).
        range_start: cn("relative", defaultClassNames.range_start),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("relative", defaultClassNames.range_end),
        // Today is drawn inset inside the cell (2px) by CalendarDayButton, so
        // its outline can never collide with a neighbouring selected fill.
        today: cn("relative font-medium", defaultClassNames.today),
        outside: cn(
          "text-fg-4 aria-selected:text-fg-4",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-fg-4 opacity-60",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon className={cn("size-4", className)} {...props} />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={day.date.toLocaleDateString(locale?.code)}
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-(--cell-radius) border-0 leading-none font-normal text-fg-2 outline-none group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:outline-solid group-data-[focused=true]/day:outline-1 group-data-[focused=true]/day:outline-ring group-data-[focused=true]/day:outline-offset-1 data-[range-end=true]:rounded-l-none data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-control data-[range-middle=true]:text-fg-1 data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:rounded-r-none data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground hover:text-fg-1 [&>span]:text-xs [&>span]:opacity-70",
        // Today's outline is inset 2px from the cell edge: it never touches a
        // neighbouring selected fill, and the ring reads as "today" while a
        // fill reads as "selected". Hidden once the day is selected.
        modifiers.today &&
          !modifiers.selected &&
          "after:pointer-events-none after:absolute after:inset-0.5 after:rounded-(--cell-radius) after:ring-1 after:ring-fg-3 after:ring-inset after:content-['']",
        // Weekend columns: subtle band shading with rounded row ends. Must
        // come AFTER the base string so tailwind-merge keeps the band's
        // radius over the base pill.
        modifiers.weekend &&
          !modifiers.selected &&
          (day.date.getDay() === 0
            ? "rounded-none rounded-l-(--cell-radius) bg-band"
            : day.date.getDay() === 6
              ? "rounded-none rounded-r-(--cell-radius) bg-band"
              : "rounded-none bg-band"),
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
