import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

interface TrendingItem {
  media_id: string;
  title: string;
  poster_url: string | null;
  media_type: string;
  count: number;
}

export async function GET(request: Request) {
  const supabase = await createClient();

  try {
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

    const trending = Array.from(counts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return NextResponse.json({ status: 'success', data: trending });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
