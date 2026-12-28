import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Curiosity Design: square corners, fox-facet cut on top-right, navy canvas,
  // favicon-blue accent, measured springy press. No rounded UI anywhere.
  "inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none cursor-pointer transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-fg)] hover:brightness-110 focus-visible:[outline:2px_solid_var(--focus)] focus-visible:outline-offset-2",
        outline:
          "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)] focus-visible:[outline:2px_solid_var(--focus)] focus-visible:outline-offset-2",
        ghost:
          "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] focus-visible:[outline:2px_solid_var(--focus)] focus-visible:outline-offset-2",
      },
      size: {
        default: "h-10 px-4 py-2 gap-1.5",
        sm: "h-8 px-3 text-sm gap-1",
        lg: "h-12 px-6 text-base gap-2",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

