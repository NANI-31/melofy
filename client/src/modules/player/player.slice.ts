import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlayerState, Song } from "./player.types";

const initialState: PlayerState = {
  isPlaying: false,
  currentSong: null,
  queue: [],
  volume: 50,
  progress: 0,
  duration: 0,
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    playSong: (state, action: PayloadAction<Song>) => {
      state.isPlaying = true;
      state.currentSong = action.payload;
    },
    pauseSong: (state) => {
      state.isPlaying = false;
    },
    resumeSong: (state) => {
      state.isPlaying = true;
    },
    setQueue: (state, action: PayloadAction<Song[]>) => {
      state.queue = action.payload;
    },
    nextSong: (state) => {
      // Logic for next song (simplified)
      const currentIndex = state.queue.findIndex(
        (s) => s._id === state.currentSong?._id
      );
      if (currentIndex !== -1 && currentIndex < state.queue.length - 1) {
        state.currentSong = state.queue[currentIndex + 1];
      }
    },
    previousSong: (state) => {
      // Logic for previous song (simplified)
      const currentIndex = state.queue.findIndex(
        (s) => s._id === state.currentSong?._id
      );
      if (currentIndex > 0) {
        state.currentSong = state.queue[currentIndex - 1];
      }
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
    seekTo: (state, action: PayloadAction<number>) => {
      state.progress = action.payload;
    },
    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload;
    },
  },
});

export const {
  playSong,
  pauseSong,
  resumeSong,
  setQueue,
  nextSong,
  previousSong,
  setVolume,
  seekTo,
  setDuration,
} = playerSlice.actions;

export default playerSlice.reducer;
