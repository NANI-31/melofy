import type { Song } from "@/types/music.types";
import { store } from "@/app/store";
import {
  setPlaying,
  setPaused,
  setProgress,
  setDuration,
  playNext,
} from "./player.slice";
import { musicApi } from "@/services/music.api";

class PlayerEngine {
  private audio: HTMLAudioElement;

  constructor() {
    this.audio = new Audio();
    this.audio.preload = "metadata";

    /* ===== AUDIO EVENTS ===== */
    this.audio.addEventListener("timeupdate", () => {
      store.dispatch(setProgress(this.audio.currentTime));
    });

    this.audio.addEventListener("loadedmetadata", () => {
      store.dispatch(setDuration(this.audio.duration));
    });

    this.audio.addEventListener("ended", () => {
      store.dispatch(playNext());
    });
  }

  load(song: Song) {
    this.audio.src = musicApi.streamSongUrl(song._id);
    this.audio.load();
  }

  play() {
    this.audio.play();
    store.dispatch(setPlaying());
  }

  pause() {
    this.audio.pause();
    store.dispatch(setPaused());
  }

  seek(time: number) {
    this.audio.currentTime = time;
  }

  setVolume(volume: number) {
    this.audio.volume = volume / 100;
  }
}

export const playerEngine = new PlayerEngine();
