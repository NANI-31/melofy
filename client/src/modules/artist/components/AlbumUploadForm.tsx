import { useState } from "react";
import Button from "@/components/common/Button";
import type { UploadAlbumPayload } from "../artist.types";

interface AlbumUploadFormProps {
  onSubmit: (data: UploadAlbumPayload) => void;
  loading: boolean;
}

const AlbumUploadForm = ({ onSubmit, loading }: AlbumUploadFormProps) => {
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !releaseDate || !coverImage) return;

    onSubmit({
      title,
      releaseDate,
      coverImage,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <h2 className="text-xl font-semibold">Upload New Album</h2>

      <input
        type="text"
        placeholder="Album title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
        required
      />

      <input
        type="date"
        value={releaseDate}
        onChange={(e) => setReleaseDate(e.target.value)}
        className="input"
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
        required
      />

      <Button loading={loading}>Upload Album</Button>
    </form>
  );
};

export default AlbumUploadForm;
