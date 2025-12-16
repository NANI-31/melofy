import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchPlaylists } from "../playlist.slice";
import PlaylistCard from "../components/PlaylistCard";

const Playlists = () => {
  const dispatch = useAppDispatch();
  const { playlists } = useAppSelector((s) => s.playlist);

  useEffect(() => {
    dispatch(fetchPlaylists());
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {playlists.map((p) => (
        <PlaylistCard key={p._id} playlist={p} />
      ))}
    </div>
  );
};

export default Playlists;
