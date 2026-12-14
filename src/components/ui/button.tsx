import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "btn inline-flex shrink-0 items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none active:translate-y-px focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "btn-solid bg-primary text-primary-foreground [--btn-edge:var(--solid-edge)] [--btn-from:var(--solid-from)] [--btn-glow:var(--ring)] [--btn-to:var(--solid-to)]",
        destructive:
          "btn-solid bg-destructive text-white [--btn-edge:#5c0d18] [--btn-from:#cf2f3f] [--btn-glow:#dc3545] [--btn-to:#8f1724] focus-visible:ring-destructive/40",
        outline:
          "border border-primary/45 bg-card bg-linear-to-b from-card to-secondary text-secondary-foreground shadow-xs hover:border-primary hover:to-brand-soft hover:shadow-[0_6px_20px_-8px_var(--ring)]",
        secondary:
          "bg-secondary bg-linear-to-b from-secondary to-accent text-secondary-foreground hover:from-accent hover:to-brand-soft",
        /** White on a deep or coloured surface. */
        light:
          "btn-solid bg-white text-[#0d516e] [--btn-edge:#8fc4dc] [--btn-from:#ffffff] [--btn-glow:#0dcaf0] [--btn-to:#d3effa] hover:[--btn-to:#9be6fa]",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3.5 has-[>svg]:px-2.5",
        lg: "h-11 px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
