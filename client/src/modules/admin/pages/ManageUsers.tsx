import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchAdminUsers, blockAdminUser } from "../admin.slice";
import UserRow from "../components/UserRow";

const ManageUsers = () => {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAdminUsers());
  }, []);

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b">
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <UserRow
            key={u._id}
            user={u}
            onBlock={() => dispatch(blockAdminUser(u._id))}
          />
        ))}
      </tbody>
    </table>
  );
};

export default ManageUsers;
