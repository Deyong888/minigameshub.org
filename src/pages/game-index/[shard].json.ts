import { getGameIndexShards } from '~/utils/gameIndexShards';
import type { APIRoute } from 'astro';

export const prerender = true;

export function getStaticPaths() {
  return getGameIndexShards().map((shard) => ({ params: { shard: shard.key } }));
}

// 2.0 batch 7:外壳详情分片(替代已删除的整库 /game-index.json)。
// 字段与旧全量索引完全一致(id/slug/title/category/thumbnail/description/
// orientation):外壳渲染简介依赖 description,竖屏画框依赖 orientation,
// embed URL 由 slug 拼接,海报用 thumbnail——分片内不减字段。
// 每个分片装一整个或多个完整分类,外壳只取本游戏所在分片,相关游戏仍全量。
export const GET: APIRoute = async ({ params }) => {
  const shard = getGameIndexShards().find((s) => s.key === params.shard);
  if (!shard) return new Response('Not found', { status: 404 });
  const lightweightGames = shard.games.map((game) => ({
    id: game.id,
    slug: game.slug,
    title: game.title,
    category: game.category,
    thumbnail: game.thumbnail,
    description: game.description,
    // 2.0 batch 3: portrait games need a portrait frame in the shell player
    orientation: game.orientation,
  }));

  return new Response(JSON.stringify(lightweightGames), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
