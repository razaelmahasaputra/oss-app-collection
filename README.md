# OSS App Collection

A curated, public list of my favorite open-source applications. Built with Next.js 16, shadcn/ui, and Tailwind CSS v4.

## Features

- Search apps by name, description, or tag.
- Filter by category and tag.
- Detail page per app (description, screenshots, links, metadata).
- Light/dark theme toggle.
- Fully static — fast and cheap to host.

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Build

```bash
pnpm build --webpack   # use --webpack on Android/Termux
pnpm start
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Add your favorite OSS app via a pull request editing `src/data/apps.ts`.

## Deployment

Deployed on Vercel. Production URL is set via Vercel project settings.
