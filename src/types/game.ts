export interface Game {
  id: string;
  slug: string;
  title: string;
  description?: string;
  rich_content?: string;
  thumbnail: string;
  url: string; // The play URL (iframe source)
  width?: number;
  height?: number;
  /** GamePix feed orientation: 'landscape' | 'portrait' | 'all' (2,302 portrait in feed) */
  orientation?: string;
  category: string;
  tags: string[];
  datePublished?: string;
  rating?: number;
  plays?: number;
  isHot?: boolean;
  isNew?: boolean;
}

export interface GameCategory {
  id: string;
  title: string;
  slug: string;
  description?: string;
  games: Game[];
}
