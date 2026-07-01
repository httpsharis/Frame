// store/features/watchlist/watchlist.api.ts

import { baseApi } from "@/store/api/api";
import {
  RawWatchlistResponse,
  RawWatchlistStatsResponse,
  WatchlistItem,
  WatchlistStats,
  AddWatchlistPayload,
  UpdateWatchlistPayload,
} from "./watchlist.types";
import {
  transformWatchlistResponse,
  transformWatchlistStats,
  getWatchlistTags,
} from "./watchlist.utils";

export const watchlistApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getWatchlist: builder.query<WatchlistItem[], void>({
      query: () => "/watchlist",
      transformResponse: (response: RawWatchlistResponse) => {
        return transformWatchlistResponse(response.data);
      },
      providesTags: (result) => getWatchlistTags(result),
    }),

    getWatchlistStats: builder.query<WatchlistStats, void>({
      query: () => "/watchlist/stats",
      transformResponse: (response: RawWatchlistStatsResponse) => {
        return transformWatchlistStats(response.data);
      },
      providesTags: [{ type: "WatchlistStats", id: "STATS" }],
    }),

    addToWatchlist: builder.mutation<WatchlistItem, AddWatchlistPayload>({
      query: (payload) => ({
        url: "/watchlist",
        method: "POST",
        // 🚨 MAP FRONTEND FIELDS TO BACKEND FIELDS HERE
        body: {
          media_id: payload.id, // Maps UI 'id' to DB 'media_id'
          title: payload.title,
          media_type: payload.type, // Maps UI 'type' to DB 'media_type'
          poster_url: payload.poster, // Maps UI 'poster' to DB 'poster_url'
          status: payload.status || "plan_to_watch",
        },
      }),
      invalidatesTags: [
        { type: "Watchlist", id: "LIST" },
        { type: "WatchlistStats", id: "STATS" },
      ],
    }),

    updateWatchlistItem: builder.mutation<
      WatchlistItem,
      { id: string } & UpdateWatchlistPayload
    >({
      query: ({ id, ...payload }) => ({
        url: `/watchlist/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Watchlist", id },
        { type: "Watchlist", id: "LIST" },
        { type: "WatchlistStats", id: "STATS" },
      ],
    }),

    removeFromWatchlist: builder.mutation<void, string>({
      query: (id) => ({
        url: `/watchlist/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Watchlist", id },
        { type: "Watchlist", id: "LIST" },
        { type: "WatchlistStats", id: "STATS" },
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetWatchlistQuery,
  useGetWatchlistStatsQuery,
  useAddToWatchlistMutation,
  useUpdateWatchlistItemMutation,
  useRemoveFromWatchlistMutation,
} = watchlistApi;
