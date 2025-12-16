import { useState } from "react";
import Button from "@/components/common/Button";
import type { UploadSongPayload } from "../artist.types";

interface Props {
  onSubmit: (data: UploadSongPayload) => void;
  loading: boolean;
}

const SongUploadForm = ({ onSubmit, loading }: Props) => {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioFile || !coverImage) return;

    onSubmit({ title, genre, audioFile, coverImage });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <input
        placeholder="Song title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
      />

      <input
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="input"
      />

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
      />

      <Button loading={loading}>Upload Song</Button>
    </form>
  );
};

export default SongUploadForm;
