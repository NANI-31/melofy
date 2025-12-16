import type { Song } from "@/types/music.types";
import { formatTime } from "@/utils/formatTime";

interface Props {
  song: Song;
}

const ArtistSongRow = ({ song }: Props) => {
  return (
    <tr className="border-b">
      <td className="p-2">{song.title}</td>
      <td className="p-2">{song.genre}</td>
      <td className="p-2">{formatTime(song.duration)}</td>
      <td className="p-2">{song.playCount}</td>
    </tr>
  );
};

export default ArtistSongRow;
