import Modal from "@/components/common/Modal";
import type { Playlist } from "../playlist.types";

interface Props {
  open: boolean;
  playlists: Playlist[];
  onSelect: (playlistId: string) => void;
  onClose: () => void;
}

const AddToPlaylistModal = ({ open, playlists, onSelect, onClose }: Props) => {
  return (
    <Modal open={open} onClose={onClose} title="Add to Playlist">
      <div className="space-y-2">
        {playlists.map((p) => (
          <button
            key={p._id}
            onClick={() => onSelect(p._id)}
            className="block w-full text-left p-2 hover:bg-gray-100 rounded"
          >
            {p.name}
          </button>
        ))}
      </div>
    </Modal>
  );
};

export default AddToPlaylistModal;
