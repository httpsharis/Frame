import { baseApi } from '@/store/api/api';
import { RawSearchResponse, RawDetailsResponse, MediaSearchResult, MediaDetails } from './omdb.types';
import { transformSearchResponse, transformDetailsResponse } from './omdb.utils';

export const omdbApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    searchMedia: builder.query<MediaSearchResult[], { query: string; page?: number }>({
      query: ({ query, page = 1 }) => `/omdb/search?q=${encodeURIComponent(query)}&page=${page}`,
      transformResponse: (response: RawSearchResponse) => {
        return transformSearchResponse(response);
      },
    }),

    getMediaDetails: builder.query<MediaDetails, string>({
      query: (id) => `/omdb/details/${id}`,
      transformResponse: (response: RawDetailsResponse) => {
        return transformDetailsResponse(response);
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useSearchMediaQuery,
  useGetMediaDetailsQuery,
} = omdbApi;