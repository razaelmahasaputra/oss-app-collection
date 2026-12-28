import * as React from "react";
import { cn } from "@/lib/utils";

interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <hr
      className={cn(
        "shrink-0 border-t border-[var(--border)] bg-transparent",
        orientation === "vertical" ? "h-full border-t-0 border-l" : "",
        className,
      )}
      aria-hidden={decorative}
      {...props}
    />
  );
}

export { Separator };
export type { SeparatorProps };

