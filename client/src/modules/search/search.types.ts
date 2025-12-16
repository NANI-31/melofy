import type { Song, Album, Artist } from "@/types/music.types";

export type SearchTab = "songs" | "artists" | "albums";

export interface SearchResults {
  songs: Song[];
  artists: Artist[];
  albums: Album[];
}

export interface SearchState {
  query: string;
  activeTab: SearchTab;
  results: SearchResults;
  loading: boolean;
  error: string | null;
}
