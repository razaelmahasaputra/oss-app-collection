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
        // Curiosity Design: square corners (no radius), surface-muted fill,
        // opacity pulse signals pending state. Geometry comes from h/w classes.
        "skeleton-bar rounded-none",
        className,
      )}
    />
  );
}

export { Skeleton };
export type { SkeletonProps };

