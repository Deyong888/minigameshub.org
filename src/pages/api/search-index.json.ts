import { allGames } from '~/data/games';
import type { APIRoute } from 'astro';

export const prerender = true;

// 搜索专用索引(Phase 2):在轻量索引字段(id/slug/title/thumbnail/category)
// 之外带 tags 与截断 description,供 /search 按标题>tags>描述相关性匹配。
// 单独成端点、搜索页 focus/输入时才懒加载——不并入 /api/games.json,
// 因为后者被首页 Continue Playing 与 My Games 共用,加字段会让它们也
// 多下载约 268KB gzip(实测 8,673 款:轻量索引约 296KB gzip,
// 本索引约 564KB gzip)。tags 去掉与 category 重复的一项(搜索端同档匹配),
// description 截断 120 字符、为空时省略字段。
const DESC_LIMIT = 120;

export const GET: APIRoute = async () => {
  const searchGames = allGames.map((game) => {
    const desc = (game.description || '').slice(0, DESC_LIMIT);
    return {
      id: game.id,
      slug: game.slug,
      title: game.title,
      thumbnail: game.thumbnail,
      category: game.category,
      tags: game.tags.filter((tag) => tag !== game.category),
      ...(desc ? { desc } : {}),
    };
  });

  return new Response(JSON.stringify(searchGames), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
