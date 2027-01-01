import type { Game } from '~/types/game';
import gamepixData from './gamepix.json';
import gamepixBatchData from './gamepix-batch-2026-10-21.json';
import { withRichContentOverride } from '~/utils/richContentOverrides';
import { isGameIndexable } from '~/utils/gameSeo';
import taxonomyRedirects from './taxonomy-redirects.json';

// 分类法合并映射层(D4-A,2026-12-17 老板批准,映射表 §2):34 个薄分类改挂
// 父分类。只在映射层改写 category,feed 数据文件不改,每周拉新刷新不丢;
// coco/gdevelop 无父分类,不在表中,保持原分类(noindex)。薄分类旧 URL 的
// 301 见 public/_redirects(scripts/generate-redirects.mjs 生成)。
const THIN_CATEGORY_PARENTS: Record<string, string> = taxonomyRedirects.thinCategoryParents;
const mapCategory = (category: string): string => THIN_CATEGORY_PARENTS[category] ?? category;

interface GamePixItem {
  id: string;
  title: string;
  namespace?: string;
  description: string;
  rich_content?: string;
  banner_image?: string;
  image?: string;
  url: string;
  width?: number;
  height?: number;
  category: string;
  orientation?: string;
  date_published?: string;
  date_modified?: string;
}

// 近 N 天内发布的游戏视为"新游戏"，触发卡片 NEW 角标
const NEW_GAME_WINDOW_DAYS = 120;

// Helper to map GamePix item to our Game interface
const mapGamePixItem = (item: GamePixItem): Game => {
  const category = mapCategory(item.category);
  const tags = [category, item.orientation].filter((tag): tag is string => Boolean(tag));
  const published = item.date_published ? new Date(item.date_published).getTime() : NaN;
  const isNew = !isNaN(published) && published > Date.now() - NEW_GAME_WINDOW_DAYS * 86400000;
  if (isNew && !tags.includes('new')) tags.push('new');
  return {
    id: item.id,
    slug: item.namespace || item.id, // Use namespace if available for cleaner URLs
    title: item.title,
    description: item.description,
    // 人工富内容回填(2026-10-11 质量审计):覆盖 GamePix 的空 rich_content,refetch 安全
    rich_content: withRichContentOverride({ id: item.id, rich_content: item.rich_content }).rich_content,
    thumbnail: item.banner_image || item.image || '',
    url: item.url,
    width: item.width,
    height: item.height,
    orientation: item.orientation,
    category,
    tags,
    datePublished: item.date_published,
  };
};

// 2026-10-21 上新批次(20 款):增量并入基础 feed,批次条目排在基础条目之后,不改变既有 curated 数组的 slice 兜底顺序;
// 按 id 去重(与基础重复时保留基础版本)。fetch-games 全量刷新后可将批次并回主 feed 并删除 gamepix-batch-2026-10-21.json。
const baseGamePixItems = gamepixData.items as GamePixItem[];
const seenGamePixIds = new Set(baseGamePixItems.map((item) => item.id));
const batchGamePixItems = ((gamepixBatchData as { items?: GamePixItem[] }).items ?? []).filter((item) => {
  if (seenGamePixIds.has(item.id)) return false;
  seenGamePixIds.add(item.id);
  return true;
});
const allGamePixGames = [...baseGamePixItems, ...batchGamePixItems].map(mapGamePixItem);

// 最近上新：按 date_published 倒序（新游戏在前）
export const newGames: Game[] = [...allGamePixGames]
  .filter((g) => g.datePublished)
  .sort((a, b) => new Date(b.datePublished!).getTime() - new Date(a.datePublished!).getTime());

// Curated list of popular game slugs for the hero/trending section.
// 2027-01-01 refresh: dropped three slugs no longer in the feed
// (block-craft-3d-2, penalty-kick-wiz, red-stickman-vs-craftmans-2 — they
// silently fell back to feed order), replaced with hot-category titles that
// have rich-content coverage. No play-count data exists, so this stays a
// curated list, not a measured chart.
const popularSlugs = [
  'ancient-armies-vs-modern-weapons',
  'basketball-stars',
  'moto-x3m-spooky-land',
  'worm-hunt-snake-game-io-zone',
  'funny-shooter-2',
  'among-us',
  'slope-racing-3d',
  'football-masters',
];

