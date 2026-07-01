import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  const { id: itemId } = await params;

  try {
    const body = await request.json();
    const updates: any = {};
    if (body.status !== undefined) updates.status = body.status;
    if (body.rating !== undefined) updates.rating = body.rating;
    if (body.notes !== undefined) updates.notes = body.notes;
    if (body.episode !== undefined) updates.episode = body.episode;
    if (body.season !== undefined) updates.season = body.season;

    const { data, error } = await supabase
      .from("watchlist")
      .update(updates)
      .eq("media_id", itemId)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ status: 'success', data });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  const { id: itemId } = await params;

  try {
    const { error } = await supabase
      .from("watchlist")
      .delete()
      .eq("media_id", itemId)
      .eq("user_id", user.id);

    if (error) throw error;

    return new Response(null, { status: 204 });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
