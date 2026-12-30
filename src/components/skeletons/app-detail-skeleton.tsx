import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

/**
 * AppDetailSkeleton — mirrors /apps/[slug] page structure exactly:
 * sticky header (real "Back" link, static), hero (h-16 w-16 logo,
 * text-2xl title, short description), badge row (mt-6), separators
 * (my-8), action buttons (h-8), About card (foxFacet, p-5 / p-5 pt-0,
 * text-sm leading-7 lines), and screenshots grid (h-48 tiles).
 */
export function AppDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground" aria-busy="true">
      <header className="sticky top-0 z-[50] border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 py-3">
          <span className="text-muted">← Back</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl scroll-pb-12 px-4 py-8">
        <p className="sr-only" role="status">
          Loading…
        </p>

        <div className="flex flex-col items-start gap-6 lg:flex-row" aria-hidden="true">
          <Skeleton className="h-16 w-16 shrink-0" />
          <div className="flex flex-col gap-1">
            {/* h1: text-2xl leading-8 (32px line box) */}
            <div className="flex h-8 items-center">
              <Skeleton className="h-5 w-52 max-w-full" />
            </div>
            {/* shortDescription: text-base (~24px line box) */}
            <div className="flex h-6 items-center">
              <Skeleton className="h-3.5 w-96 max-w-full" />
            </div>
          </div>
        </div>

        {/* Badges: px-2.5 py-0.5 text-xs + border ≈ 22px, mt-6 gap-2 */}
        <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
          <Skeleton className="h-[22px] w-28" />
          <Skeleton className="h-[22px] w-16" />
          <Skeleton className="h-[22px] w-20" />
          <Skeleton className="h-[22px] w-16" />
          <Skeleton className="h-[22px] w-12" />
        </div>

        <Separator className="my-8" />

        {/* Action links: h-8 px-3 */}
        <div className="flex flex-wrap gap-3" aria-hidden="true">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="ml-2 h-8 w-36" />
        </div>

        <Separator className="my-8" />

        {/* About card: CardHeader p-5 (title text-lg leading-none = 18px),
            CardContent p-5 pt-0 with text-sm leading-7 (28px) lines */}
        <Card foxFacet aria-hidden="true">
          <CardHeader>
            <div className="flex h-[18px] items-center">
              <Skeleton className="h-3.5 w-16" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex h-7 items-center"><Skeleton className="h-3.5 w-full" /></div>
              <div className="flex h-7 items-center"><Skeleton className="h-3.5 w-11/12" /></div>
              <div className="flex h-7 items-center"><Skeleton className="h-3.5 w-2/3" /></div>
            </div>
            <div className="mt-7 space-y-2">
              <div className="flex h-7 items-center"><Skeleton className="h-3.5 w-full" /></div>
              <div className="flex h-7 items-center"><Skeleton className="h-3.5 w-5/6" /></div>
            </div>
          </CardContent>
        </Card>

        {/* Screenshots: h2 text-lg (~28px) mb-4, grid gap-3 sm:grid-cols-2,
            tiles are Cards wrapping h-48 images */}
        <div className="mt-8" aria-hidden="true">
          <div className="mb-4 flex h-7 items-center">
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <Card key={i} className="overflow-hidden rounded-none">
                <Skeleton className="block h-48 w-full" />
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
