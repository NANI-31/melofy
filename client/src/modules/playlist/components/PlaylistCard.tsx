import type { Playlist } from "../playlist.types";
import { Link } from "react-router-dom";

const PlaylistCard = ({ playlist }: { playlist: Playlist }) => {
  return (
    <Link
      to={`/playlists/${playlist._id}`}
      className="p-4 rounded border hover:bg-[var(--color-primary)]/10"
    >
      <p className="font-semibold">{playlist.name}</p>
      <p className="text-xs text-gray-500">{playlist.songs.length} songs</p>
    </Link>
  );
};

export default PlaylistCard;
