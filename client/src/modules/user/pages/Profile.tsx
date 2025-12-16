import { useEffect } from "react";
import { useUser } from "@/hooks";
import ProfileHeader from "../components/ProfileHeader";
import ProfileForm from "../components/ProfileForm";

const Profile = () => {
  const { profile, loading, loadProfile, updateProfile } = useUser();

  useEffect(() => {
    loadProfile();
  }, []);

  if (!profile) return null;

  return (
    <div className="space-y-8">
      <ProfileHeader user={profile} />
      <ProfileForm user={profile} loading={loading} onSubmit={updateProfile} />
    </div>
  );
};

export default Profile;
