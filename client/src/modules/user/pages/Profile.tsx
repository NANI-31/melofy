import { useEffect, useState } from "react";
import { useUser } from "@/hooks/useUser";

const Profile = () => {
  const { profile, loadProfile, updateProfile, isLoading } = useUser();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState<File | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  useEffect(() => {
    if (profile) setName(profile.name);
  }, [profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, avatar: avatar || undefined });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl mb-4 font-bold">My Profile</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          type="file"
          onChange={(e) => setAvatar(e.target.files?.[0] || null)}
        />

        <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
