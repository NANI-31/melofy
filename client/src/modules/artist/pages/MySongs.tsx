import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchArtistSongs } from "../artist.slice";
import ArtistSongRow from "../components/ArtistSongRow";

const MySongs = () => {
  const dispatch = useAppDispatch();
  const { songs } = useAppSelector((s) => s.artist);

  useEffect(() => {
    dispatch(fetchArtistSongs());
  }, []);

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b">
          <th>Title</th>
          <th>Genre</th>
          <th>Duration</th>
          <th>Plays</th>
        </tr>
      </thead>
      <tbody>
        {songs.map((song) => (
          <ArtistSongRow key={song._id} song={song} />
        ))}
      </tbody>
    </table>
  );
};

export default MySongs;