// Categorization Logic
// Featured games: curated popular games, fallback to top games from feed
export const featuredGames: Game[] = popularSlugs
  .map((slug) => allGamePixGames.find((g) => g.slug === slug))
  .filter((g): g is Game => Boolean(g))
  .concat(allGamePixGames.slice(0, 8))
  .slice(0, 8); // Total 8 games for trending section

export const boredAtWorkGames: Game[] = allGamePixGames
  .filter((g) =>
    ['puzzle', 'strategy', 'board', 'card', '2048', 'match-3', 'mahjong', 'solitaire', 'logic', 'simulation'].some(
      (c) => g.category.toLowerCase().includes(c)
    )
  )
  .slice(0, 36); // Limit to 36 for grid

export const boredAtSchoolGames: Game[] = allGamePixGames
  .filter((g) =>
    ['arcade', 'sports', 'racing', 'action', 'adventure', 'runner', 'driving', 'stickman'].some((c) =>
      g.category.toLowerCase().includes(c)
    )
  )
  .slice(0, 36);

export const miniGames: Game[] = allGamePixGames
  .filter(
    (g) =>
      ['casual', 'clicker', 'idle', 'junior', 'music'].some((c) => g.category.toLowerCase().includes(c)) ||
      g.tags.includes('portrait')
  )
  .slice(0, 36);

