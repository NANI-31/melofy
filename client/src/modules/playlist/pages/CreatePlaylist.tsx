import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { createPlaylist } from "../playlist.slice";
import Button from "@/components/common/Button";

const CreatePlaylist = () => {
  const [name, setName] = useState("");
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((s) => s.playlist);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        dispatch(createPlaylist({ name }));
        setName("");
      }}
      className="max-w-md space-y-4"
    >
      <input
        className="input"
        placeholder="Playlist name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Button loading={loading}>Create Playlist</Button>
    </form>
  );
};

export default CreatePlaylist;
