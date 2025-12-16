import type { User } from "@/types/user.types";
import Button from "@/components/common/Button";

interface UserRowProps {
  user: User;
  onBlock: () => void;
}

const UserRow = ({ user, onBlock }: UserRowProps) => {
  return (
    <tr className="border-b">
      <td className="p-2">{user.name}</td>
      <td className="p-2">{user.email}</td>
      <td className="p-2 capitalize">{user.role}</td>
      <td className="p-2">
        <Button variant="danger" onClick={onBlock}>
          Block
        </Button>
      </td>
    </tr>
  );
};

export default UserRow;
