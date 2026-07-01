// store/features/dashboard/dashboard.types.ts

// Raw shapes - exactly what Express sends
export interface RawTrendingItem {
  media_id: string;
  title: string;
  media_type: 'movie' | 'tv' | 'series';
  poster_url: string;
  count?: number;
}

export interface RawTrendingResponse {
  status: string;
  data: RawTrendingItem[];
}

export interface RawRecommendationItem {
  media_id: string;
  title: string;
  media_type: 'movie' | 'tv' | 'series';
  poster_url: string;
  genre?: string;
}

export interface RawRecommendationResponse {
  status: string;
  data: RawRecommendationItem[];
}

// Domain shapes - what the frontend uses
export type MediaType = 'movie' | 'tv';

export interface TrendingItem {
  id: string;
  title: string;
  type: MediaType;
  posterUrl: string;
  count?: number;
}

export interface RecommendationItem {
  id: string;
  title: string;
  type: MediaType;
  posterUrl: string;
  genre?: string;
}