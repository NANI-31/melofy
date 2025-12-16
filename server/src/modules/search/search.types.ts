export type SearchType = "song" | "artist" | "playlist" | "all";

export interface SearchQuery {
  q: string;
  type?: SearchType;
  genre?: string;
  artistId?: string;
  page?: number;
  limit?: number;
}

export interface SearchResult<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
}
