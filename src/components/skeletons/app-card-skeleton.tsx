import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * AppCardSkeleton — mirrors AppCard exactly: same Card (foxFacet, flex col),
 * CardHeader (p-5 pb-3, logo h-10 w-10, title + category, platform badge),
 * and CardContent (p-5 pt-0, 2-line description at leading-6, tags pinned
 * bottom with mt-auto pt-4). Heights match the real line boxes so the
 * grid does not shift when the real cards replace the skeletons.
 */
export function AppCardSkeleton() {
  return (
    <Card
      foxFacet
      aria-hidden="true"
      className="group flex h-full flex-col border-[var(--border)]"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            {/* CardTitle: text-base leading-none (16px line box) */}
            <div className="flex h-4 items-center">
              <Skeleton className="h-3.5 w-28 max-w-full" />
            </div>
            {/* Category: text-[10px], ~15px line box */}
            <div className="mt-1 flex h-[15px] items-center">
              <Skeleton className="h-2.5 w-20 max-w-full" />
            </div>
          </div>
        </div>
        {/* Platform Badge: text-[10px] px-2 py-1 + border ≈ 25px */}
        <Skeleton className="h-[25px] w-16 shrink-0" />
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        {/* Short description: text-sm leading-6, line-clamp-2 (2 × 24px) */}
        <div aria-hidden="true">
          <div className="flex h-6 items-center">
            <Skeleton className="h-3.5 w-full" />
          </div>
          <div className="flex h-6 items-center">
            <Skeleton className="h-3.5 w-3/4" />
          </div>
        </div>
        {/* Tags: mt-auto pt-4, badges text-[10px] px-2 py-1 ≈ 25px */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-hidden="true">
          <Skeleton className="h-[25px] w-16" />
          <Skeleton className="h-[25px] w-12" />
          <Skeleton className="h-[25px] w-14" />
          <Skeleton className="h-[25px] w-10" />
        </div>
      </CardContent>
    </Card>
  );
}
