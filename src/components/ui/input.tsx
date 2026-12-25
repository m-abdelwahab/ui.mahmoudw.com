import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-control w-full min-w-0 rounded-md border-[0.5px] border-line-block bg-transparent px-2.5 py-1 text-sm transition-colors outline-none file:inline-flex file:h-chip file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-fg-2 placeholder:text-fg-4 focus:border-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
