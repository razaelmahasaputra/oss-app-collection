import Link from "next/link";
import { App } from "@/lib/types";

// fallback badge using span
export function AppCard({ app }: { app: App }) {
  const initial = app.name.charAt(0).toUpperCase();
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-lg font-semibold">
          {app.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={app.logo} alt={app.name} className="size-8 object-contain" />
          ) : (
            initial
          )}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{app.name}</h3>
          <span className="text-xs text-muted-foreground">{app.category}</span>
        </div>
      </div>
      <p className="line-clamp-2 text-sm text-muted-foreground">{app.shortDescription}</p>
      <div className="flex flex-wrap gap-1">
        {app.tags.slice(0, 4).map((t) => (
          <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-xs">
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}