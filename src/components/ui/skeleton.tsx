import * as React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      {...props}
      className={cn(
        // Design tokens: square corners (rounded-none), muted dark fill
        // with a subtle light/purple pulse for pending states.
        "skeleton-bar rounded-none animate-pulse",
        className,
      )}
    />
  );
}

export { Skeleton };
export type { SkeletonProps };
