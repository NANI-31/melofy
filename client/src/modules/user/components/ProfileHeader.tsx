import type { User } from "../user.types";

interface Props {
  user: User;
}

const ProfileHeader = ({ user }: Props) => {
  return (
    <div className="flex items-center gap-6">
      <img
        src={user.avatar || "/avatar.png"}
        alt={user.name}
        className="w-24 h-24 rounded-full object-cover"
      />
      <div>
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
