import { SongList } from "@/components/music";
import { useAppSelector } from "@/app/hooks";

const SongResults = () => {
  const songs = useAppSelector((s) => s.search.results.songs);
  return <SongList songs={songs} />;
};

export default SongResults;
