import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlayerState, RepeatMode } from "./player.types";
import type { Song } from "@/types/music.types";
import { playerEngine } from "./player.engine";
import { AUDIO } from "@/utils/constants";

const initialState: PlayerState = {
  currentSong: null,
  queue: [],
  isPlaying: false,
  volume: AUDIO.DEFAULT_VOLUME,
  progress: 0,
  duration: 0,
  shuffle: false,
  repeat: "off",
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    /* ===== CORE ===== */

    playSong(state, action: PayloadAction<Song>) {
      state.currentSong = action.payload;
      state.isPlaying = true;
      state.progress = 0;

      playerEngine.load(action.payload);
      playerEngine.play();
      playerEngine.setVolume(state.volume);
    },

    pauseSong(state) {
      state.isPlaying = false;
      playerEngine.pause();
    },

    resumeSong(state) {
      state.isPlaying = true;
      playerEngine.play();
    },

    /* ===== QUEUE ===== */

    setQueue(state, action: PayloadAction<Song[]>) {
      state.queue = action.payload;
    },

    playNext(state) {
      if (!state.currentSong || !state.queue.length) return;

      const index = state.queue.findIndex(
        (s) => s._id === state.currentSong?._id
      );

      let nextIndex = index + 1;

      if (nextIndex >= state.queue.length) {
        if (state.repeat === "all") {
          nextIndex = 0;
        } else {
          state.isPlaying = false;
          return;
        }
      }

      state.currentSong = state.queue[nextIndex];
      playerEngine.load(state.currentSong);
      playerEngine.play();
    },

    playPrevious(state) {
      if (!state.currentSong || !state.queue.length) return;

      const index = state.queue.findIndex(
        (s) => s._id === state.currentSong?._id
      );

      const prevIndex = index > 0 ? index - 1 : 0;
      state.currentSong = state.queue[prevIndex];

      playerEngine.load(state.currentSong);
      playerEngine.play();
    },

    /* ===== CONTROLS ===== */

    seekTo(state, action: PayloadAction<number>) {
      state.progress = action.payload;
      playerEngine.seek(action.payload);
    },

    setVolume(state, action: PayloadAction<number>) {
      state.volume = action.payload;
      playerEngine.setVolume(action.payload);
    },

    toggleShuffle(state) {
      state.shuffle = !state.shuffle;
    },

    setRepeat(state, action: PayloadAction<RepeatMode>) {
      state.repeat = action.payload;
    },

    /* ===== ENGINE CALLBACKS ===== */

    setProgress(state, action: PayloadAction<number>) {
      state.progress = action.payload;
    },

    setDuration(state, action: PayloadAction<number>) {
      state.duration = action.payload;
    },

    setPlaying(state) {
      state.isPlaying = true;
    },

    setPaused(state) {
      state.isPlaying = false;
    },
  },
});

export const {
  playSong,
  pauseSong,
  resumeSong,
  setQueue,
  playNext,
  playPrevious,
  seekTo,
  setVolume,
  toggleShuffle,
  setRepeat,
  setProgress,
  setDuration,
  setPlaying,
  setPaused,
} = playerSlice.actions;

export default playerSlice.reducer;
