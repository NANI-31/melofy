import { useAppDispatch, useAppSelector } from "@/app/index";
import {
  playSong,
  pauseSong,
  setQueue,
  nextSong,
  previousSong,
  setVolume,
  seekTo,
} from "@/modules/player/player.slice";
import { Song } from "@/modules/player/player.types";

export const usePlayer = () => {
  const dispatch = useAppDispatch();
  const player = useAppSelector((state) => state.player);

  return {
    ...player,

    play: (song: Song) => dispatch(playSong(song)),

    pause: () => dispatch(pauseSong()),

    setQueue: (songs: Song[]) => dispatch(setQueue(songs)),

    next: () => dispatch(nextSong()),

    previous: () => dispatch(previousSong()),

    setVolume: (value: number) => dispatch(setVolume(value)),

    seek: (time: number) => dispatch(seekTo(time)),
  };
};
