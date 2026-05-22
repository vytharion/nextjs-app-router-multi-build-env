# Next.js App Router — Multi-Build with `SEO_SITE`

One codebase. Multiple deployed sites. Switched at build time by a single
environment variable.

This repo accompanies the tutorial at
**https://typescript.nicedx.com/nextjs-app-router-multi-build-env/**.

## What you get

- A Next.js 15 App Router scaffold that reads `SEO_SITE` at build time.
- A typed site registry (`sites.ts`) that controls title, copy, navigation,
  and which pages exist per site.
- A `app/page.tsx` that conditionally renders content based on `SEO_SITE`.
- `next.config.mjs` set to `output: 'export'` for static deploy + per-site
  build scripts that emit `out-<site>/`.

## Quick start

```bash
bun install
SEO_SITE=alpha bun run build   # → ./out-alpha/
SEO_SITE=beta  bun run build   # → ./out-beta/
```

Walk the article lesson-by-lesson — each lesson has a commit hash you can
check out to follow along.