export const waitingInLineGames: Game[] = allGamePixGames
  .filter((g) => ['casual', 'puzzle', 'arcade', 'card', 'board'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const quickGames: Game[] = allGamePixGames
  .filter((g) => ['arcade', 'runner', 'driving', 'sports'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const unblockedGames: Game[] = allGamePixGames
  .filter((g) => ['puzzle', 'board', 'strategy'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 24);

export const hiddenGames: Game[] = allGamePixGames
  .filter((g) => ['board', 'card', 'puzzle', 'mahjong', 'solitaire'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 24);

export const meetingGames: Game[] = allGamePixGames
  .filter((g) => ['strategy', 'puzzle', 'card', 'turn-based'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 24);

export const officeGames: Game[] = allGamePixGames
  .filter((g) =>
    ['strategy', 'board', 'mahjong', 'solitaire', 'logic'].some((c) => g.category.toLowerCase().includes(c))
  )
  .slice(0, 24);

export const chromebookGames: Game[] = allGamePixGames
  .filter((g) =>
    ['arcade', 'adventure', 'strategy', 'junior', 'sports'].some((c) => g.category.toLowerCase().includes(c))
  )
  .slice(0, 24);

export const classroomGames: Game[] = allGamePixGames
  .filter((g) => ['junior', 'puzzle', 'educational', 'word', 'math'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 24);

export const noDownloadGames: Game[] = allGamePixGames.slice(0, 24); // All games are no-download

export const browserGames: Game[] = allGamePixGames.slice(0, 24); // Represent generic browser games
export const html5Games: Game[] = allGamePixGames.slice(10, 34); // Represent generic HTML5 games

// New Categories for MiniGamesHub.org

// 1. Mini Games Subcategories
export const miniArcadeGames: Game[] = allGamePixGames
  .filter((g) => ['arcade', 'runner', 'classic'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const miniPuzzleGames: Game[] = allGamePixGames
  .filter((g) =>
    ['puzzle', 'logic', '2048', 'match-3', 'sudoku', 'mahjong'].some((c) => g.category.toLowerCase().includes(c))
  )
  .slice(0, 36);

export const miniActionGames: Game[] = allGamePixGames
  .filter((g) => ['action', 'shooting', 'fighting', 'defense'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const miniRelaxGames: Game[] = allGamePixGames
  .filter((g) => ['casual', 'music', 'board', 'card', 'solitaire'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// 2. Small Games Subcategories
export const smallCasualGames: Game[] = allGamePixGames
  .filter((g) => ['casual', 'board', 'card', 'simulation'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const smallQuickGames: Game[] = allGamePixGames
  .filter((g) => ['arcade', 'runner', 'driving', 'sports'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const smallShortGames: Game[] = allGamePixGames
  .filter(
    (g) =>
      ['junior', 'educational', 'simple'].some((c) => g.category.toLowerCase().includes(c)) ||
      g.tags.includes('portrait')
  )
  .slice(0, 36);

// 3. Relax Games Subcategories
export const relaxStressReliefGames: Game[] = allGamePixGames
  .filter((g) => ['puzzle', 'music', 'bubble'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const relaxCalmingGames: Game[] = allGamePixGames
  .filter((g) => ['board', 'solitaire', 'mahjong', 'card'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const relaxCasualGames: Game[] = allGamePixGames
  .filter((g) => ['casual', 'simulation', 'cooking'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// 4. Arcade Games Subcategories
export const arcadeClassicGames: Game[] = allGamePixGames
  .filter((g) => ['arcade', 'classic', '8bit'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const arcadeRetroGames: Game[] = allGamePixGames
  .filter((g) => ['arcade', 'pixel'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const arcadeModernGames: Game[] = allGamePixGames
  .filter((g) => ['action', 'adventure', 'sports', 'racing', '3d'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// 5. Browser Games Subcategories
export const browserHtml5Games: Game[] = allGamePixGames
  .filter((g) => ['html5', 'canvas', 'casual', 'arcade'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const browserWebglGames: Game[] = allGamePixGames
  .filter((g) => ['3d', 'racing', 'simulation', 'action'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const browserFlashGames: Game[] = allGamePixGames
  .filter((g) => ['classic', 'platform', 'retro', '2d'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// 6. No Download Games Subcategories
export const noDownloadInstantGames: Game[] = allGamePixGames
  .filter((g) => ['clicker', 'idle', 'runner', 'casual'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const noDownloadPlayNowGames: Game[] = allGamePixGames
  .filter((g) => ['action', 'sports', 'racing', 'arcade'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const noDownloadZeroInstallGames: Game[] = allGamePixGames
  .filter((g) => ['puzzle', 'card', 'board', 'logic'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// 7. HTML5 Games Subcategories
export const html5MobileGames: Game[] = allGamePixGames
  .filter((g) => g.tags.includes('portrait') || ['casual', 'puzzle'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const html5CrossPlatformGames: Game[] = allGamePixGames
  .filter((g) => ['strategy', 'rpg', 'simulation'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

export const html5OfflineGames: Game[] = allGamePixGames
  .filter((g) => ['solitaire', 'sudoku', '2048', 'mahjong'].some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 36);

// Main Category Exports (aggregates or specific selections)
export const mainMiniGames: Game[] = allGamePixGames.slice(0, 36); // Mix
export const mainSmallGames: Game[] = smallCasualGames;
export const mainRelaxGames: Game[] = relaxCalmingGames;
export const mainArcadeGames: Game[] = arcadeClassicGames;

// If categories are empty (fallback), just take slices
if (boredAtWorkGames.length < 4) boredAtWorkGames.push(...allGamePixGames.slice(6, 14));
if (boredAtSchoolGames.length < 4) boredAtSchoolGames.push(...allGamePixGames.slice(14, 22));
if (miniGames.length < 4) miniGames.push(...allGamePixGames.slice(22, 30));

export const allGames: Game[] = allGamePixGames;

export const getUniqueGames = () => {
  const map = new Map();
  allGames.forEach((g) => map.set(g.slug, g));
  return Array.from(map.values());
};

// 外壳方案(2026-11-16):五个语种的游戏页路由共用此 helper 生成 getStaticPaths,
// 保证五处路径集合一致。只预渲染 isGameIndexable 为真的游戏(每语种 500 款);
// 其余 6,805 款/语种不再生成静态 HTML,改由通用播放器外壳承接
// (src/components/game/GameShell.astro + vercel.json rewrite 兜底)。
// 全量预渲染曾产出 36,525 页/3.1GB 部署体积,外壳方案压到约 2,500 页/210MB。
// props 直传 game 对象,避免每页重建 7305 条 lookup Map。
export const getGameStaticPaths = () =>
  getUniqueGames()
    .filter((game) => isGameIndexable(game))
    .map((game) => ({
      params: { id: game.id, slug: game.slug },
      props: { game },
    }));

export const getUniqueCategories = () => {
  const categories = new Set(allGames.map((g) => g.category));
  return Array.from(categories);
};

export const getGamesByCategory = (category: string) => {
  return allGames.filter((g) => g.category === category);
};

// 2.0 第 8 批(审计 P1-2):薄分类阈值——游戏数不足 5 款的 /category/* 页
// robots 为 noindex,follow,canonical 保持自指。2026-12-17 分类法合并后
// 34 个薄分类已改挂父分类(见文件头映射层),仍走此口径的只剩无父分类的
// coco/gdevelop 等 feed 中新出现的薄分类。五语种分类页与 astro.config.ts
// 的 sitemap 过滤共用此口径。
export const THIN_CATEGORY_MIN_GAMES = 5;
export const isThinCategory = (gameCount: number) => gameCount < THIN_CATEGORY_MIN_GAMES;

export const getRelatedGames = (game: Game, limit: number = 6): Game[] => {
  // Simple related logic: same category
  return allGames.filter((g) => g.id !== game.id && g.category === game.category).slice(0, limit);
};

// 8. Christmas & Winter Games (seasonal hub: /christmas-games/, evergreen URL)
// Picks are filtered from the live GamePix feed by title/category, so a game
// only renders while it actually exists in the catalog — no dead links.
const christmasTitlePattern = /\b(christmas|xmas|santa|santas|reindeer|grinch)\b/i;
export const christmasAllGames: Game[] = allGamePixGames.filter(
  (g) => g.category.toLowerCase() === 'christmas' || christmasTitlePattern.test(g.title)
);

const christmasPuzzleCategories = ['puzzle', 'match-3', 'board', 'jewel', 'brain', 'card'];
export const christmasPuzzleGames: Game[] = christmasAllGames
  .filter((g) => christmasPuzzleCategories.some((c) => g.category.toLowerCase().includes(c)))
  .slice(0, 8);

const christmasPuzzleIds = new Set(christmasPuzzleGames.map((g) => g.id));
export const christmasSantaGames: Game[] = christmasAllGames
  .filter((g) => !christmasPuzzleIds.has(g.id))
  .slice(0, 8);

const winterTitlePattern = /\b(snow\w*|winter|ski|skiing|snowboard\w*)\b/i;
const christmasGameIds = new Set(christmasAllGames.map((g) => g.id));
export const winterSportsGames: Game[] = allGamePixGames
  .filter(
    (g) =>
      !christmasGameIds.has(g.id) &&
      winterTitlePattern.test(g.title) &&
      !/jet ski/i.test(g.title) &&
      ['sports', 'racing', 'runner', 'arcade', 'adventure', 'casual'].some((c) =>
        g.category.toLowerCase().includes(c)
      )
  )
  .slice(0, 8);

// Combined picks for the hub page schema (Santa + puzzle + winter)
export const christmasHubGames: Game[] = [
  ...christmasSantaGames,
  ...christmasPuzzleGames,
  ...winterSportsGames,
];
// 9. Thanksgiving & Harvest Games (seasonal hub: /thanksgiving-games/, evergreen URL)
// Curated by GamePix ID (all 28 verified live on minigameshub.org 2026-11-02).
// pickMany drops IDs missing from the feed, so a game only renders while it
// actually exists in the catalog — no dead links, same guarantee as the
// Christmas pattern above.
const pickGameById = (id: string): Game | undefined => allGamePixGames.find((g) => g.id === id);
const pickGamesByIds = (ids: string[]): Game[] =>
  ids.map(pickGameById).filter((g): g is Game => Boolean(g));

// 8b. Christmas 12-day rotation (Dec 1–12, 2026): one featured game per day.
// Curated by GamePix ID (all 12 verified live 200 on minigameshub.org 2026-11-29).
// Category is the editorial rotation category (Action / Puzzle / Winter Sports),
// 4 of each, interleaved so no two days in a row share a category.
// pickGamesByIds drops IDs missing from the feed, so a game only renders while
// it actually exists in the catalog — no dead links. The rotation component
// (~/components/widgets/ChristmasRotation.astro) pairs each day with its game
// by id, so a dropped game leaves that day empty instead of shifting the rest.
// 12/13–12/25: the winning category's strongest game takes over the homepage
// spotlight (decided from the Dec 12 Plausible read); that is a separate edit.
export const christmasRotationSchedule: { id: string; category: 'Action' | 'Puzzle' | 'Winter Sports' }[] = [
  { id: 'UAE5R', category: 'Action' }, // Dec 1 — Santa Snow Runner
  { id: 'MIHL1', category: 'Puzzle' }, // Dec 2 — Jewel Christmas Mania
  { id: '3K1I6', category: 'Winter Sports' }, // Dec 3 — Ski King 2022
  { id: '6A631', category: 'Action' }, // Dec 4 — Mr Santa Run 2
  { id: '0H1AO', category: 'Puzzle' }, // Dec 5 — Mahjong At Home - Xmas Edition
  { id: '2U9A13', category: 'Winter Sports' }, // Dec 6 — Snowball Rush 3D
  { id: 'FZBGMS', category: 'Action' }, // Dec 7 — Santabalt
  { id: '373A1B', category: 'Puzzle' }, // Dec 8 — Christmas Brain Teasers
  { id: '58045', category: 'Winter Sports' }, // Dec 9 — Snowboard King 2024
  { id: 'LGTLP1', category: 'Action' }, // Dec 10 — Reindeer Escape
  { id: 'TSA82', category: 'Puzzle' }, // Dec 11 — Jewel Christmas
  { id: 'IISR2', category: 'Winter Sports' }, // Dec 12 — Slalom Ski Simulator
];
export const christmasRotationGames: Game[] = pickGamesByIds(
  christmasRotationSchedule.map((entry) => entry.id)
);

export const thanksgivingHarvestGames: Game[] = pickGamesByIds([
  'TDR5Y7', // Turkey Adventure Runner
  'I70S0', // Thanksgiving Squad Style
  'TPROT', // Solitaire TriPeaks Harvest
  '4IRTR', // Autumn Solitaire Tripeaks
  'EET319', // Hoppy Harvest
  'NA2TP0', // Pumpkin Feast
  '11IPU', // Fall Pumpkin
  'U0PIK', // Flappy Pumpkin
]);

export const thanksgiving2PlayerGames: Game[] = pickGamesByIds([
  'UR833', // Drunken Duel
  '2M6AAL', // Red Hands - 2 Player Game
  '14B43', // Block vs Block II
  'S33A3', // 12 MiniBattles - Two Players
  'N9964', // TankBattle 2 Player
  'A1A7E', // 4 Games For 2 Player
]);

export const thanksgivingCookingGames: Game[] = pickGamesByIds([
  '6N76M6', // Cooking Madness
  '67ANOO', // Cooking Fast 4: Steak
  'K4576', // Pizza Maker food Cooking Games
  'OP1Z01', // Cooking Blaze Pro
  'TCCC44', // Taste City
  'OMAH5M', // Marmot Diner Dash
]);

export const thanksgivingClassicsGames: Game[] = pickGamesByIds([
  '1EE7L', // Ludo Legend
  '77A7L', // 4 Colors Multiplayer
  '75C06', // Checkers Legend
  'HECE6', // Chess Master 3D
  'PARUP', // Tic Tac Toe Multiplayer X O
  'NNNN2U', // UNO Online
  '1', // 2048
  'IE2IIN', // Bubble Shooter
]);

// Combined picks for the hub page schema (harvest + 2-player + cooking + classics)
export const thanksgivingHubGames: Game[] = [
  ...thanksgivingHarvestGames,
  ...thanksgiving2PlayerGames,
  ...thanksgivingCookingGames,
  ...thanksgivingClassicsGames,
];
// 10. GTA-Style Games (seasonal hub: /gta-style-games/, evergreen URL)
// Curated by GamePix ID (all 16 verified live on minigameshub.org 2026-11-07, curl 200).
// pickGamesByIds drops IDs missing from the feed, so a game only renders while it
// actually exists in the catalog — no dead links, same guarantee as the
// Thanksgiving pattern above.
export const gtaOpenWorldGames: Game[] = pickGamesByIds([
  'D7660', // Grand Crime Auto 6 — Miami streets, the closest GTA 6 vibe in the catalog
  'UG18IE', // Blocky Dude Gangster Auto City
  'ATEI6', // Crime Theft Gangster Paradise — Las Vegas underworld
  'C521S3', // Concrete Boots 3 — gangster sim, procedural city
  'YTAR0', // Russian Grand City Auto — open sandbox
  '22E43', // Grand City Car Thief
]);

export const gtaCityDrivingGames: Game[] = pickGamesByIds([
  '2IGY2', // Grand City Driving 2
  '4GNCC', // Mafia City Driving
  'AI9DN', // Grand City Police Simulation
  'I1C8Y', // Crazy Driver Police Chase
  'S24CPC', // Car vs. Cop
]);

export const gtaCrimeChaseGames: Game[] = pickGamesByIds([
  '5613C', // Police Chase
  'E6225E', // Police Chase 2
  'E830T9', // Escape the Police
  'EIVTA4', // Vegas Crime Simulator
  'TDO3T', // D. Copter Reloaded — helicopter gangster skirmishes
]);

// Combined picks for the hub page schema (open-world + driving + chases)
export const gtaHubGames: Game[] = [
  ...gtaOpenWorldGames,
  ...gtaCityDrivingGames,
  ...gtaCrimeChaseGames,
];
