import { AppCardSkeleton } from "@/components/skeletons/app-card-skeleton";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * AppListingSkeleton — mirrors the AppCollection shell exactly:
 * sticky header (real brand block, static), search input
 * (px-3 py-1.5 text-sm ≈ 34px), category chips row (hidden md:block,
 * h-8 buttons) + tag toggle (hidden md:flex, h-6), Separator my-8,
 * app grid (gap-4 sm:2 lg:3 cols), and the mobile floating bar
 * (h-12 segments, same surface/border/safe-area margin).
 * The header brand is static content, so it renders for real to
 * guarantee zero layout shift.
 */
export function AppListingSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground" aria-busy="true">
      <header className="sticky top-0 z-[50] border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="rounded-none bg-[var(--primary)] px-2 py-0.5 text-[10px] font-bold tracking-tighter text-[var(--primary-foreground)] uppercase">
                OSS
              </div>
              <h1 className="text-sm font-semibold tracking-tight">App Collection</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl scroll-pb-12 px-4 pt-8 pb-28 md:pb-8">
        <p className="sr-only" role="status">
          Loading…
        </p>

        <div className="mb-6 flex flex-col gap-3" aria-hidden="true">
          {/* Search input: px-3 py-1.5 text-sm, border ≈ 34px tall */}
          <div className="relative scroll-mt-20">
            <Skeleton className="h-[34px] w-full" />
          </div>

          {/* Category chips: hidden on mobile (they live in the drawer),
              h-8 buttons, px-4 pb-1 row */}
          <div className="relative hidden md:block">
            <div className="flex items-center gap-1.5 overflow-x-auto px-4 pb-1 scrollbar-hide">
              <Skeleton className="h-8 w-12 shrink-0" />
              <Skeleton className="h-8 w-36 shrink-0" />
              <Skeleton className="h-8 w-28 shrink-0" />
              <Skeleton className="h-8 w-16 shrink-0" />
              <Skeleton className="h-8 w-32 shrink-0" />
              <Skeleton className="h-8 w-14 shrink-0" />
              <Skeleton className="h-8 w-24 shrink-0" />
              <Skeleton className="h-8 w-20 shrink-0" />
              <Skeleton className="h-8 w-24 shrink-0" />
              <Skeleton className="h-8 w-14 shrink-0" />
            </div>
          </div>

          {/* Tag toggle: hidden md:flex, h-6 px-2 */}
          <div className="hidden items-center gap-2 md:flex">
            <Skeleton className="h-6 w-14 shrink-0" />
          </div>
        </div>

        <Separator className="my-8" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <AppCardSkeleton key={i} />
          ))}
        </div>
      </main>

      {/* Mobile floating bottom bar: same shell, h-12 segments */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-center md:hidden" aria-hidden="true">
        <div
          className="flex w-fit max-w-full items-stretch gap-1 border border-[var(--border)] bg-[var(--surface)]/95 shadow-lg shadow-black/40 backdrop-blur-sm"
          style={{ marginBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <Skeleton className="h-12 w-28" />
          <Skeleton className="h-12 w-28" />
        </div>
      </div>
    </div>
  );
}
