import { api as baseApi } from '../api';

export interface TrendingMedia {
  media_id: string;
  title: string;
  media_type: 'movie' | 'tv' | 'series';
  poster_url: string;
  count?: number;
}

export interface RecommendationMedia {
  media_id: string;
  title: string;
  media_type: 'movie' | 'tv' | 'series';
  poster_url: string;
  genre?: string;
}

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTrending: builder.query<TrendingMedia[], void>({
      query: () => '/dashboard/trending',
      transformResponse: (response: { status: string; data: TrendingMedia[] }) => response.data,
      providesTags: ['Dashboard'],
    }),
    getRecommendations: builder.query<RecommendationMedia[], void>({
      query: () => '/dashboard/recommendations',
      transformResponse: (response: { status: string; data: RecommendationMedia[] }) => response.data,
      providesTags: ['Dashboard'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetTrendingQuery,
  useGetRecommendationsQuery,
} = dashboardApi;
