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
        // OpenRouter light theme: 6px radius (rounded-md), muted light fill
        // with a subtle purple pulse for pending states.
        "skeleton-bar rounded-md animate-pulse",
        className,
      )}
    />
  );
}

export { Skeleton };
export type { SkeletonProps };
