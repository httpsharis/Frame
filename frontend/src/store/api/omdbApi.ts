import { api as baseApi } from "../api";

export interface SearchResult {
  id: string;
  title: string;
  type: "movie" | "tv" | "series";
  imageUrl: string;
  releaseYear?: string;
}

export interface MediaTitle {
  id: string;
  title: string;
  type: "movie" | "series";
  status: "plan_to_watch" | "watching" | "watched" | "dropped";
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  rating: number;
  releaseYear: string;
  runtime: string;
  genres: string[];
  director?: string;
  cast: string[];
  currentSeason?: number;
  currentEpisode?: number;
}

// 1. Strictly define the payload to match EXACTLY what your Express server is sending
interface SearchResponsePayload {
  status?: string;
  data?: Array<{
    imdbID: string;
    Title: string;
    Type: string;
    Poster: string;
    Year: string;
  }>;
  // Keep our old fallbacks just in case the backend changes
  results?: SearchResult[];
  Search?: Array<{
    imdbID: string;
    Title: string;
    Type: string;
    Poster: string;
    Year: string;
  }>;
}

// 1. Define the raw OMDB uppercase shape
export interface RawOMDBDetails {
  imdbID: string;
  Title: string;
  Type: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Year: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
}

// 2. Define the payload union (could be raw OMDB, or already formatted)
type DetailsResponsePayload =
  | { status?: string; data: RawOMDBDetails | MediaTitle }
  | RawOMDBDetails
  | MediaTitle;

export const omdbApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    searchMedia: builder.query<SearchResult[], string>({
      query: (searchTerm) => `/omdb/search?q=${encodeURIComponent(searchTerm)}`,
      transformResponse: (response: SearchResponsePayload | undefined) => {
        if (!response) return [];

        // 2. THIS IS THE FIX: Look for response.data and map the uppercase OMDB keys
        if (response.data && response.data.length > 0) {
          return response.data.map((item) => ({
            id: item.imdbID,
            title: item.Title,
            type: item.Type === "series" ? "tv" : "movie",
            imageUrl:
              item.Poster === "N/A" || !item.Poster
                ? "/placeholder-poster.png"
                : item.Poster,
            releaseYear: item.Year,
          }));
        }

        // Fallback A: If the backend sends formatted results
        if (response.results && response.results.length > 0) {
          return response.results.map((item: SearchResult) => ({
            ...item,
            imageUrl:
              item.imageUrl === "N/A" || !item.imageUrl
                ? "/placeholder-poster.png"
                : item.imageUrl,
          }));
        }

        // Fallback B: If the backend sends raw OMDB Search array
        if (response.Search && response.Search.length > 0) {
          return response.Search.map((item) => ({
            id: item.imdbID,
            title: item.Title,
            type: item.Type === "series" ? "tv" : "movie",
            imageUrl:
              item.Poster === "N/A" || !item.Poster
                ? "/placeholder-poster.png"
                : item.Poster,
            releaseYear: item.Year,
          }));
        }

        return [];
      },
    }),

    // Define a loose type just for the transformation step so we don't use 'any'
    getMediaDetails: builder.query<MediaTitle, string>({
      query: (id) => `/omdb/details/${id}`,
      transformResponse: (response: Record<string, unknown> | undefined) => {
        // 1. Log the absolute truth to the browser console
        console.log("DETAILS RAW RESPONSE:", response);

        if (!response) {
          throw new Error("No response received");
        }

        // 2. Safely unwrap 'data' if it's nested (like the search endpoint was)
        const raw = ("data" in response ? response.data : response) as Record<
          string,
          unknown
        >;

        // 3. Force-map everything using safe fallbacks for BOTH uppercase and lowercase keys
        return {
          id: (raw.id as string) || (raw.imdbID as string) || "unknown-id",
          title:
            (raw.title as string) || (raw.Title as string) || "Unknown Title",
          type:
            (raw.type as "movie" | "series") ||
            (raw.Type === "series" ? "series" : "movie") ||
            "movie",
          status: (raw.status as "plan_to_watch") || "plan_to_watch",
          synopsis:
            (raw.synopsis as string) ||
            (raw.Plot as string) ||
            "No synopsis available.",

          posterUrl:
            (raw.posterUrl && raw.posterUrl !== "N/A"
              ? (raw.posterUrl as string)
              : null) ||
            (raw.Poster && raw.Poster !== "N/A"
              ? (raw.Poster as string)
              : "/placeholder-poster.png"),

          backdropUrl:
            (raw.backdropUrl && raw.backdropUrl !== "N/A"
              ? (raw.backdropUrl as string)
              : null) ||
            (raw.Poster && raw.Poster !== "N/A"
              ? (raw.Poster as string)
              : "/placeholder-poster.png"),

          rating:
            (raw.rating as number) ||
            (raw.imdbRating && raw.imdbRating !== "N/A"
              ? parseFloat(raw.imdbRating as string)
              : 0),
          releaseYear:
            (raw.releaseYear as string) ||
            (raw.Year as string) ||
            "Unknown Year",
          runtime:
            (raw.runtime as string) ||
            (raw.Runtime as string) ||
            "Unknown Runtime",

          // Arrays need strict handling in case they come back as comma-separated strings
          genres: Array.isArray(raw.genres)
            ? raw.genres
            : typeof raw.Genre === "string" && raw.Genre !== "N/A"
              ? raw.Genre.split(", ")
              : [],

          director:
            (raw.director as string) || (raw.Director as string) || "N/A",

          cast: Array.isArray(raw.cast)
            ? raw.cast
            : typeof raw.Actors === "string" && raw.Actors !== "N/A"
              ? raw.Actors.split(", ")
              : [],
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useSearchMediaQuery, useGetMediaDetailsQuery } = omdbApi;
