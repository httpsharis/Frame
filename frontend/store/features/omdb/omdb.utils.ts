// store/features/omdb/omdb.utils.ts

import {
  RawSearchResponse,
  RawDetailsResponse,
  MediaSearchResult,
  MediaDetails,
  MediaType,
} from './omdb.types';

const PLACEHOLDER = '/placeholder-poster.png';

function isValidPoster(url: string | null | undefined): boolean {
  return Boolean(url && url !== 'N/A');
}

function mapType(raw: string): MediaType {
  return raw === 'series' ? 'tv' : 'movie';
}

function parseCsv(value: string | null | undefined): string[] {
  if (!value || value === 'N/A') return [];
  return value.split(', ').filter(Boolean);
}

function parseRating(value: string | null | undefined): number {
  if (!value || value === 'N/A') return 0;
  const num = parseFloat(value);
  return isNaN(num) ? 0 : num;
}

// Transform search response
export function transformSearchResponse(raw: RawSearchResponse): MediaSearchResult[] {
  if (!raw?.data) return [];
  
  return raw.data.map((item) => ({
    id: item.imdbID,
    title: item.Title,
    type: mapType(item.Type),
    imageUrl: isValidPoster(item.Poster) ? item.Poster : PLACEHOLDER,
    releaseYear: item.Year || 'Unknown',
  }));
}

// Transform details response
export function transformDetailsResponse(raw: RawDetailsResponse): MediaDetails {
  const item = raw?.data;
  
  // Return empty state if no data
  if (!item) {
    return {
      id: 'unknown',
      title: 'Unknown',
      type: 'movie',
      synopsis: 'No data available.',
      posterUrl: PLACEHOLDER,
      backdropUrl: PLACEHOLDER,
      rating: 0,
      releaseYear: 'Unknown',
      runtime: 'Unknown',
      genres: [],
      director: 'N/A',
      cast: [],
    };
  }

  const poster = isValidPoster(item.Poster) ? item.Poster : PLACEHOLDER;

  return {
    id: item.imdbID,
    title: item.Title,
    type: mapType(item.Type),
    synopsis: item.Plot && item.Plot !== 'N/A' ? item.Plot : 'No synopsis available.',
    posterUrl: poster,
    backdropUrl: poster,
    rating: parseRating(item.imdbRating),
    releaseYear: item.Year || 'Unknown',
    runtime: item.Runtime && item.Runtime !== 'N/A' ? item.Runtime : 'Unknown',
    genres: parseCsv(item.Genre),
    director: item.Director && item.Director !== 'N/A' ? item.Director : 'N/A',
    cast: parseCsv(item.Actors),
  };
}