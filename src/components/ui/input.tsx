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
      type={as === "textarea" ? undefined : (props as { type?: string }).type}
      className={cn(
        // Design tokens: square corners (rounded-none), dark background,
        // subtle rgba(255,255,255,0.078) border, #7624f4 focus ring.
        "flex w-full rounded-none border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--foreground)] placeholder-[var(--text-muted)] transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)] disabled:bg-[var(--muted)]",
        as === "textarea" && "resize-none",
        className,
      )}
      {...(props as Record<string, unknown>)}
    />
  );
}

export { Input };
export type { InputProps, TextareaProps };
