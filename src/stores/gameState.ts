import { persistentMap } from '@nanostores/persistent';

export interface GameState {
  favorites: string[]; // List of game slugs
  history: string[]; // List of game slugs, most recently played first, capped at 20
}

// 历史/收藏统一存储(Phase 2):唯一写入键是 boredgames:state(slug 列表,
// My Games 与首页 Continue Playing 一直读它)。旧键 bg_history /
// bg_favorites 是 id 列表(收藏旧数据里可能混 slug),只在迁移时读一次,
// 合并进统一键后不再写入;旧键保留不删,回滚旧版本仍能读到旧数据。
// 迁移完成打标记键,避免重复合并把用户后来取消的收藏/顶掉的历史复活。
export const GAME_STATE_KEY = 'boredgames:state';
export const LEGACY_HISTORY_KEY = 'bg_history';
export const LEGACY_FAVORITES_KEY = 'bg_favorites';
export const LEGACY_MERGED_KEY = 'boredgames:legacy-merged';

export const HISTORY_LIMIT = 20;

export const gameState = persistentMap<GameState>(
  GAME_STATE_KEY,
  {
    favorites: [],
    history: [],
  },
  {
    encode: JSON.stringify,
    decode: JSON.parse,
  }
);

const readStringList = (key: string): string[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
};

// 直读 localStorage(不经 nanostores 缓存):迁移与跨脚本读路径以落盘值为准。
export const readGameState = (): GameState => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(GAME_STATE_KEY) || '{}');
    const state = (parsed && typeof parsed === 'object' ? parsed : {}) as Partial<GameState>;
    return {
      favorites: Array.isArray(state.favorites) ? state.favorites.filter((v) => typeof v === 'string') : [],
      history: Array.isArray(state.history) ? state.history.filter((v) => typeof v === 'string') : [],
    };
  } catch {
    return { favorites: [], history: [] };
  }
};

export const hasPendingLegacyMigration = (): boolean => {
  try {
    if (localStorage.getItem(LEGACY_MERGED_KEY)) return false;
  } catch {
    return false;
  }
  return readStringList(LEGACY_HISTORY_KEY).length > 0 || readStringList(LEGACY_FAVORITES_KEY).length > 0;
};

const dedupe = (list: string[]): string[] => [...new Set(list)];

/**
 * 一次性合并旧键到统一键。旧键存的是游戏 id,需用游戏索引(id→slug)换算;
 * 收藏旧数据里的 slug 条目原样保留;索引里查不到的条目(游戏已下架)也原样
 * 保留不丢,读路径按 slug/id 双查、查不到不渲染,游戏回架后自动恢复。
 * 历史顺序:旧键在前——预渲染游戏页此前只写 bg_history(页面脚本与
 * GamePlayer 共用 historyWired guard,统一键那份常被跳过),旧键通常更新
 * 或与统一键同序;统一键独有条目(首页 Hero 游玩)接在后面,截断到 20。
 * 收藏顺序:统一键在前保住现有可见顺序,旧键独有条目追加。
 * 无旧数据时不打标记(回滚旧版再产生旧数据,升级后仍可迁移)。
 */
export const migrateLegacyGameStorage = (
  games: { id: string; slug: string }[],
  snapshot?: GameState
): GameState => {
  const current = readGameState();
  if (!games.length || !hasPendingLegacyMigration()) return current;

  const idToSlug = new Map(games.map((g) => [String(g.id), g.slug]));
  const resolve = (entry: string): string => idToSlug.get(entry) ?? entry;
  // 索引拉取期间新玩的游戏不在 snapshot 里,合并时放最前,
  // 避免被旧键历史挤到后面甚至截断掉
  const freshHistory = snapshot ? current.history.filter((s) => !snapshot.history.includes(s)) : [];

  const merged: GameState = {
    favorites: dedupe([...current.favorites, ...readStringList(LEGACY_FAVORITES_KEY).map(resolve)]),
    history: dedupe([...freshHistory, ...readStringList(LEGACY_HISTORY_KEY).map(resolve), ...current.history]).slice(
      0,
      HISTORY_LIMIT
    ),
  };

  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(merged));
    localStorage.setItem(LEGACY_MERGED_KEY, '1');
  } catch {
    /* private mode:旧键仍在,下次访问重试 */
    return current;
  }
  // 同页已初始化的 nanostores 缓存同步更新,避免后续 toggle 用旧值覆盖迁移结果
  gameState.set(merged);
  return merged;
};

let legacyMigrationPromise: Promise<GameState> | null = null;

/**
 * 需要迁移时才拉轻量索引换算 id→slug(一次性,之后标记短路);
 * 无旧数据的用户零请求。已拿到索引的调用方(My Games/首页)直接用
 * migrateLegacyGameStorage(games),不要走这里重复拉取。
 */
export const ensureLegacyMigration = (): Promise<GameState> => {
  if (!hasPendingLegacyMigration()) return Promise.resolve(readGameState());
  if (!legacyMigrationPromise) {
    const snapshot = readGameState();
    legacyMigrationPromise = fetch('/api/games.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((games: { id: string; slug: string }[]) =>
        migrateLegacyGameStorage(Array.isArray(games) ? games : [], snapshot)
      )
      .catch(() => {
        legacyMigrationPromise = null;
        return readGameState();
      });
  }
  return legacyMigrationPromise;
};

export const addFavorite = (slug: string) => {
  const current = gameState.get();
  if (!current.favorites.includes(slug)) {
    gameState.setKey('favorites', [...current.favorites, slug]);
  }
};

export const removeFavorite = (slug: string) => {
  const current = gameState.get();
  gameState.setKey('favorites', current.favorites.filter((s) => s !== slug));
};

export const toggleFavorite = (slug: string) => {
  const current = gameState.get();
  if (current.favorites.includes(slug)) {
    removeFavorite(slug);
  } else {
    addFavorite(slug);
  }
};

export const addToHistory = (slug: string) => {
  const current = gameState.get();
  const newHistory = [slug, ...current.history.filter((s) => s !== slug)].slice(0, HISTORY_LIMIT);
  gameState.setKey('history', newHistory);
};

export const isFavorite = (slug: string) => {
  return gameState.get().favorites.includes(slug);
};
