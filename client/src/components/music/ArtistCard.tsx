import type { Artist } from "./music.types";
import { Link } from "react-router-dom";

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard = ({ artist }: ArtistCardProps) => {
  return (
    <Link
      to={`/artists/${artist._id}`}
      className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-[var(--color-primary)]/10 transition"
    >
      <img
        src={artist.avatar}
        alt={artist.name}
        className="w-24 h-24 rounded-full object-cover"
      />

      <div className="text-center">
        <p className="text-sm font-semibold">{artist.name}</p>
        <p className="text-xs text-gray-500">
          {artist.followers.toLocaleString()} followers
        </p>
      </div>
    </Link>
  );
};

export default ArtistCard;
