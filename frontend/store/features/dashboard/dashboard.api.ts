// store/features/dashboard/dashboard.api.ts

import { baseApi } from '@/store/api/api';
import { RawTrendingResponse, RawRecommendationResponse, TrendingItem, RecommendationItem } from './dashboard.types';
import { transformTrendingResponse, transformRecommendationsResponse } from './dashboard.utils';

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTrending: builder.query<TrendingItem[], void>({
      query: () => '/dashboard/trending',
      transformResponse: (response: RawTrendingResponse) => {
        return transformTrendingResponse(response);
      },
      providesTags: ['Dashboard'],
    }),

    getRecommendations: builder.query<RecommendationItem[], void>({
      query: () => '/dashboard/recommendations',
      transformResponse: (response: RawRecommendationResponse) => {
        return transformRecommendationsResponse(response);
      },
      providesTags: ['Dashboard'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetTrendingQuery,
  useGetRecommendationsQuery,
} = dashboardApi;