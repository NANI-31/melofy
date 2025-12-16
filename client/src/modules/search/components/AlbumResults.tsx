import { AlbumCard } from "@/components/music";
import { useAppSelector } from "@/app/hooks";

const AlbumResults = () => {
  const albums = useAppSelector((s) => s.search.results.albums);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {albums.map((album) => (
        <AlbumCard key={album._id} album={album} />
      ))}
    </div>
  );
};

export default AlbumResults;
