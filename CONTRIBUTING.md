# Contributing

Thanks for contributing to OSS App Collection!

## Add an app

1. Fork and clone the repo.
2. Copy `src/data/apps/template.md` to `src/data/apps/[slug].md` (use a URL-safe slug, e.g. `my-app`).
3. Fill in the frontmatter:
   - `status` — start with `draft`. Move it to `under-review` for review, then `published` after approval, or `archived` when retired.
   - `assets.logo` / `assets.screenshots` — public URLs from the Supabase bucket `gallery-app-collection` (public read; upload is restricted to authenticated users, `image/png` or `image/gif`, max 15 MB). Upload them yourself or ask a maintainer; assets are not committed to this repo.
   - `verification.virusTotal` — optional while drafting, expected before publishing.
4. Add the app description in the Markdown body (it becomes the long description on `/apps/[slug]`). Screenshots are hidden on the listing page and only shown on the detail page.
5. Validate your frontmatter against `src/data/schema.json` (if you have a JSON Schema validator available).
6. Run `pnpm build --webpack` on Android/Termux, or `pnpm build` on other platforms, to verify the site still builds.
7. Open a pull request with only your new app file (and the asset upload, if done in-repo — normally not).

## App file template

```markdown
---
slug: your-app-slug
status: draft
name: Your App Name
shortDescription: "One-sentence description of your app (max 150 characters)."
category: "Developer Tools"
tags: ["tag1", "tag2"]
platform: web
license: MIT
repoUrl: "https://github.com/your-org/your-app"
homepageUrl: "https://your-app.com"
featured: false
createdAt: "2026-12-29"
updatedAt: "2026-12-29"
assets:
  logo: ""
  screenshots: []
verification:
  virusTotal:
    scannedAt: "2026-12-29T00:00:00Z"
    status: clean
    scanId: ""
---

Write your app's long description here in Markdown.
```

## Checking a repo with VirusTotal

Before publishing, run:

```bash
export VT_API_KEY='your-api-key'
node scripts/virustotal-check.js "https://github.com/org/repo"
```

Paste the printed `verification.virusTotal` snippet into the app's frontmatter. Keep `VT_API_KEY` out of git — set it as an environment variable or CI secret only.

## Supabase keys

If you work on code that talks to Supabase:

- Publishable key (`sb_publishable_...`) — safe for client/browser code. In Next.js use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Secret key (`sb_secret_...`) — server-only. Use `SUPABASE_SECRET_KEY` in server-side code or Edge Functions. Never prefix it with `NEXT_PUBLIC_` and never commit it.

Legacy `anon`/`service_role` JWT keys still work for old projects, but new projects use publishable/secret keys.

## Guidelines

- Only genuinely open-source apps (OSI-approved license).
- One app per PR keeps review easy.
- Keep descriptions concise and factual.
- Use existing categories when possible; new categories need discussion.