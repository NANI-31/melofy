import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { uploadArtistSong } from "../artist.slice";
import SongUploadForm from "../components/SongUploadForm";

const UploadSong = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((s) => s.artist);

  return (
    <SongUploadForm
      loading={loading}
      onSubmit={(data) => dispatch(uploadArtistSong(data))}
    />
  );
};

export default UploadSong;
