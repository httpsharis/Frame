import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { data: myItems, error: myError } = await supabase
      .from('watchlist')
      .select('media_id, genre')
      .eq('user_id', user.id);

    if (myError) throw myError;

    const myMediaIds = new Set(myItems.map((item) => item.media_id));
    const myGenres = new Set(
      myItems.flatMap((item) => (item.genre ? item.genre.split(',').map((g: string) => g.trim()) : []))
    );

    if (myGenres.size === 0) {
      // Fallback to trending if no genres are available
      const { data: trendingData, error: trendingError } = await supabase
        .from('watchlist')
        .select('media_id, title, poster_url, media_type');

      if (trendingError) throw trendingError;

      const counts = new Map<string, any>();
      for (const row of trendingData) {
        const existing = counts.get(row.media_id);
        if (existing) {
          existing.count += 1;
        } else {
          counts.set(row.media_id, { ...row, count: 1 });
        }
      }

      const trending = Array.from(counts.values())
        .sort((a, b) => b.count - a.count)
        .filter((item) => !myMediaIds.has(item.media_id))
        .slice(0, 10);

      return NextResponse.json({ status: 'success', data: trending });
    }

    const { data: allItems, error: allError } = await supabase
      .from('watchlist')
      .select('media_id, title, poster_url, media_type, genre')
      .neq('user_id', user.id);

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

    const recommendations = Array.from(scored.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((entry) => entry.item);

    return NextResponse.json({ status: 'success', data: recommendations });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
