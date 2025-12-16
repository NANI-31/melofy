import { useState } from "react";
import Button from "@/components/common/Button";
import type { UpdateProfilePayload, User } from "../user.types";

interface Props {
  user: User;
  loading: boolean;
  onSubmit: (data: UpdateProfilePayload) => void;
}

const ProfileForm = ({ user, loading, onSubmit }: Props) => {
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState<File | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ name, avatar: avatar || undefined });
      }}
      className="space-y-4 max-w-md"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setAvatar(e.target.files?.[0] || null)}
      />

      <Button loading={loading}>Update Profile</Button>
    </form>
  );
};

export default ProfileForm;
