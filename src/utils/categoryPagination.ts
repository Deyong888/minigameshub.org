import type { Page, PaginateFunction } from 'astro';
import { getGamesByCategory, getUniqueCategories } from '~/data/games';
import type { Game } from '~/types/game';

// 游戏分类静态分页(2026-12-26):第 1 页 URL 不变 /category/<slug>,
// 后续 /category/<slug>/2、/3…(站点 trailingSlash: false,与既有
// canonical/内链口径一致,不带尾斜杠)。五语种分类路由共用本 helper,
// 保证各语种分页集合一致(hreflang alternates 按 pathname 生成,
// 分页页的各语种对应页必须真实存在)。
//
// 每页 72 款:GameGrid 网格 lg 6 列 × 12 行、md 3 列 × 24 行,整行收尾;
// 此前英文页首屏 48 + Load more 客户端追加(深页游戏无可爬取 URL),
// 本地化页整表直出(大分类单页 400+ 卡)。72 在 60–100 区间内兼顾
// 单页体积与分页深度(当前最大分类 409 款 → 6 页)。
export const CATEGORY_GAMES_PER_PAGE = 72;

export interface CategoryPageProps {
  category: string;
  /** 该分类游戏总数(薄分类判定与 description 计数用,非本页数量)。 */
  totalGames: number;
  page: Page<Game>;
}

/**
 * 五语种 /category/[slug]/[...page] 共用的 getStaticPaths。
 * 只生成游戏分类 slug(getUniqueCategories,经 games.ts 分类法映射层);
 * 博客分类 slug(bored-at-school 等 9 个)不在其中,故与博客分类路由
 * [...blog]/[category]/[...page] 生成的 /category/<博客 slug>[/<页码>]
 * 路径集合不相交,不会互相吞页。paginate 的 rest 参数使第 1 页
 * page 参数为 undefined,URL 保持 /category/<slug> 不变。
 */
export const getCategoryStaticPaths = (paginate: PaginateFunction) =>
  getUniqueCategories().flatMap((category) => {
    const games = getGamesByCategory(category);
    return paginate(games, {
      params: { slug: category.toLowerCase().replace(/\s+/g, '-') },
      pageSize: CATEGORY_GAMES_PER_PAGE,
      props: { category, totalGames: games.length },
    });
  });

/** 分类分页 href:第 1 页为分类根路径,后续页拼 /<页码>。 */
export const categoryPageHref = (basePath: string, pageNumber: number): string =>
  pageNumber <= 1 ? basePath : `${basePath}/${pageNumber}`;

/**
 * 页码窗口:总页数 ≤9 全列;更多时列首尾页 + 当前页 ±2,缺口用省略号。
 * 返回 number 为页码,'ellipsis' 为占位(渲染为不可点 …)。
 */
export const getPaginationItems = (currentPage: number, lastPage: number): (number | 'ellipsis')[] => {
  if (lastPage <= 9) {
    return Array.from({ length: lastPage }, (_, i) => i + 1);
  }
  const windowPages = new Set<number>([1, lastPage]);
  for (let p = currentPage - 2; p <= currentPage + 2; p++) {
    if (p >= 1 && p <= lastPage) windowPages.add(p);
  }
  const sorted = [...windowPages].sort((a, b) => a - b);
  const items: (number | 'ellipsis')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push('ellipsis');
    items.push(p);
  });
  return items;
};

// 分页页 title/H1 页码后缀的本地化词:en/es/de/pt 对齐 i18n.ts 既有
// 'blog.page' 词条(Page/Página/Seite/Página);zh 的 'blog.page' 只有
// 「页」字,拼不出自然后缀,故用「第N页」。
const PAGE_LABELS: Record<string, (pageNumber: number) => string> = {
  en: (n) => `Page ${n}`,
  es: (n) => `Página ${n}`,
  zh: (n) => `第${n}页`,
  de: (n) => `Seite ${n}`,
  pt: (n) => `Página ${n}`,
};

export const categoryPageLabel = (lang: string, pageNumber: number): string =>
  (PAGE_LABELS[lang] ?? PAGE_LABELS.en)(pageNumber);
