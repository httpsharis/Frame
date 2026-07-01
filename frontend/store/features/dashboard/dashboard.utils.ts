// store/features/dashboard/dashboard.utils.ts

import {
  RawTrendingResponse,
  RawRecommendationResponse,
  TrendingItem,
  RecommendationItem,
  MediaType,
} from './dashboard.types';

const PLACEHOLDER = '/placeholder-poster.png';

function isValidPoster(url: string | null | undefined): boolean {
  return Boolean(url && url !== 'N/A');
}

function normalizeType(raw: string): MediaType {
  return raw === 'series' ? 'tv' : 'movie';
}

// Transform trending response
export function transformTrendingResponse(raw: RawTrendingResponse): TrendingItem[] {
  if (!raw?.data) return [];

  return raw.data.map((item) => ({
    id: item.media_id,
    title: item.title,
    type: normalizeType(item.media_type),
    posterUrl: isValidPoster(item.poster_url) ? item.poster_url : PLACEHOLDER,
    count: item.count,
  }));
}

// Transform recommendations response
export function transformRecommendationsResponse(raw: RawRecommendationResponse): RecommendationItem[] {
  if (!raw?.data) return [];

  return raw.data.map((item) => ({
    id: item.media_id,
    title: item.title,
    type: normalizeType(item.media_type),
    posterUrl: isValidPoster(item.poster_url) ? item.poster_url : PLACEHOLDER,
    genre: item.genre,
  }));
}