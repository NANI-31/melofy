import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { uploadArtistAlbum } from "../artist.slice";
import AlbumUploadForm from "../components/AlbumUploadForm";

const UploadAlbum = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((s) => s.artist);

  return (
    <AlbumUploadForm
      loading={loading}
      onSubmit={(data) => dispatch(uploadArtistAlbum(data))}
    />
  );
};

export default UploadAlbum;
