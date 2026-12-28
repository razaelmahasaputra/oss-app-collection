import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends Omit<
  React.ComponentPropsWithoutRef<"input">,
  "size"
> {
  as?: "input";
  size?: "sm" | "md" | "lg";
}

interface TextareaProps extends Omit<
  React.ComponentPropsWithoutRef<"textarea">,
  "size"
> {
  as: "textarea";
  size?: "sm" | "md" | "lg";
}

type InputComponentProps = InputProps | TextareaProps;

function Input({ className, as = "input", ...props }: InputComponentProps) {
  const Component = as === "textarea" ? "textarea" : "input";
  return (
    <Component
      type={as === "textarea" ? undefined : (props as any).type}
      className={cn(
        // Curiosity Design: square corners, navy canvas surface, neutral border,
        // favicon-blue focus ring. No rounded UI anywhere.
        "flex w-full rounded-none border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--focus)] disabled:bg-[var(--surface-muted)]",
        as === "textarea" && "resize-none",
        className,
      )}
      {...(props as Record<string, unknown>)}
    />
  );
}

export { Input };
export type { InputProps, TextareaProps };

