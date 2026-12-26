import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';

import astrowind from './vendor/integration';

import gameSitemap from './src/integrations/game-sitemap';

// 2.0 第 8 批(审计 P1-2):薄分类 slug 集合——游戏数不足 5 款的分类(与
// src/data/games.ts 的 isThinCategory / THIN_CATEGORY_MIN_GAMES 同口径,
// 数据源同为 gamepix.json + 2026-10-21 增量批次,按 id 去重保留基础版本)。
// 供下方 sitemap filter 排除 noindex 的薄分类页(仅 /category/*,不扩大范围)。
import gamepixData from './src/data/gamepix.json';
import gamepixBatchData from './src/data/gamepix-batch-2026-10-21.json';
// 2026-12-17 分类法合并:被 301 的 hub 页源路径(语种无关),sitemap 排除用;
// 与 public/_redirects 共用同一映射表,避免两处漂移。
import taxonomyRedirects from './src/data/taxonomy-redirects.json';

const REDIRECTED_HUB_PATHS: ReadonlySet<string> = new Set(taxonomyRedirects.hubRedirects.map(([source]) => source));

const THIN_CATEGORY_MIN_GAMES = 5;
// 游戏分类 slug 全集(经分类法映射层改挂父分类后,与 src/data/games.ts 的
// getUniqueCategories 同口径),供 sitemap filter 识别游戏分类分页页。
// 博客分类 slug(bored-at-school 等)不在此集合内,其分页不受影响。
const THIN_CATEGORY_PARENTS: Record<string, string> = taxonomyRedirects.thinCategoryParents;
const { thinCategorySlugs: THIN_CATEGORY_SLUGS, gameCategorySlugs: GAME_CATEGORY_SLUGS } = (() => {
  const baseItems = (gamepixData as { items?: { id: string; category: string }[] }).items ?? [];
  const seenIds = new Set(baseItems.map((item) => item.id));
  const batchItems = ((gamepixBatchData as { items?: { id: string; category: string }[] }).items ?? []).filter(
    (item) => {
      if (seenIds.has(item.id)) return false;
      seenIds.add(item.id);
      return true;
    }
  );
  const counts = new Map<string, number>();
  const gameCategorySlugs = new Set<string>();
  for (const item of [...baseItems, ...batchItems]) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    const mappedCategory = THIN_CATEGORY_PARENTS[item.category] ?? item.category;
    gameCategorySlugs.add(mappedCategory.toLowerCase().replace(/\s+/g, '-'));
  }
  const thinCategorySlugs = new Set(
    [...counts.entries()]
      .filter(([, n]) => n < THIN_CATEGORY_MIN_GAMES)
      .map(([category]) => category.toLowerCase().replace(/\s+/g, '-'))
  );
  return { thinCategorySlugs, gameCategorySlugs };
})();

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin, lazyImagesRehypePlugin } from './src/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasExternalScripts = true;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  site: 'https://minigameshub.org',
  // Astro 5 removed `output: 'hybrid'` — `static` + an adapter supports
  // per-route opt-out via `export const prerender = false`. Since 2026-11-16
  // every route is pre-rendered and the deployment serves zero functions:
  // on-demand game pages burned the Hobby plan's 4 Fluid Active CPU-hours
  // and paused the whole site with 402 on 2026-11-16. Game pages use the
  // shell scheme (2026-11-16): only isGameIndexable games (500/locale) are
  // pre-rendered; the rest are served by the GameShell player shell via
  // vercel.json rewrites (see src/components/game/GameShell.astro).
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: false } }),
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
    '/games-to-play-when-bored': '/bored-games',
    '/bored-at-work': '/category/puzzle',
    '/bored-at-school': '/category/arcade',
    '/waiting-in-line': '/category/casual',
    '/es/bored-at-school': '/es/category/arcade',
    '/es/bored-at-work': '/es/category/puzzle',
    '/es/waiting-in-line': '/es/category/casual',
    // 2026-10-01: consolidate near-duplicate listicles (drafted) into canonical posts (301)
    // -> /25-best-unblocked-games-for-school-chromebook-2026
    '/25-best-games-to-play-when-bored-at-school-unblocked-for-chromebook-in-2026': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/25-best-unblocked-games-for-school-chromebook-2026-instant-play-no-download': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/25-best-unblocked-games-for-school-chromebook-2026-play-mini-games-instantly': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/25-best-unblocked-mini-games-for-school-chromebook-in-2026': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/30-best-unblocked-games-for-school-chromebook-2026-that-actually-work': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/best-unblocked-games-2026-play-free-mini-games-on-school-chromebook': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/best-unblocked-games-for-school-chromebook-2026-play-instantly': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/best-unblocked-games-for-school-chromebooks-2026-play-instantly': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/games-to-play-when-bored-at-school-2026-best-unblocked-browser-games-for-chromebook-no-download': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/top-trending-unblocked-games-2026-for-school-chromebooks-free-play': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/top-unblocked-games-2026-play-free-on-school-chromebooks': '/25-best-unblocked-games-for-school-chromebook-2026',
    '/top-10-unblocked-games-for-school': '/25-best-unblocked-games-for-school-chromebook-2026',
    // -> /30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed
    '/15-best-games-to-play-when-bored-at-school-in-2026-unblocked-and-free': '/30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed',
    '/20-best-games-to-play-when-bored-at-school-in-2026': '/30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed',
    '/25-best-games-to-play-when-bored-at-school-in-2026-free-no-download': '/30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed',
    '/top-15-games-to-play-when-bored-at-school-in-2026': '/30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed',
    // -> /best-browser-games-2026-play-instantly-when-bored
    '/25-best-free-browser-games-no-download-2026-play-instantly-when-bored': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-2026-top-mini-games-to-play-when-bored': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-to-play-when-bored-2026-no-download-instant-play': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-to-play-when-bored-in-2026-free-html5-mini-games': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-to-play-when-bored-in-2026-no-download-instant-fun': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-to-play-when-bored-in-2026-no-download-instant-play': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-browser-games-to-play-when-bored-in-2026-no-download-required': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-games-to-play-when-bored-no-download-browser-games-2026': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-games-to-play-when-bored-in-2026-top-html5-browser-games-for-school-and-work': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-html5-browser-games-to-play-when-bored-in-2026': '/best-browser-games-2026-play-instantly-when-bored',
    '/best-html5-games-to-play-instantly-without-download-in-2026': '/best-browser-games-2026-play-instantly-when-bored',
    // -> /top-25-trending-html5-mini-games-to-play-when-bored-in-2026
    '/top-trending-mini-games-2026-best-html5-browser-games-to-play-when-bored': '/top-25-trending-html5-mini-games-to-play-when-bored-in-2026',
    '/top-trending-mini-games-to-play-when-bored-in-2026-instant-browser-games': '/top-25-trending-html5-mini-games-to-play-when-bored-in-2026',
  },

  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      // 2026-12-08(2.0 第 5 批):@astrojs/sitemap 只有设置 lastmod 选项才输出
      // <lastmod>(未设置时整个 sitemap-0.xml 无 lastmod,见审计 P1-8)。
      // 动态路由无单文件可取 mtime,统一用构建时间(静态产物在构建时重新生成)。
      lastmod: new Date(),
      // 游戏页全部排除:可索引的 500 条英文游戏页只进 sitemap-games.xml
      // (game-sitemap integration 生成),不再与 sitemap-0.xml 重复;
      // noindex 游戏页同样排除(与 2026-11-16 之前的行为一致)。
      // 外壳页 /play(各语种)同样排除:noindex 的 rewrite 承接页,不应被收录。
      // Page format: /game/{id}-{slug} (slug = namespace || id), plus
      // /{es|zh|de|pt}/game/{id}-{slug} for localized game pages.
      filter: (page: string) => {
        const rawPathname = page.replace(/^https?:\/\/[^/]+/, '');
        // 2026-12-26 老板拍板收紧:本地化分类页全量 noindex(四语种分类页
        // robots 已改),sitemap-0 同步移除——按语种前缀判定,不依赖 slug
        // 清单,分类增减不漂移。英文分类页与本地化非分类页不受影响。
        if (/^\/(es|zh|de|pt)\/category\//.test(rawPathname)) {
          return false;
        }
        const pathname = rawPathname.replace(/^\/(es|zh|de|pt)(?=\/)/, '');
        if (pathname.startsWith('/game/')) {
          return false;
        }
        if (pathname === '/play') {
          return false;
        }
        // 2026-12-08(2.0 第 1 批):低价值工具页 noindex,移出 sitemap-0 —
        // /search 是客户端 JS 搜索页(爬虫视角近乎空页),/my-games 依赖
        // localStorage(爬虫视角为空),/surprise 是随机跳转工具页。
        // 语种前缀已在上方剥离,故一条规则覆盖全部 5 语种版本。
        if (pathname === '/search' || pathname === '/my-games' || pathname === '/surprise') {
          return false;
        }
        // 2026-12-17 分类法合并:hub 子页/切片页/no-download-games 已 301 到
        // /category/* 或保留着陆页(public/_redirects),被重定向的 URL 不进
        // sitemap。pathname 已剥语种前缀,尾斜杠归一后与映射表源路径比对。
        if (REDIRECTED_HUB_PATHS.has(pathname.replace(/\/$/, ''))) {
          return false;
        }
        // 2026-12-08(2.0 第 8 批):薄分类页 noindex,移出 sitemap-0 —
        // /category/<slug> 在五语种下共 36 个薄分类 × 5 = 180 页(游戏数 <5,
        // 与分类页 robots 共用同一数据源与阈值)。只排除薄分类页;≥5 款的
        // 分类页与 /tag/*、各 hub 页(/arcade-games、/mini-games/* 等)的
        // index 状态本批不动,故不在此过滤。
        if (pathname.startsWith('/category/')) {
          const slug = pathname.slice('/category/'.length).replace(/\/$/, '');
          // 2026-12-26 游戏分类分页:sitemap-0 只收第 1 页,分页页
          // /category/<游戏 slug>/<页码>(语种前缀已剥,五语种同规则)
          // 不进 sitemap,靠第 1 页的分页导航内链发现;canonical 自指不变。
          // 只排除游戏分类 slug 的数字后缀路径:博客分类分页
          // (如 /category/browser-games/2)现状就在 sitemap 内,保持原样。
          const [categorySlug, pageSegment] = slug.split('/');
          if (pageSegment !== undefined && /^\d+$/.test(pageSegment) && GAME_CATEGORY_SLUGS.has(categorySlug)) {
            return false;
          }
          if (THIN_CATEGORY_SLUGS.has(slug)) {
            return false;
          }
        }
        // 2026-11-25: cross-canonical (noindex) blog posts must not be
        // listed in sitemap-0.xml — a sitemap should only contain canonical
        // URLs (2026-10-11 quality audit: near-duplicate doorway listicles
        // consolidated to their canonical posts; the pages stay live for
        // readers, noindex + cross-canonical, but out of the sitemap).
        const NON_CANONICAL_POSTS = [
          '/25-best-unblocked-games-for-school-chromebook-2026',
          '/30-best-games-to-play-when-bored-at-school-unblocked-in-2026-no-download-needed',
          '/best-browser-games-2026-play-instantly-when-bored',
          '/block-blast-2026-trending-html5-games-to-play-when-bored',
          '/top-25-trending-html5-mini-games-to-play-when-bored-in-2026',
        ];
        if (NON_CANONICAL_POSTS.includes(pathname)) {
          return false;
        }
        return true;
      },
    }),
    // Must run as an integration: the Vercel adapter copies dist/client into
    // .vercel/output/static after all integration hooks, so a post-build script
    // would write too late and never reach the deployment.
    gameSitemap(),
    mdx(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      CSS: true,
      // HTML minification OFF (2026-11-16): html-minifier-terser runs
      // single-threaded and batches gigabytes in memory — with the earlier
      // full prerender (36,525 game pages, ~3.1 GB HTML) it took ~2h and
      // OOM-risked the build, far past Vercel's 45-minute build limit.
      // The shell scheme (2026-11-16) cut game pages to ~2,500, but the
      // minifier stays off: Vercel serves gzip/brotli anyway, so the
      // ~10-15% minification win is not worth the build time.
      // CSS/JS minification stays on (few files).
      HTML: false,
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'zh', 'de', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  image: {
    domains: ['cdn.pixabay.com', 'img.gamepix.com', 'images.unsplash.com', 'plus.unsplash.com'],
  },

  markdown: {
    remarkPlugins: [readingTimeRemarkPlugin],
    rehypePlugins: [responsiveTablesRehypePlugin, lazyImagesRehypePlugin],
  },

  vite: {
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});
