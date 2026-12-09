import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.join(__dirname, '../src/data/gamepix.json');
// 先写临时文件,校验通过后再原子替换正式文件,避免半截/旧数据覆盖线上数据。
const TEMP_FILE = `${OUTPUT_FILE}.tmp`;

const SID = 'GM8A7';
const PER_PAGE = 96;

// 配置：通用 feed 抓取多少页（按质量排序，新游戏高质量排在 page1 顶部）
// 上调以扩大收录的游戏覆盖（Programmatic SEO：更多可索引的游戏/分类页）。
// 注意：GamePix 全量约 1.3 万款，逐页抓取会显著增大 gamepix.json 与构建产物，
// 这里取一个兼顾收录广度和构建成本的折中值。
const GENERAL_PAGES = 50;
// 各分类抓取多少页（补充长尾/分类多样性）
const CATEGORIES = [
  '2048', 'match-3', 'simulation', 'stickman', 'arcade', 'puzzle',
  'sports', 'strategy', 'board', 'action', 'adventure', 'driving',
  'junior', 'classic', 'racing', 'shooter', 'casual', 'animal',
  'games-for-girls', 'ball', 'monster', 'fun', 'fighting', 'mahjong',
  'solitaire', 'logic', 'card', 'defense', 'basketball', 'soccer',
];
const CAT_PAGES = 4;

function buildUrls() {
  const urls = [];
  for (let p = 1; p <= GENERAL_PAGES; p++) {
    urls.push(`https://feeds.gamepix.com/v2/json?sid=${SID}&pagination=${PER_PAGE}&page=${p}`);
  }
  for (const cat of CATEGORIES) {
    for (let p = 1; p <= CAT_PAGES; p++) {
      urls.push(`https://feeds.gamepix.com/v2/json?sid=${SID}&category=${cat}&pagination=${PER_PAGE}&page=${p}`);
    }
  }
  return urls;
}

// 单个 URL:首次请求 + 最多 3 次重试(1s 固定间隔)。
// 返回值三种:
//   - 解析后的 JSON:成功;
//   - OUT_OF_BOUND:GamePix 以 HTTP 400 {"message":"Page number request out of bound"}
//     表示"该分类没有这一页"(实测:某分类最后一页是不满 96 条的部分页,再往后即 400;
//     如 2048 类 p1=96、p2=31、p3/p4=400)。这是分页终点不是抓取故障,不重试、
//     不记为失败,该页按 0 条计。400 但不是该 message 时走正常失败路径;
//   - null:重试 3 次后仍失败(网络错误/5xx/其它非 200/非预期体),调用方记为整页失败。
const OUT_OF_BOUND = Symbol('OUT_OF_BOUND');
async function fetchWithRetry(url, retries = 3, delayMs = 1000) {
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
      if (response.status === 400) {
        const body = await response.text().catch(() => '');
        if (/page number request out of bound/i.test(body)) {
          console.warn(`Page does not exist (end of pagination): ${url}`);
          return OUT_OF_BOUND;
        }
      }
      console.error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    } catch (error) {
      console.error(`Error fetching ${url} (attempt ${attempt}/${retries + 1}):`, error.message || error);
    }
    if (attempt <= retries) {
      console.log(`  Retrying in ${delayMs}ms... (attempt ${attempt + 1}/${retries + 1})`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return null;
}

/** 读旧 gamepix.json 的游戏总数;文件缺失/损坏时返回 null(首跑跳过数量校验)。 */
async function readPreviousCount() {
  try {
    const raw = await fs.readFile(OUTPUT_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) return parsed.items.length;
    console.warn(`Previous ${OUTPUT_FILE} has no items array; skipping count check.`);
    return null;
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.warn(`No previous ${OUTPUT_FILE}; skipping count check (first run).`);
    } else {
      console.warn(`Could not read previous ${OUTPUT_FILE} (${error.message}); skipping count check.`);
    }
    return null;
  }
}

