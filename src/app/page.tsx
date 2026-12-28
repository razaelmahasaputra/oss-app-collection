"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { apps, categories } from "@/data/apps";
import { AppCard } from "@/components/app-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">OSS App Collection</h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Card className="mb-6 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps..."
              className="pl-9"
            />
          </div>
          <Separator className="my-4" />
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setCategory("All")}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
            >
              All
            </Button>
            {categories.map((c) => (
              <Button
                key={c}
                onClick={() => setCategory(c)}
                variant={category === c ? "default" : "outline"}
                size="sm"
              >
                {c}
              </Button>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="flex flex-wrap gap-2">
            {allTags.map((t) => (
              <Badge
                key={t}
                onClick={() => setTag(t)}
                variant={tag === t ? "default" : "outline"}
                className="cursor-pointer"
              >
                {t}
              </Badge>
            ))}
          </div>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <AppCard key={a.slug} app={a} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/3 mx-auto" />
            <p className="text-center text-muted-foreground">No apps found.</p>
          </div>
        )}
      </main>
    </div>
  );
}