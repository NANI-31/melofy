import type { Song } from "@/types/music.types";
import { formatTime } from "@/utils/formatTime";

interface Props {
  song: Song;
}

const HistoryRow = ({ song }: Props) => {
  return (
    <div className="flex items-center gap-4 border-b py-2">
      <img src={song.coverImage} className="w-12 h-12 rounded" />
      <div className="flex-1">
        <p className="text-sm font-medium">{song.title}</p>
        <p className="text-xs text-gray-500">{song.artistName}</p>
      </div>
      <span className="text-xs text-gray-500">{formatTime(song.duration)}</span>
    </div>
  );
};

export default HistoryRow;
