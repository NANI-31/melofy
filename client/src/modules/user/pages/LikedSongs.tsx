import { useEffect } from "react";
import { useUser } from "@/hooks/useUser";

const LikedSongs = () => {
  const { likedSongs, loadLikedSongs } = useUser();

  useEffect(() => {
    loadLikedSongs();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Liked Songs</h2>
      <ul className="space-y-2">
        {likedSongs.map((id) => (
          <li key={id} className="border p-2 rounded">
            Song ID: {id}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LikedSongs;
