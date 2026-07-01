import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include", // Required for Next.js API Routes to receive cookies!
  }),
  tagTypes: ["Watchlist", "WatchlistStats", "Dashboard"], // Define all global cache tags here
  endpoints: () => ({}),   // Features will inject their endpoints here
});