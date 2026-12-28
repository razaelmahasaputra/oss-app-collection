import Link from "next/link";
import { notFound } from "next/navigation";
import { apps } from "@/data/apps";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export default async function AppDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  if (!app) notFound();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center bg-muted text-2xl font-semibold rounded-none">
              {app.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{app.name}</h1>
              <p className="text-muted-foreground">{app.shortDescription}</p>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{app.category}</Badge>
            <Badge variant="outline">{app.license}</Badge>
            <Badge variant="outline">{app.platform}</Badge>
            {app.tags.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={app.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-primary px-4 py-2 text-sm text-primary-foreground"
            >
              Repository
            </a>
            {app.homepageUrl && (
              <a
                href={app.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-border px-4 py-2 text-sm"
              >
                Homepage
              </a>
            )}
          </div>
        </Card>

        <section className="mt-8">
          <h2 className="mb-2 text-lg font-semibold">About</h2>
          <Separator className="mb-4" />
          <p className="whitespace-pre-wrap text-sm leading-7 text-foreground/90">
            {app.longDescription}
          </p>
        </section>

        {app.screenshots.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-2 text-lg font-semibold">Screenshots</h2>
            <Separator className="mb-4" />
            <div className="grid gap-3 sm:grid-cols-2">
              {app.screenshots.map((s) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={s} src={s} alt={app.name} className="border border-border" />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}