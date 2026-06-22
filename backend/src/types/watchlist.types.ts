// Defines the shape of the data as it exists in Supabase
export interface WatchlistItem {
  id: string;
  user_id: string;
  media_id: string;
  title: string;
  media_type: 'movie' | 'tv' | 'anime';
  poster_url: string;
  status: 'planning' | 'watching' | 'completed' | 'dropped';
  rating?: number;
  created_at?: string;
}

// Defines the exact data needed from the frontend to create a new item
export interface CreateWatchlistItemDTO {
  mediaId: string;
  title: string;
  mediaType: 'movie' | 'tv' | 'anime';
  posterUrl?: string;
  status: 'plan_to_watch' | 'watching' | 'watched' | 'dropped';
  genre?: string; // e.g. "Action, Drama"
}