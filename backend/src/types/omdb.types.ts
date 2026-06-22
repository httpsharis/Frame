// Represents a single media item returned in the OMDB search array
export interface OmdbSearchResultItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

// Represents the full JSON response from the OMDB search endpoint
export interface OmdbSearchResponse {
  Response: 'True' | 'False';
  Search?: OmdbSearchResultItem[];
  totalResults?: string;
  Error?: string;
}