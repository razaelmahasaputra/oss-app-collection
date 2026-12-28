# Contributing

Thanks for contributing to OSS App Collection!

## Add an app

1. Fork and clone the repo.
2. Edit `src/data/apps.ts` and append a new entry to the `apps` array.
3. Fill all required fields (see `src/lib/types.ts` `App` type).
4. Add logo/screenshots to `public/` and reference them (e.g. `/logos/myapp.png`).
5. Run `pnpm build --webpack` to verify.
6. Open a pull request.

## App entry template

```ts
{
  name: "My App",
  slug: "my-app",
  shortDescription: "One-line description.",
  longDescription: "Longer description (plain text / markdown).",
  repoUrl: "https://github.com/org/repo",
  homepageUrl: "https://example.com",
  category: "Developer Tools",
  tags: ["oss", "self-hosted"],
  logo: "/logos/myapp.png",
  screenshots: ["/screenshots/myapp-1.png"],
  license: "MIT",
  platform: "web",
  featured: false,
}
```

## Guidelines

- Only genuinely open-source apps (OSI-approved license).
- One app per PR keeps review easy.
- Keep descriptions concise and factual.
- Use existing categories when possible; new categories need discussion.
```

Now deploy to Vercel. Let me link and deploy. First commit changes? Vercel CLI can deploy from working dir. Let me check git remote.<|end|><|start|><|start|>assistant to=shell<|channel|>analysis <|constrain|>xml<|message|><rfl:parameter name="command">
cd /data/data/com.termux/files/home/oss-app-collection && git remote -v; echo "---"; git log --oneline -3