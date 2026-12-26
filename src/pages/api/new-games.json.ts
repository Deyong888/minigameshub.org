import { newGames } from '~/data/games';
import type { APIRoute } from 'astro';

export const prerender = true;

// /new-games 的 Load more 续批数据(Phase 2):此前 864 款以内嵌 JSON 岛
// 塞在页面 HTML 里(实测约 164KB raw / 32KB gzip,每位访客都下载),
// 现拆为独立静态端点,前端首次点 Load more 时才 fetch。
// 切片口径必须与 src/pages/new-games.astro 一致:首批 96 款 SSR,
// 续批为第 97–960 款(约一年内上新),更早的走搜索与分类。
const PAGE_SIZE = 96;
const LOAD_MORE_TOTAL = 960;

export const GET: APIRoute = async () => {
  const remainingGames = newGames.slice(PAGE_SIZE, LOAD_MORE_TOTAL).map((g) => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
    category: g.category,
    thumbnail: g.thumbnail,
  }));

  return new Response(JSON.stringify(remainingGames), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
