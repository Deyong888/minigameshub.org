# MiniGamesHub.org — Agent Guide

## Quick start

```bash
npm install
npm run fetch-games   # refresh GamePix data into src/data/gamepix.json (weekly GitHub Actions workflow; build uses the committed file, no need to run before build)
npm run dev           # astro dev on :4321
npm run build         # astro build only (no fetch-games, no pagefind)
npm run preview       # astro preview
```

## Code quality (no test framework)

```bash
npm run check         # astro check + eslint + prettier --check (in that order)
npm run fix           # eslint --fix + prettier -w
```

No test framework is configured. CI runs `build` and `check`; `npm test` is unused.

## Project architecture

- **Framework**: Astro 5 SSG (`output: 'static'`), Tailwind CSS 3.4, TypeScript 5.8
- **Package manager**: npm only (`.npmrc` has `shamefully-hoist=true` but pnpm is not used)
- **Path alias**: `~/*` → `src/*`
- **State**: `nanostores` + `@nanostores/persistent` → localStorage (`boredgames:state` key)
- **Config**: `src/config.yaml` drives site metadata, analytics, theme, i18n, blog settings
- **Search**: client-side search over the sharded `/game-index` (`src/pages/search.astro`); pagefind is installed but unused
- **PWA**: `public/sw.js` (v3: network-first navigation capped at 50 entries, SWR runtime cache capped at 200 entries + 30-day TTL)

## Game data

- `src/data/gamepix.json` committed (fetched from GamePix API, 170 requests via `scripts/fetch-games.js`)
- `src/data/games.ts` maps raw items to `Game` interface, slices into curated category arrays
- `Game` interface: `id, slug, title, description, thumbnail, url, category, tags, rating, plays`
- `npm run fetch-games` (or `node scripts/fetch-games.js`) is NOT needed before dev/build — build uses the committed `gamepix.json`; run it (or wait for the weekly workflow) only to refresh data

## i18n

- 5 locales: `en` (default, no prefix), `es`, `zh`, `de`, `pt`
- Translation map: `src/utils/i18n.ts` (UI strings keyed by `en/es/zh/de/pt`)
- Route pages under `src/pages/es/`, `src/pages/zh/`, `src/pages/de/`, `src/pages/pt/`

## Tooling

| Tool | Config | Notes |
|---|---|---|
| ESLint | `eslint.config.js` | Flat config (ESLint 9+). `.astro` files use `astro-eslint-parser`. Ignores `dist/`, `.astro/`, `types.generated.d.ts` |
| Prettier | `.prettierrc.cjs` | `printWidth: 120`, `singleQuote`, `trailingComma: 'es5'`, `semi: true`. Plugin: `prettier-plugin-astro` |
| TypeScript | `tsconfig.json` | Extends `astro/tsconfigs/base`, `strictNullChecks`, `allowJs` |
| Icons | `astro-icon` | Sets: `tabler` (all), `flat-color-icons` (specific subset in `astro.config.ts`) |

## Deploy

- **Vercel**: `vercel.json` — clean URLs, `/game/*` rewrites to the `/play` shell, cache headers + security headers (X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy; deliberately no CSP — the site runs `is:inline` scripts on every page plus GamePix/Monetag/AdSense/GA4/Plausible third parties, so an enforcing CSP would need per-build nonces and a reporting endpoint first)
- **Netlify**: `netlify.toml` remains in the repo but is not the deploy target (leftover)
- **Docker**: `Dockerfile` — multi-stage (node build → nginx:stable-alpine on :8080)

## Gotchas

- `astro-compress` HTML minification is OFF (`HTML: false`, 2026-11-16): html-minifier-terser runs single-threaded and batches gigabytes in memory — with the earlier full prerender (36,525 game pages, ~3.1 GB HTML) it took ~2h and OOM-risked the build, far past Vercel's 45-min limit. The shell scheme (2026-11-16) cut game pages to ~2,500 (only indexable games pre-rendered; the rest served by the GameShell player shell via vercel.json rewrites), but the minifier stays off: Vercel serves gzip/brotli anyway. CSS/JS minification stays on. (Previously: `removeAttributeQuotes: false` was needed because the minifier stripped attribute quotes.)
- `@astrojs/tailwind` has `applyBaseStyles: false` (base styles managed in `src/assets/styles/tailwind.css`)
- `@astrojs/partytown` is wired in `astro.config.ts` (`hasExternalScripts = true`, `forward: ['dataLayer.push']`); GA4 id `G-P13CNRCFEP` in `src/config.yaml` (`analytics.vendors.googleAnalytics.partytown: true`)
- No pre-commit hooks are configured
- ESLint uses `smart-tabs` for mixed tabs/spaces in `.astro` files
- `no-unused-vars` uses `@typescript-eslint` rule with `argsIgnorePattern: '^_'`
- Image domains allowed in astro config: `cdn.pixabay.com`, `img.gamepix.com`
