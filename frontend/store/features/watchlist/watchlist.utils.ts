// store/features/watchlist/watchlist.utils.ts

import {
  RawWatchlistItem,
  RawWatchlistStats,
  WatchlistItem,
  WatchlistStats,
} from './watchlist.types';

const PLACEHOLDER = '/placeholder-poster.png';

export function transformWatchlistItem(raw: RawWatchlistItem): WatchlistItem {
  return {
    id: raw.media_id, // Map IMDB ID to the frontend 'id'
    title: raw.title,
    mediaType: raw.media_type,
    posterUrl: raw.poster_url || PLACEHOLDER,
    status: raw.status,
    season: raw.season || 0,
    episode: raw.episode || 0,
    totalEpisodes: raw.total_episodes,
    poster: raw.poster_url,
  };
}

export function transformWatchlistResponse(items: RawWatchlistItem[]): WatchlistItem[] {
  if (!items) return [];
  return items.map(transformWatchlistItem);
}

export function transformWatchlistStats(raw: RawWatchlistStats): WatchlistStats {
  return {
    watching: raw.byStatus?.watching || 0,
    completed: (raw.byStatus?.watched || 0) + (raw.byStatus?.completed || 0),
    planned: raw.byStatus?.plan_to_watch || 0,
    dropped: raw.byStatus?.dropped || 0,
    totalMovies: raw.byMediaType?.movie || 0,
    totalTv: (raw.byMediaType?.tv || 0) + (raw.byMediaType?.anime || 0),
  };
}

export function getWatchlistTags(result: WatchlistItem[] | void) {
  if (!result) return [{ type: 'Watchlist' as const, id: 'LIST' }, { type: 'WatchlistStats' as const, id: 'STATS' }];
  
  return [
    ...result.map(({ id }) => ({ type: 'Watchlist' as const, id })),
    { type: 'Watchlist' as const, id: 'LIST' },
    { type: 'WatchlistStats' as const, id: 'STATS' },
  ];
}