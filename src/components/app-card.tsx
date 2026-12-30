import Link from "next/link";
import type { App } from "@/data/index";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Design tokens: square corners (rounded-none), dark card surface,
// subtle border with primary hover accent, chip-style metadata.
export function AppCard({ app }: { app: App }) {
  const initial = app.name.charAt(0).toUpperCase();
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="block h-full focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2"
    >
      <Card
        foxFacet
        className="group flex h-full flex-col border-[var(--border)] transition-colors hover:border-[var(--primary)]"
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-none bg-muted text-base font-semibold border border-border">
              {app.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={app.logo} alt="" className="h-full w-full object-cover" />
              ) : (
                initial
              )}
            </div>
            <div className="min-w-0">
              <CardTitle className="text-base font-semibold leading-none truncate">
                {app.name}
              </CardTitle>
              <CardDescription className="text-[10px] font-semibold text-[var(--foreground)] tracking-tight uppercase">
                {app.category}
              </CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="shrink-0 border-[var(--primary)] text-[var(--primary-foreground)] text-[10px] px-2 py-1">
            {app.platform}
          </Badge>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          <CardDescription className="line-clamp-2 text-sm leading-6">
            {app.shortDescription}
          </CardDescription>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {app.tags.slice(0, 4).map((t) => (
              <Badge key={t} variant="default" className="text-[10px] px-2 py-1">
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
