import { useEffect } from "react";
import { useUser } from "@/hooks";
import { SongList } from "@/components/music";

const LikedSongs = () => {
  const { likedSongs, loadLikedSongs } = useUser();

  useEffect(() => {
    loadLikedSongs();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Liked Songs</h2>
      <SongList songs={likedSongs} />
    </div>
  );
};

export default LikedSongs;
