import { ArtistCard } from "@/components/music";
import { useAppSelector } from "@/app/hooks";

const ArtistResults = () => {
  const artists = useAppSelector((s) => s.search.results.artists);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {artists.map((artist) => (
        <ArtistCard key={artist._id} artist={artist} />
      ))}
    </div>
  );
};

export default ArtistResults;
