import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  playSong,
  pauseSong,
  resumeSong,
  setQueue,
  playNext,
  playPrevious,
  setVolume,
  seekTo,
  toggleShuffle,
  setRepeat,
} from "@/modules/player/player.slice";
import type { Song } from "@/types/music.types";
import type { RepeatMode } from "@/modules/player/player.types";

export const usePlayer = () => {
  const dispatch = useAppDispatch();
  const player = useAppSelector((state) => state.player);

  return {
    ...player,

    play: (song: Song) => dispatch(playSong(song)),

    pause: () => dispatch(pauseSong()),

    resume: () => dispatch(resumeSong()),

    setQueue: (songs: Song[]) => dispatch(setQueue(songs)),

    next: () => dispatch(playNext()),

    previous: () => dispatch(playPrevious()),

    setVolume: (value: number) => dispatch(setVolume(value)),

    seek: (time: number) => dispatch(seekTo(time)),

    toggleShuffle: () => dispatch(toggleShuffle()),

    setRepeat: (mode: RepeatMode) => dispatch(setRepeat(mode)),
  };
};
