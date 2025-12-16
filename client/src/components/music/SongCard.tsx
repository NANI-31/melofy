import type { Song } from "./music.types";
import { usePlayer } from "@/hooks";
import { formatTime } from "@/utils/formatTime";

interface SongCardProps {
  song: Song;
  index?: number;
}

const SongCard = ({ song, index }: SongCardProps) => {
  const { play, currentSong, isPlaying, pause } = usePlayer();

  const isCurrent = currentSong?._id === song._id;

  const handlePlay = () => {
    if (isCurrent && isPlaying) {
      pause();
    } else {
      play(song);
    }
  };

  return (
    <div className="flex items-center gap-4 p-3 rounded hover:bg-primary/10 transition">
      {/* Index */}
      {index !== undefined && (
        <span className="w-6 text-xs text-gray-500">{index + 1}</span>
      )}

      {/* Cover */}
      <img
        src={song.coverImage}
        alt={song.title}
        className="w-12 h-12 rounded object-cover"
      />

      {/* Info */}
      <div className="flex-1">
        <p className="text-sm font-medium">{song.title}</p>
        <p className="text-xs text-gray-500">{song.artistName}</p>
      </div>

      {/* Duration */}
      <span className="text-xs text-gray-500">{formatTime(song.duration)}</span>

      {/* Play Button */}
      <button onClick={handlePlay} className="ml-4 text-primary text-lg">
        {isCurrent && isPlaying ? "⏸" : "▶"}
      </button>
    </div>
  );
};

export default SongCard;
