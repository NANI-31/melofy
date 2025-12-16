import { usePlayer } from "@/hooks";

const PlayerBar = () => {
  const {
    currentSong,
    isPlaying,
    play,
    pause,
    next,
    previous,
    volume,
    setVolume,
    progress,
    seek,
  } = usePlayer();

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 border-t border-[var(--color-primary)] bg-[var(--color-background-cream)] px-6 flex items-center gap-6">
      {/* Song Info */}
      <div className="w-1/4">
        <p className="font-semibold text-sm">{currentSong.title}</p>
        <p className="text-xs text-gray-500">{currentSong.artistName}</p>
      </div>

      {/* Controls */}
      <div className="w-2/4 flex flex-col items-center gap-2">
        <div className="flex gap-6 text-xl">
          <button onClick={previous}>⏮</button>
          <button
            onClick={() => (isPlaying ? pause() : play(currentSong))}
            className="text-[var(--color-primary)]"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={next}>⏭</button>
        </div>

        <input
          type="range"
          value={progress}
          onChange={(e) => seek(Number(e.target.value))}
          className="w-full accent-[var(--color-primary)]"
        />
      </div>

      {/* Volume */}
      <div className="w-1/4 flex justify-end items-center gap-2">
        <span className="text-xs">🔊</span>
        <input
          type="range"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-24 accent-[var(--color-primary)]"
        />
      </div>
    </div>
  );
};

export default PlayerBar;
