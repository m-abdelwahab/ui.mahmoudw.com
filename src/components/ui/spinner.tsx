import { cn } from "cn"
import { Loader2Icon } from "#/components/icons/icon"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="Loading" className={cn("size-4 animate-spin text-fg-3", className)} {...props} />
  )
}

export { Spinner }
