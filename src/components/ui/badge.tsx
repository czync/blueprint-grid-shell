import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex h-6 w-fit shrink-0 items-center gap-1.5 border px-2 font-mono text-[11px] leading-none font-medium tabular-nums",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[var(--accent)] text-white",
        stable: "border-[color-mix(in_srgb,var(--success)_22%,transparent)] bg-[var(--success-wash)] text-[var(--success)]",
        warning: "border-[color-mix(in_srgb,var(--warning)_22%,transparent)] bg-[var(--warning-wash)] text-[var(--warning)]",
        danger: "border-[color-mix(in_srgb,var(--danger)_22%,transparent)] bg-[var(--danger-wash)] text-[var(--danger)]",
        outline: "border-[var(--rule-soft)] bg-white text-[var(--ink-2)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
