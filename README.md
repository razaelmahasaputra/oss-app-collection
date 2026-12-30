# OSS App Collection

A curated, public list of my favorite open-source applications. Built with Next.js 16, shadcn/ui, and Tailwind CSS v4.

## Features

- Search apps by name, description, or tag.
- Filter by category and tag.
- Detail page per app (description, screenshots, links, metadata).
- App metadata from Markdown files; logos/screenshots from Supabase Storage (public read).
- Fully static — fast and cheap to host.

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

### Supabase assets

App metadata stays in Markdown files. Logos/screenshots live in the Supabase bucket `gallery-app-collection`. To resolve relative asset filenames (`logo.png`, `screenshot-1.png`) to public URLs, copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_publishable_key
```

Full Supabase public URLs in frontmatter work without env vars.

## Build

```bash
pnpm build --webpack   # use --webpack on Android/Termux
pnpm start
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Add your favorite OSS app by adding a Markdown file to `src/data/apps/` (see the template in CONTRIBUTING.md).

## Deployment

Deployed on Vercel. Production URL is set via Vercel project settings.
