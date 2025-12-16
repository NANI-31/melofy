import type { Song } from "@/types/music.types";

export type RepeatMode = "off" | "one" | "all";

export interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  volume: number; // 0 - 100
  progress: number; // seconds
  duration: number; // seconds
  shuffle: boolean;
  repeat: RepeatMode;
}