async function fetchGames() {
  console.log('Starting expanded game fetch...');
  const url = buildUrls();
  console.log(`Total feed requests to make: ${url.length}`);
  let allItems = [];
  let done = 0;
  const failedUrls = [];

  for (const u of url) {
    const data = await fetchWithRetry(u);
    if (data === OUT_OF_BOUND) {
      // 分页终点,该页 0 条,不是失败,继续抓下一页。
    } else if (data && data.items && Array.isArray(data.items)) {
      allItems = allItems.concat(data.items);
    } else {
      // 3 次重试后仍失败,或 200 但无 items 数组:记为整页失败,不静默跳过。
      failedUrls.push(u);
      console.error(`FAILED page (no usable items after retries): ${u}`);
    }
    done++;
    if (done % 10 === 0) console.log(`Progress: ${done}/${url.length} requests, ${allItems.length} raw items`);
  }

  // 硬失败判定:重试后仍失败的页面,按"是否整类不可用"分类处理。
  // 实测(2026-12-08):classic/defense/logic 三个分类在 GamePix 侧全页 500
  // {"message":"Internal Server Error"}(p1-p4 全部失败,curl 复现),且当前
  // gamepix.json 里这三类本就 0 款——整类端点不可用,不是抓取中途故障。
  // 规则:某分类全部请求页都失败 -> 该类跳过并大声告警(数量校验仍兜底);
  // 通用 feed 或某分类部分页失败 -> 中途故障,直接非零退出,不写文件。
  if (failedUrls.length > 0) {
    const categoryOf = (u) => new URL(u).searchParams.get('category') ?? 'general';
    const failedByCategory = new Map();
    for (const u of failedUrls) {
      const cat = categoryOf(u);
      failedByCategory.set(cat, (failedByCategory.get(cat) ?? 0) + 1);
    }
    const requestedByCategory = new Map();
    for (const u of url) {
      const cat = categoryOf(u);
      requestedByCategory.set(cat, (requestedByCategory.get(cat) ?? 0) + 1);
    }
    const skippedCategories = [];
    const fatalFailures = [];
    for (const [cat, failedCount] of failedByCategory) {
      if (cat !== 'general' && failedCount === requestedByCategory.get(cat)) {
        skippedCategories.push(cat);
      } else {
        fatalFailures.push(
          ...failedUrls.filter((u) => categoryOf(u) === cat),
        );
      }
    }
    if (skippedCategories.length > 0) {
      console.warn(
        `\nWARNING: ${skippedCategories.length} categor${skippedCategories.length === 1 ? 'y' : 'ies'} ` +
          `unavailable on GamePix (every requested page failed after retries), skipped: ` +
          `${skippedCategories.join(', ')}. ` +
          'The count check below still guards against data loss.',
      );
    }
    if (fatalFailures.length > 0) {
      console.error(`\nFetch FAILED: ${fatalFailures.length}/${url.length} feed pages could not be retrieved:`);
      fatalFailures.forEach((u) => console.error(`  - ${u}`));
      console.error('Aborting without writing gamepix.json (previous data kept intact).');
      process.exit(1);
    }
  }

  // 去重：以 game id 为准，保留首次出现（通用 feed 质量排序优先）
  const uniqueGamesMap = new Map();
  allItems.forEach((game) => {
    if (game && game.id && !uniqueGamesMap.has(game.id)) {
      uniqueGamesMap.set(game.id, game);
    }
  });

  const uniqueGames = Array.from(uniqueGamesMap.values());
  // 确保日期字段存在（用于"上新"排序兜底）
  uniqueGames.forEach((g) => {
    if (!g.date_published) g.date_published = g.date_modified || new Date(0).toUTCString();
  });

  console.log(`Total unique games: ${uniqueGames.length}`);

  // 数量校验:新总数不得少于旧总数(GamePix 下架个别游戏是可能的,
  // 但总数骤降一定是抓取故障)。少了就非零退出,不写文件。
  const previousCount = await readPreviousCount();
  if (previousCount !== null && uniqueGames.length < previousCount) {
    console.error(
      `\nCount check FAILED: fetched ${uniqueGames.length} games, fewer than previous ${previousCount}. ` +
        'Refusing to overwrite gamepix.json.',
    );
    process.exit(1);
  }

  const finalData = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'MiniGamesHub Aggregated Feed',
    home_page_url: 'https://minigameshub.org/',
    feed_url: 'https://minigameshub.org/feed.json',
    modified: new Date().toISOString(),
    items: uniqueGames,
  };

  try {
    // 先写临时文件,校验通过后再原子替换,避免写一半的损坏文件覆盖线上数据。
    await fs.writeFile(TEMP_FILE, JSON.stringify(finalData));
    await fs.rename(TEMP_FILE, OUTPUT_FILE);
    console.log(`Successfully wrote ${uniqueGames.length} games to ${OUTPUT_FILE}`);
  } catch (error) {
    console.error('Error writing file:', error);
    await fs.unlink(TEMP_FILE).catch(() => {});
    process.exit(1);
  }
}

fetchGames().catch((error) => {
  console.error('Unexpected error:', error);
  process.exit(1);
});
