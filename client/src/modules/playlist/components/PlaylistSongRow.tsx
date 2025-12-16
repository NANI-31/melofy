import type { Song } from "@/types/music.types";
import { formatTime } from "@/utils/formatTime";

interface Props {
  song: Song;
  onRemove: () => void;
}

const PlaylistSongRow = ({ song, onRemove }: Props) => {
  return (
    <div className="flex items-center gap-4 py-2 border-b">
      <img src={song.coverImage} className="w-10 h-10 rounded" />
      <div className="flex-1">
        <p className="text-sm font-medium">{song.title}</p>
        <p className="text-xs text-gray-500">{song.artistName}</p>
      </div>
      <span className="text-xs">{formatTime(song.duration)}</span>
      <button onClick={onRemove} className="text-red-500 text-xs">
        Remove
      </button>
    </div>
  );
};

export default PlaylistSongRow;
