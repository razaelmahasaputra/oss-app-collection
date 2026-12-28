import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// OpenRouter light theme: primary #7624f4 buttons with white text,
// 6px radius (rounded-md), subtle borders, light backgrounds.
// Transitions: 0.15s cubic-bezier(0.4, 0, 0.2, 1) via transition-colors.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none cursor-pointer transition-colors press-spring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-110 clip-fox-facet press-spring focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-2",
        outline:
          "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--muted)] focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-2",
        ghost:
          "bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)] hover:text-[var(--primary)] focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-2",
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
