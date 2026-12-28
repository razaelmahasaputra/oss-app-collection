import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  // Curiosity Design: square corners, inline chip, neutral border. Used for
  // labels and status only, never as a button background color.
  "inline-flex items-center rounded-none border px-2 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ease-out",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)]",
        accent:
          "border-[var(--accent-solid)] bg-[var(--accent-solid)]/10 text-[var(--accent)]",
        outline:
          "border-[var(--border)] bg-transparent text-[var(--text-secondary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends
    VariantProps<typeof badgeVariants>,
    React.HTMLAttributes<HTMLSpanElement> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
export type { BadgeProps };

