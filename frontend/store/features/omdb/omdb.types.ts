// store/features/omdb/omdb.types.ts

// Raw shapes - exactly what Express sends
export interface RawSearchItem {
  imdbID: string;
  Title: string;
  Type: string;
  Poster: string;
  Year: string;
}

export interface RawSearchResponse {
  status: string;
  data: RawSearchItem[];
}

export interface RawDetailsItem {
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

export interface RawDetailsResponse {
  status: string;
  data: RawDetailsItem;
}

// Domain shapes - what the frontend uses
export type MediaType = 'movie' | 'tv';

export interface MediaSearchResult {
  id: string;
  title: string;
  type: MediaType;
  imageUrl: string;
  releaseYear: string;
}

export interface MediaDetails {
  id: string;
  title: string;
  type: MediaType;
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  rating: number;
  releaseYear: string;
  runtime: string;
  genres: string[];
  director: string;
  cast: string[];
}