import SongCard from "./SongCard";
import type { Song } from "./music.types";

interface SongListProps {
  songs: Song[];
}

const SongList = ({ songs }: SongListProps) => {
  if (!songs.length) {
    return (
      <p className="text-sm text-gray-500 text-center">No songs available</p>
    );
  }

  return (
    <div className="flex flex-col divide-y">
      {songs.map((song, index) => (
        <SongCard key={song._id} song={song} index={index} />
      ))}
    </div>
  );
};

export default SongList;
