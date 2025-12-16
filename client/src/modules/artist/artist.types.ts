import type { Song } from "@/types/music.types";

export interface ArtistStats {
  totalSongs: number;
  totalStreams: number;
  totalFollowers: number;
}

export interface ArtistState {
  stats: ArtistStats | null;
  songs: Song[];
  loading: boolean;
  error: string | null;
}

export interface UploadSongPayload {
  title: string;
  genre: string;
  audioFile: File;
  coverImage: File;
}

export interface UploadAlbumPayload {
  title: string;
  coverImage: File;
  releaseDate: string;
}
