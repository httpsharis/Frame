// app/api/omdb/search/route.ts

import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const page = searchParams.get('page') || '1';

    if (!query) {
        return NextResponse.json(
            { status: 'error', message: 'Query parameter "q" is required' },
            { status: 400 }
        );
    }

    try {
        const apiKey = process.env.OMDB_API_KEY;

        // Log to your terminal to see if the key exists
        console.log("OMDB KEY EXISTS:", Boolean(apiKey));
        console.log("OMDB KEY VALUE:", apiKey ? `${apiKey.substring(0, 4)}...` : "MISSING");

        const res = await fetch(
            `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}&page=${encodeURIComponent(page)}`
        );
        const data = await res.json();

        // Log the raw OMDB response to your terminal
        console.log("RAW OMDB RESPONSE:", data);

        if (data.Response === 'False') {
            return NextResponse.json({ status: 'success', data: [], totalResults: 0 });
        }

        return NextResponse.json({ status: 'success', data: data.Search || [], totalResults: parseInt(data.totalResults) || 0 });
    } catch (error) {
        return NextResponse.json(
            { status: 'error', message: 'Failed to fetch from OMDB' },
            { status: 500 }
        );
    }
}