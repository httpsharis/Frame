// store/features/watchlist/watchlist.types.ts

export type WatchStatus = 'plan_to_watch' | 'watching' | 'watched' | 'completed' | 'dropped';
export type MediaType = 'movie' | 'tv' | 'anime';

// Exact shape your Supabase backend sends
export interface RawWatchlistItem {
  id: string;        // Database row UUID
  media_id: string;  // This is the IMDB ID (e.g., tt1234567)
  title: string;
  media_type: MediaType;
  poster_url: string;
  status: WatchStatus;
  season: number;
  episode: number;
  total_episodes?: number | undefined;
}

export interface RawWatchlistResponse {
  status: string;
  data: RawWatchlistItem[];
}

// Clean domain model
export interface WatchlistItem {
  id: string;        // Keep as 'id' since it's the IMDB ID used for routing
  title: string;
  mediaType: MediaType;
  posterUrl: string;
  status: WatchStatus;
  season: number;
  episode: number;
  totalEpisodes?: number;
  poster: string;
}

// Stats
export interface RawWatchlistStats {
  byStatus: Record<string, number>;
  byMediaType: Record<string, number>;
}

export interface RawWatchlistStatsResponse {
  status: string;
  data: RawWatchlistStats;
}

export interface WatchlistStats {
  watching: number;
  completed: number;
  planned: number;
  dropped: number;
  totalMovies: number;
  totalTv: number;
}

// Mutations
export interface AddWatchlistPayload {
  id: string;       // OMDB ID
  title: string;
  type: MediaType;
  poster: string;
  status?: WatchStatus;
}

export interface UpdateWatchlistPayload {
  status?: WatchStatus;
  episode?: number;
  season?: number;
}