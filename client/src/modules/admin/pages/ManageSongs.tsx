import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchAdminSongs, deleteAdminSong } from "../admin.slice";
import SongRow from "../components/SongRow";

const ManageSongs = () => {
  const dispatch = useAppDispatch();
  const { songs } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAdminSongs());
  }, []);

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b">
          <th>Title</th>
          <th>Artist</th>
          <th>Plays</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {songs.map((song) => (
          <SongRow
            key={song._id}
            song={song}
            onDelete={() => dispatch(deleteAdminSong(song._id))}
          />
        ))}
      </tbody>
    </table>
  );
};

export default ManageSongs;
