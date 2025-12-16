import type { Album } from "./music.types";
import { Link } from "react-router-dom";

interface AlbumCardProps {
  album: Album;
}

const AlbumCard = ({ album }: AlbumCardProps) => {
  return (
    <Link
      to={`/albums/${album._id}`}
      className="rounded-lg overflow-hidden hover:shadow-lg transition"
    >
      <img
        src={album.coverImage}
        alt={album.title}
        className="w-full h-40 object-cover"
      />

      <div className="p-3">
        <p className="text-sm font-semibold">{album.title}</p>
        <p className="text-xs text-gray-500">{album.artistName}</p>
      </div>
    </Link>
  );
};

export default AlbumCard;
