# nextjs-app-router-multi-build-env

Companion repository for the article at
https://typescript.nicedx.com/nextjs-app-router-multi-build-env/.

One Next.js 15 codebase. Three deployed sites. The pick is made at build
time by a single environment variable, `SEO_SITE`, that selects an entry
from a typed registry; pages call `notFound()` for routes that variant
does not enable; a small build runner emits one static export directory
per site, so each `out-*/` is independently deployable to any object host.

## What this project demonstrates

1. **Boot the App Router with an env-required scaffold** — fail the build
   at config load if `SEO_SITE` is missing, expose it through
   `next.config.mjs` so every layer reads the same value.
2. **Centralise per-site config in a typed registry** — `sites.ts` defines
   `SiteId` from a literal tuple and pins which pages each site enables,
   so adding a fourth site is two line edits with full type narrowing.
3. **Gate routes per-site with `notFound()`** — `app/about/page.tsx`,
   `app/pricing/page.tsx`, and `app/blog/page.tsx` short-circuit on
   `enabledPages.includes(...)`, so disabled routes never emit HTML in the
   static export.
4. **Emit one static directory per site** — `scripts/build-site.mjs` runs
   `next build` with `SEO_SITE` set, then renames the resulting `out/`
   into `out-alpha/`, `out-beta/`, `out-gamma/` so all three artifacts
   coexist for parallel deploys.

## Tech stack

- Next.js 15 (App Router, `output: "export"`)
- React 19
- TypeScript 5.6 (strict mode, `tsc --noEmit` for typecheck)
- Bun 1.2 (install + script runner)

## Prerequisites

- Bun 1.2 or newer ([install instructions](https://bun.sh/docs/installation))
- A Unix shell (macOS, Linux, or WSL)
- No Node service is required at runtime: every artifact is a static
  directory served by any object host or plain nginx

## Quick start

```bash
git clone https://github.com/vytharion/nextjs-app-router-multi-build-env
cd nextjs-app-router-multi-build-env
bun install
bun run typecheck            # expect: exit 0, no output
SEO_SITE=alpha bun run build # expect: "Exporting (3/3)" then out/ written
```

Then to emit one static directory per site:

```bash
bun run build:alpha          # → ./out-alpha/
bun run build:beta           # → ./out-beta/
bun run build:gamma          # → ./out-gamma/
bun run build:all            # → all three, sequentially
```

## Commit walkthrough

Step through the lessons chronologically. Each commit leaves the tree in
a runnable state.

| Step | Commit | Description |
|---|---|---|
| 0 | [`2a7ae35`](https://github.com/vytharion/nextjs-app-router-multi-build-env/commit/2a7ae35) | init: project scaffold |
| 1 | [`278ec69`](https://github.com/vytharion/nextjs-app-router-multi-build-env/commit/278ec69) | minimal App Router page reading `SEO_SITE` |
| 2 | [`f28f90a`](https://github.com/vytharion/nextjs-app-router-multi-build-env/commit/f28f90a) | typed site registry + `currentSite()` |
| 3 | [`9e1c733`](https://github.com/vytharion/nextjs-app-router-multi-build-env/commit/9e1c733) | per-page `notFound()` from registry |
| 4 | [`480a220`](https://github.com/vytharion/nextjs-app-router-multi-build-env/commit/480a220) | build runner renames `out/` to `out-<site>/` |

To replay a specific step:

```bash
git checkout 278ec69         # lesson 1
SEO_SITE=alpha bun run build
```

## Repo layout

```
app/
  layout.tsx          — reads currentSite() for <title> + <meta>
  page.tsx            — home, filters nav links from enabledPages
  about/page.tsx      — notFound() if "about" not enabled
  pricing/page.tsx    — notFound() if "pricing" not enabled
  blog/page.tsx       — notFound() if "blog" not enabled
sites.ts              — SITE_IDS, SiteConfig, currentSite()
next.config.mjs       — throws if SEO_SITE unset, output: "export"
scripts/build-site.mjs — runs next build, renames out/ → out-<site>/
package.json          — build:alpha / build:beta / build:gamma scripts
```

## License

MIT.
