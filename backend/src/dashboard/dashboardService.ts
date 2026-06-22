import { supabase } from '../config/supabase';

interface TrendingItem {
  media_id: string;
  title: string;
  poster_url: string | null;
  media_type: string;
  count: number;
}

// Trending = most-added items across ALL users
export const getTrendingItems = async (limit = 10): Promise<TrendingItem[]> => {
  const { data, error } = await supabase
    .from('watchlist')
    .select('media_id, title, poster_url, media_type');

  if (error) throw error;

  const counts = new Map<string, TrendingItem>();
  for (const row of data) {
    const existing = counts.get(row.media_id);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(row.media_id, { ...row, count: 1 });
    }
  }

  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
};

// Recommendations = items matching genres you already like, that you haven't added yet
export const getRecommendations = async (userId: string, limit = 10) => {
  const { data: myItems, error: myError } = await supabase
    .from('watchlist')
    .select('media_id, genre')
    .eq('user_id', userId);

  if (myError) throw myError;

  const myMediaIds = new Set(myItems.map((item) => item.media_id));
  const myGenres = new Set(
    myItems.flatMap((item) => (item.genre ? item.genre.split(',').map((g: string) => g.trim()) : []))
  );

  // New user with no watchlist data yet → just show trending instead
  if (myGenres.size === 0) {
    const trending = await getTrendingItems(limit);
    return trending.filter((item) => !myMediaIds.has(item.media_id));
  }

  const { data: allItems, error: allError } = await supabase
    .from('watchlist')
    .select('media_id, title, poster_url, media_type, genre')
    .neq('user_id', userId);

  if (allError) throw allError;

  const scored = new Map<string, { item: any; score: number }>();
  for (const item of allItems) {
    if (myMediaIds.has(item.media_id) || !item.genre) continue;

    const itemGenres = item.genre.split(',').map((g: string) => g.trim());
    const overlap = itemGenres.filter((g: string) => myGenres.has(g)).length;
    if (overlap === 0) continue;

    const existing = scored.get(item.media_id);
    if (!existing || overlap > existing.score) {
      scored.set(item.media_id, { item, score: overlap });
    }
  }

  return Array.from(scored.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
};