import type { Song } from "../../components/music/music.types";

export type { Song };

export interface PlayerState {
  isPlaying: boolean;
  currentSong: Song | null;
  queue: Song[];
  volume: number;
  progress: number;
  duration: number;
}
