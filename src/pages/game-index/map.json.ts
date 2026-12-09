import { getGameIndexMap } from '~/utils/gameIndexShards';
import type { APIRoute } from 'astro';

export const prerender = true;

// 2.0 batch 7:游戏 ID → 详情分片键的对照表。外壳页先取本表(约 100KB,
// 浏览器缓存复用),再按表取本游戏所在的一个分片,替代整库下载 3.57MB。
export const GET: APIRoute = async () => {
  return new Response(JSON.stringify(getGameIndexMap()), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
