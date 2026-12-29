"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { App } from "@/data/index";
import { AppCard } from "@/components/app-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export function AppCollection({
  initialApps,
  categories,
}: {
  initialApps: App[];
  categories: readonly string[];
}) {
  const allApps = initialApps;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [tag, setTag] = useState<string>("All");
  const [showTags, setShowTags] = useState(false);
  const tagButtonRef = useRef<HTMLButtonElement>(null);
  const mobileFilterButtonRef = useRef<HTMLButtonElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [kbOffset, setKbOffset] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  // Floating bar visibility: hidden scrolling down, back on a slight scroll up.
  const [scrollBarVisible, setScrollBarVisible] = useState(true);
  // Only *keyboard* focus inside the bar pins it open. Pointer focus (tap on
  // Search/Filter keeps the button focused on touch) must not: it would
  // stick forever and the bar could never hide on scroll.
  const [navKeyboardFocus, setNavKeyboardFocus] = useState(false);
  const lastScrollYRef = useRef(0);
  const scrollAccumRef = useRef(0);
  const barForceVisible = showTags || kbOffset > 0 || isSearchFocused || navKeyboardFocus;

  // Keep the floating bar above the soft keyboard (visualViewport shrinks when it opens).
  // Only listen to `resize` (keyboard open/close), NOT `scroll`: mobile browser
  // chrome (address bar showing/hiding) changes visualViewport during normal page
  // scroll and would falsely push the bar up from the bottom.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => {
      const offset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      // Ignore small browser-chrome jitter; only treat real keyboard-sized offsets.
      setKbOffset(offset > 100 ? offset : 0);
    };
    update();
    vv.addEventListener("resize", update);
    return () => {
      vv.removeEventListener("resize", update);
    };
  }, []);

  // Smart hide/show: accumulate same-direction delta (hysteresis) so tiny
  // jitter/bounce never flickers the bar; near the top it is always visible.
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    scrollAccumRef.current = 0;
    if (barForceVisible) {
      // Intentional reset when a forced-visible state (search focus/filter
      // drawer) becomes active; the bar must stay visible until scroll resumes.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScrollBarVisible(true);
      return;
    }
    let raf = 0;
    // Guard flag, not cancel-and-reschedule: cancelling on every scroll
    // event can starve the callback entirely during a continuous touch
    // scroll (events arrive faster than frames), so the bar never hides.
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastScrollYRef.current;
        lastScrollYRef.current = y;
        if (y < 120) {
          scrollAccumRef.current = 0;
          setScrollBarVisible(true);
          return;
        }
        if (Math.abs(delta) < 2) return;
        // Direction change resets accumulation, so a slight reverse scroll
        // must be intentional before toggling.
        if (Math.sign(delta) !== Math.sign(scrollAccumRef.current)) scrollAccumRef.current = 0;
        scrollAccumRef.current += delta;
        if (scrollAccumRef.current > 24) setScrollBarVisible(false);
        else if (scrollAccumRef.current < -8) setScrollBarVisible(true);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [barForceVisible]);

  const barVisible = barForceVisible || scrollBarVisible;

  const focusSearch = () => {
    const input = document.getElementById("app-search") as HTMLInputElement | null;
    if (!input) return;
    // Focus synchronously (within the click handler's user activation) and
    // WITHOUT preventScroll, so the browser itself scrolls the input into
    // the visual viewport. The previous pattern — smooth scrollIntoView with
    // block:"start" followed by focus({ preventScroll: true }) — aligned the
    // input's top edge under the sticky header and then forbade the browser
    // from correcting it once the soft keyboard / URL bar resized the
    // visual viewport, leaving the input hidden behind browser chrome.
    input.focus();
    // Center-alignment keeps the input clear of the sticky header regardless
    // of scroll margins. Repeat once after the keyboard/URL bar settles
    // (~350ms) so the input is still visible in the shrunken visual viewport.
    const ensureVisible = () => {
      if (document.activeElement === input) {
        searchWrapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    ensureVisible();
    window.setTimeout(ensureVisible, 350);
  };

  useEffect(() => {
    const el = categoryRef.current;
    if (!el) return;
    const check = () => setCanScroll(el.scrollWidth > el.clientWidth);
    check();
    el.addEventListener("scroll", check);
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  // Focus management for tag drawer (accessibility) — restore to whichever tag button is visible.
  // Guarded by prevShowTags: without it this runs on first mount too, which
  // programmatically focused the opener button on page load (stray thick
  // outline + focus pinned inside the floating bar).
  const prevShowTagsRef = useRef(false);
  useEffect(() => {
    const wasOpen = prevShowTagsRef.current;
    prevShowTagsRef.current = showTags;
    if (showTags) {
      const drawer = document.getElementById("tag-drawer");
      drawer?.focus({ preventScroll: true });
    } else if (wasOpen) {
      const btn = mobileFilterButtonRef.current?.offsetParent !== null && mobileFilterButtonRef.current?.offsetParent !== undefined
        ? mobileFilterButtonRef.current
        : tagButtonRef.current;
      btn?.focus({ preventScroll: true });
    }
  }, [showTags]);

  // Scroll-lock the page behind the drawer while it's open (drawer has its own scroll region)
  useEffect(() => {
    if (!showTags) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showTags]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    allApps.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [allApps]);

  const filtered = useMemo(() => {
    return allApps.filter((a) => {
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
  }, [query, category, tag, allApps]);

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

  const searchExpanded = isSearchFocused || query !== "";
  const filterActive = tag !== "All" || category !== "All";
  const filterExpanded = showTags || filterActive;
  const filterLabel =
    tag !== "All" && category !== "All"
      ? `${category} · ${tag}`
      : category !== "All"
        ? category
        : tag !== "All"
          ? tag
          : "Filter";
  const filterAriaLabel = filterActive
    ? `Filter aktif: ${category !== "All" ? `kategori ${category}` : ""}${category !== "All" && tag !== "All" ? ", " : ""}${tag !== "All" ? `tag ${tag}` : ""}. Buka filter`
    : "Buka filter";

  const renderBarLabel = (expanded: boolean, text: string) => (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={expanded ? { width: "auto", opacity: 1, x: 0 } : { width: 0, opacity: 0, x: -4 }}
      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
      className="min-w-0 max-w-[6.5rem] overflow-hidden whitespace-nowrap"
    >
      <span className="block truncate pl-1.5">{text}</span>
    </motion.span>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background sticky top-0 z-[50]">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="rounded-none bg-[var(--primary)] px-2 py-0.5 text-[var(--primary-foreground)] text-[10px] font-bold tracking-tighter uppercase">
                OSS
              </div>
              <h1 className="text-sm font-semibold tracking-tight">App Collection</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-28 md:pb-8 scroll-pb-12">
        <div className="mb-6 flex flex-col gap-3">
          <div className="relative scroll-mt-20" ref={searchWrapRef}>
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              id="app-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Search apps..."
              className="pl-9"
              aria-label="Search apps by name, description, or tag"
            />
          </div>
          {/* Category chips: desktop/tablet only — on mobile they live in the filter drawer */}
          <div className="relative hidden md:block" ref={categoryRef}>
            <div className="flex overflow-x-auto gap-1.5 items-center pb-1 px-4 scrollbar-hide">
              {chip("All", category === "All", () => setCategory("All"))}
              {categories.map((c) => (
                chip(c, category === c, () => setCategory(c))
              ))}
            </div>
            {canScroll && (
              <div className="absolute inset-y-0 right-0 w-16 pointer-events-none bg-gradient-to-r from-[var(--background)] via-[var(--background)]/40 to-transparent" />
            )}
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              ref={tagButtonRef}
              onClick={() => setShowTags((prev) => !prev)}
              className="inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-xs font-medium whitespace-nowrap outline-none select-none cursor-pointer transition-colors border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--muted)] h-6 px-2 py-0.5 focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-2"
              aria-expanded={showTags}
              aria-controls="tag-drawer"
            >
              Tag {showTags ? "▲" : "▼"}
            </button>
          </div>

          {/* Tag drawer sidebar — slides in from the right (Motion) */}
          <MotionConfig reducedMotion="user">
            <AnimatePresence>
              {showTags && (
                <>
                  <motion.div
                    key="tag-backdrop"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      open: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" } },
                      closed: { opacity: 0, transition: { duration: 0.15, ease: "easeOut" } },
                    }}
                    className="fixed inset-0 z-[59] bg-black/40 backdrop-blur-sm"
                    onClick={() => setShowTags(false)}
                    aria-hidden="true"
                  />
                  <motion.aside
                    key="tag-drawer"
                    id="tag-drawer"
                    tabIndex={-1}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pilih filter kategori dan tag"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      open: { x: 0, opacity: 1, transition: { type: "spring", duration: 0.4, bounce: 0 } },
                      closed: { x: "100%", opacity: 0, transition: { duration: 0.25, ease: "easeOut" } },
                    }}
                    className="fixed inset-y-0 right-0 z-[60] flex w-80 max-w-[85vw] flex-col overscroll-contain bg-[var(--surface)] border-l border-[var(--border)] outline-none"
                  >
                    <div className="flex shrink-0 items-center justify-between px-4 py-3 border-b border-[var(--border)]">
                      <h2 className="text-sm font-semibold text-[var(--foreground)]">Filter</h2>
                      <button
                        onClick={() => setShowTags(false)}
                        className="shrink-0 p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors outline-none focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-2"
                        aria-label="Tutup filter tag"
                      >
                        <X size="16" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="min-h-0 flex-1 p-4 space-y-5 overflow-y-auto overscroll-contain">
                      <div>
                        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Kategori</h3>
                        <div className="space-y-1.5">
                          {["All", ...categories].map((c) => (
                            <Button
                              key={c}
                              variant={category === c ? "default" : "outline"}
                              size="sm"
                              onClick={() => {
                                setCategory(c);
                                setShowTags(false);
                              }}
                              className={cn(
                                "w-full justify-start text-sm",
                                category === c
                                  ? "text-[var(--primary-foreground)] bg-[var(--primary)] border-transparent"
                                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]",
                              )}
                              aria-pressed={category === c}
                            >
                              {c}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Tag</h3>
                        <div className="space-y-1.5">
                      {allTags.map((t) => (
                        <Button
                          key={t}
                          variant={tag === t ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            setTag(t);
                            setShowTags(false);
                          }}
                          className={cn(
                            "w-full justify-start text-sm",
                            tag === t
                              ? "text-[var(--primary-foreground)] bg-[var(--primary)] border-transparent"
                              : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]",
                          )}
                          aria-pressed={tag === t}
                        >
                          {t}
                        </Button>
                      ))}
                        </div>
                      </div>
                    </div>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>
          </MotionConfig>
        </div>
        <Separator className="my-8" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <AppCard key={a.slug} app={a} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
            <div className="w-20 h-20 rounded-none bg-muted" />
            <p className="font-medium text-[var(--foreground)]">No apps found</p>
            <p className="text-sm text-[var(--muted-foreground)]">Try clearing your filters or browse all apps.</p>
            <Button variant="outline" size="sm" onClick={() => { setCategory("All"); setTag("All"); setQuery(""); }}>Clear filters</Button>
          </div>
        )}
      </main>

      {/* Floating bottom action bar — mobile only.
          Search (far left) focuses the search input above and brings up the keyboard;
          Filter opens the filter drawer. Rides above the soft keyboard via visualViewport.
          Slides away scrolling down, returns on a slight scroll up (see scroll effect). */}
      <MotionConfig reducedMotion="user">
       <div
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-center md:hidden"
          style={{ transform: kbOffset ? `translateY(-${kbOffset}px)` : undefined }}
        >
        <motion.nav
          className={cn("pointer-events-auto", !barVisible && "pointer-events-none")}
          aria-label="Pencarian dan filter"
          inert={!barVisible}
          onFocus={(e) => {
            setScrollBarVisible(true);
            // Pin open only for keyboard focus; tap/click focus must release
            // so the bar can hide again when the user scrolls away.
            if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
              setNavKeyboardFocus(true);
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setNavKeyboardFocus(false);
          }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: barVisible ? 0 : 96, opacity: barVisible ? 1 : 0 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0 }}
        >
          <motion.div
            layout
            className="flex w-fit max-w-full items-stretch gap-1 border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm shadow-lg shadow-black/40"
            style={{ marginBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          >
            <motion.button
              layout
              type="button"
              onClick={focusSearch}
              className="flex h-12 min-w-12 items-center overflow-hidden px-3 text-xs font-medium text-[var(--foreground)] active:bg-[var(--primary)]/20 transition-colors outline-none focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-[-2px]"
              aria-label="Fokus ke pencarian"
            >
              <span className="flex w-5 shrink-0 items-center justify-center">
                <Search size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              {renderBarLabel(searchExpanded, "Search")}
            </motion.button>
            <motion.button
              layout
              ref={mobileFilterButtonRef}
              type="button"
              onClick={() => setShowTags(true)}
              className={cn(
                "flex h-12 min-w-12 items-center overflow-hidden px-3 text-xs font-medium transition-colors outline-none focus-visible:[outline:2px_solid_var(--ring)] focus-visible:outline-offset-[-2px]",
                filterActive
                  ? "text-[var(--primary)]"
                  : "text-[var(--muted-foreground)] active:text-[var(--foreground)]",
              )}
              aria-expanded={showTags}
              aria-controls="tag-drawer"
              aria-label={filterAriaLabel}
            >
              <span className="flex w-5 shrink-0 items-center justify-center">
                <SlidersHorizontal size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              {renderBarLabel(filterExpanded, filterLabel)}
            </motion.button>
          </motion.div>
        </motion.nav>
       </div>
      </MotionConfig>
    </div>
  );
}
