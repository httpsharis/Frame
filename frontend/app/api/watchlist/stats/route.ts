import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { data, error } = await supabase
      .from("watchlist")
      .select("status, media_type")
      .eq("user_id", user.id);

    if (error) throw error;

    const stats = data.reduce(
      (
        acc: Record<"byStatus" | "byMediaType", Record<string, number>>,
        item: any,
      ) => {
        acc.byStatus[item.status] = (acc.byStatus[item.status] || 0) + 1;
        acc.byMediaType[item.media_type] = (acc.byMediaType[item.media_type] || 0) + 1;
        return acc;
      },
      { byStatus: {}, byMediaType: {} },
    );

    return NextResponse.json({ status: 'success', data: stats });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
