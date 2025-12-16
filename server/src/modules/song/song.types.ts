export interface UploadSongPayload {
  title: string;
  genre: string;
  duration: number;
}

export interface SongResponse {
  id: string;
  title: string;
  genre: string;
  duration: number;
  audioUrl: string;
  playCount: number;
}
