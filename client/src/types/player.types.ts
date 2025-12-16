import { type Song } from "./music.types";

export interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  volume: number; // 0 - 100
  progress: number; // seconds
  duration: number; // seconds
  shuffle: boolean;
  repeat: "off" | "one" | "all";
}
