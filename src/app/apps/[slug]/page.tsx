import Link from "next/link";
import { notFound } from "next/navigation";
import { getApp, getPublishedSlugs } from "@/data/index";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function AppDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getApp(slug);
  if (!app) notFound();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background sticky top-0 z-[50]">
        <div className="mx-auto max-w-4xl px-4 py-3">
          <Link
            href="/"
            className="text-muted hover:text-foreground"
          >
            ← Back
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8 scroll-pb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {app.logo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={app.logo}
                alt={app.name}
                className="h-16 w-16 shrink-0 rounded-none border border-border bg-muted object-contain"
              />
            </>
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-none bg-muted text-3xl font-semibold border border-border shrink-0">
              {app.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">{app.name}</h1>
            <p className="text-[var(--text-secondary)]">{app.shortDescription}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Badge variant="outline">{app.category}</Badge>
          <Badge variant="outline">{app.license}</Badge>
          <Badge variant="outline">{app.platform}</Badge>
          {app.tags.map((t) => (
            <Badge key={t} variant="default">{t}</Badge>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-wrap gap-3">
          <a
            href={app.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-50 border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--muted)] h-8 px-3 gap-1"
          >
            Repository (opens in new tab)
          </a>
          {app.homepageUrl && (
            <a
              href={app.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-50 border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--muted)] h-8 px-3 gap-1 ml-2"
            >
              Homepage (opens in new tab)
            </a>
          )}
        </div>

        <Separator className="my-8" />

        <Card foxFacet>
          <CardHeader>
            <CardTitle className="text-lg">About</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="whitespace-pre-wrap leading-7">
              {app.longDescription}
            </CardDescription>
          </CardContent>
        </Card>

        {app.screenshots.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-4 text-lg font-semibold tracking-tight">Screenshots</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {app.screenshots.map((s) => (
                <Card key={s} className="rounded-none overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s}
                    alt={app.name}
                    className="block w-full h-48 object-cover"
                  />
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
