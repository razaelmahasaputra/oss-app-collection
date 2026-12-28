"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { apps, categories } from "@/data/apps";
import { AppCard } from "@/components/app-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [tag, setTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    apps.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    return apps.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (tag !== "All" && !a.tags.includes(tag)) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !a.name.toLowerCase().includes(q) &&
          !a.shortDescription.toLowerCase().includes(q) &&
          !a.tags.some((t) => t.toLowerCase().includes(q))
        )
          return false;
      }
      return true;
    });
  }, [query, category, tag]);

  const chip = (
    label: string,
    selected: boolean,
    onSelect: () => void,
  ) => (
    <Button
      variant={selected ? "default" : "outline"}
      size="sm"
      onClick={onSelect}
      className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] whitespace-nowrap"
      aria-pressed={selected}
    >
      {label}
    </Button>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background sticky top-0 z-[50]">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="rounded-md bg-[var(--primary)] px-2 py-0.5 text-[var(--primary-foreground)] text-[10px] font-bold tracking-tighter uppercase">
                OSS
              </div>
              <h1 className="text-sm font-semibold tracking-tight">App Collection</h1>
            </div>
            <Badge variant="outline" className="text-[10px]">
              OpenRouter
            </Badge>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-col gap-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps..."
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {chip("All", category === "All", () => setCategory("All"))}
            {categories.map((c) => (
              chip(c, category === c, () => setCategory(c))
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((t) => chip(t, tag === t, () => setTag(t)))}
          </div>
        </div>
        <Separator className="my-8" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <AppCard key={a.slug} app={a} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
            <Skeleton className="w-20 h-20 rounded-md bg-muted" />
            <p className="text-[var(--muted-foreground)]">No apps found.</p>
          </div>
        )}
      </main>
    </div>
  );
}
