<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Overview

**OSS App Collection** — a curated list of favorite open-source apps. The site is public and read-only; contributions happen via PR by adding a Markdown file to `src/data/apps/[slug].md`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- Data is file-based in `src/data/apps/[slug].md` (no CMS)
- Deployed on Vercel
- Turbopack is unsupported on Android/Termux (android/arm64); production builds run on Vercel

## Design

Curiosity Design structure + dark theme tokens — single dark theme only,
always on, no light mode and no theme toggle.

- Tokens: canvas/background `#030409` (dark navy, Curiosity canvas hue
  darkened), text/foreground `#fcfcfe`, border `rgba(255, 255, 255, 0.078)`,
  primary `#7624f4` with white `#fcfcfe` primary-foreground, muted surface
  `#0a0a0f`, muted text `#9ca3af`, destructive `#ef4444`, accent = primary
  `#7624f4`, radius 0px (`rounded-none`), transitions
  `0.15s cubic-bezier(0.4, 0, 0.2, 1)`.
- Structure from Curiosity Design: square cards/buttons with a fox-facet
  clip-path cut on the top-right corner and a spring press (active: scale 0.97
  over 180ms).
- Font: Geist sans/mono, font-weight 500 medium.
- shadcn/ui components (button, card, badge, input, separator, skeleton)
  restyled to dark theme tokens, baseColor `neutral`, no custom registry.
  All colors reference CSS variables in `globals.css :root`; no hex/rgb
  literals in components. Skeleton uses a dark muted fill with a subtle
  light/purple shimmer.

## Routes

- `/` — listing with search + category/tag filter
- `/apps/[slug]` — detail page
- Deployed behind the razeal-fox proxy at `/t/oss-app-collection`

## Conventions

- Do not run a local site build, push changes, or deploy after finishing work unless the user explicitly asks for that action or has given a standing instruction to do it automatically
- You may commit locally when the user asks for a commit. Never push to GitHub unless the user explicitly says "push" or "commit dan push"; a request to commit alone does not authorize a push.
- Verify changes with `pnpm exec tsc --noEmit` and `pnpm lint` only; leave the build, push, and deploy undone when they were not requested, and say so in the final report
- Add a Markdown file to `src/data/apps/[slug].md` to add an app, then open a PR
- Supabase: bucket `gallery-app-collection` is public-read; uploads are restricted to authenticated users (PNG/GIF, max 15 MB). Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (optional `NEXT_PUBLIC_SUPABASE_BUCKET`). Never commit a secret key; it is server-only and must not use the `NEXT_PUBLIC_` prefix.
- App data (metadata/description) stays in the Markdown files; `src/data/index.ts` resolves `assets` to public Supabase Storage URLs.

## Related Repo

`razeal-fox` at `~/razael-fox` proxies `/t/oss-app-collection` → `https://oss-app-collection.vercel.app/t/oss-app-collection` via `vercel.json` rewrites.
