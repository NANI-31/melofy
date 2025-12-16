import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchPlaylistById, removeSongFromPlaylist } from "../playlist.slice";
import PlaylistHeader from "../components/PlaylistHeader";
import PlaylistSongRow from "../components/PlaylistSongRow";

const PlaylistDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentPlaylist } = useAppSelector((s) => s.playlist);

  useEffect(() => {
    if (id) dispatch(fetchPlaylistById(id));
  }, [id]);

  if (!currentPlaylist) return null;

  return (
    <div>
      <PlaylistHeader playlist={currentPlaylist} />

      {currentPlaylist.songs.map((song) => (
        <PlaylistSongRow
          key={song._id}
          song={song}
          onRemove={() =>
            dispatch(
              removeSongFromPlaylist({
                playlistId: currentPlaylist._id,
                songId: song._id,
              })
            )
          }
        />
      ))}
    </div>
  );
};

export default PlaylistDetails;
