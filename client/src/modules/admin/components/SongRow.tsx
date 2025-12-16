import type { Song } from "@/types/music.types";
import Button from "@/components/common/Button";

interface SongRowProps {
  song: Song;
  onDelete: () => void;
}

const SongRow = ({ song, onDelete }: SongRowProps) => {
  return (
    <tr className="border-b">
      <td className="p-2">{song.title}</td>
      <td className="p-2">{song.artistName}</td>
      <td className="p-2">{song.playCount}</td>
      <td className="p-2">
        <Button variant="danger" onClick={onDelete}>
          Remove
        </Button>
      </td>
    </tr>
  );
};

export default SongRow;
