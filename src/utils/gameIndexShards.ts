import { allGames } from '~/data/games';
import type { Game } from '~/types/game';

// 2.0 batch 7: game-index.json 拆分。
// 原全量索引 3.57MB 是外壳首屏的阻塞依赖(外壳与搜索页都要先下载它)。
// 拆分方案(按 id 首字母分片曾实测不可行:43.8% 游戏的相关游戏会变少,
// 800 款会直接变 0 个——同分类游戏被打散到不同片):
//  - 36 个分类对齐分片 /game-index/s00.json…s35.json:每个分片装一整个或
//    多个完整分类(贪心装箱、按分类规模降序),外壳只取本游戏所在分片
//    (~100KB),且"相关游戏"仍能取到全部同分类游戏(分片内即全量)。
//  - /game-index/map.json: id → 分片键的对照表(~100KB,外壳先取它再取分片)。
// 搜索页与 My Games 不走分片,改用已有的轻量索引 /api/games.json
// (id/slug/title/thumbnail/category,1.37MB,无 description/orientation)。
// 两份索引不合并:api/games.json 是"全库轻字段",分片是"单游戏全字段",
// 访问模式不同;合并回一份会让搜索页重新背上 description(回到 3.57MB),
// 或让外壳一次取 36 个分片,都不划算。字段重复与拆分前一致,未新增。
// 注意:分片与 map 由同一份 allGames 在同一次构建生成,须保持同步;
// feed 刷新后分片归属可能变化,但 map 与分片永远成对发布。

export const GAME_INDEX_SHARD_COUNT = 36;

export interface GameIndexShard {
  key: string; // 's00'..'s35'
  games: Game[];
}

function shardKey(i: number): string {
  return 's' + String(i).padStart(2, '0');
}

let cachedShards: GameIndexShard[] | null = null;

// 贪心装箱:分类按规模降序,每次装进当前最轻的分片;同分游戏数相同时
// 按分类名排序,保证同一份数据每次构建的分片划分完全确定。
export function getGameIndexShards(): GameIndexShard[] {
  if (cachedShards) return cachedShards;
  const byCategory = new Map<string, Game[]>();
  for (const g of allGames) {
    const list = byCategory.get(g.category);
    if (list) list.push(g);
    else byCategory.set(g.category, [g]);
  }
  const categories = [...byCategory.entries()].sort((a, b) => {
    if (b[1].length !== a[1].length) return b[1].length - a[1].length;
    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
  });
  const bins: Game[][] = Array.from({ length: GAME_INDEX_SHARD_COUNT }, () => []);
  const sizes = new Array<number>(GAME_INDEX_SHARD_COUNT).fill(0);
  for (const [, games] of categories) {
    let target = 0;
    for (let i = 1; i < bins.length; i++) {
      if (sizes[i] < sizes[target]) target = i;
    }
    bins[target].push(...games);
    sizes[target] += games.length;
  }
  cachedShards = bins.map((games, i) => ({ key: shardKey(i), games }));
  return cachedShards;
}

export function getGameIndexMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const shard of getGameIndexShards()) {
    for (const g of shard.games) map[g.id] = shard.key;
  }
  return map;
}
