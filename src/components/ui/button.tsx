import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center border border-transparent font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-[var(--focus)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--focus)_25%,transparent)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]",
        outline:
          "border-[var(--rule-soft)] bg-white text-[var(--ink-2)] hover:border-[var(--rule)] hover:bg-[var(--paper)]",
        ghost:
          "bg-transparent text-[var(--ink-2)] hover:bg-[var(--accent-faint)] hover:text-[var(--accent)]",
        destructive:
          "bg-[color-mix(in_srgb,var(--danger)_10%,white)] text-[var(--danger)] hover:bg-[color-mix(in_srgb,var(--danger)_18%,white)]",
      },
      size: {
        default: "h-9 gap-2 px-3 text-[13px]",
        sm: "h-8 gap-1.5 px-2.5 text-xs",
        icon: "size-9",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
