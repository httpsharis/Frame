import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      { status: 'error', message: 'ID parameter is required' },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${encodeURIComponent(id)}&plot=full`
    );
    const data = await res.json();

    if (data.Response === 'False') {
      return NextResponse.json(
        { status: 'error', message: data.Error || 'Title not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ status: 'success', data });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch details from OMDB' },
      { status: 500 }
    );
  }
}
