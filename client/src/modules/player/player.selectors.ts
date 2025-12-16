import type { RootState } from "@/app/store";

export const selectPlayer = (state: RootState) => state.player;

export const selectCurrentSong = (state: RootState) => state.player.currentSong;

export const selectIsPlaying = (state: RootState) => state.player.isPlaying;
