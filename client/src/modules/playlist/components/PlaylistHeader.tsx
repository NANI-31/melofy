import type { Playlist } from "../playlist.types";
import { usePlayer } from "@/hooks";

const PlaylistHeader = ({ playlist }: { playlist: Playlist }) => {
  const { setQueue, play } = usePlayer();

  const playAll = () => {
    setQueue(playlist.songs);
    play(playlist.songs[0]);
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold">{playlist.name}</h2>
      <button
        onClick={playAll}
        className="bg-[var(--color-primary)] text-white px-4 py-2 rounded"
      >
        ▶ Play
      </button>
    </div>
  );
};

export default PlaylistHeader;
