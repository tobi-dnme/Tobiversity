import type { User } from "../types";
import ManageUserRow from "./ManageUserRow";

type ManageUserTableProps = {
  users: User[];
  currentUserId: number;
};

function ManageUserTable({ users, currentUserId }: ManageUserTableProps) {
  return (
    <table className="manage-table">
      <thead>
        <tr>
          <th className="table-heading">Username</th>
          <th className="table-heading">Email</th>
          <th className="table-heading">Role</th>
          <th className="table-heading">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((oneUser) => (
          <ManageUserRow
            key={oneUser.id}
            id={oneUser.id}
            username={oneUser.username}
            email={oneUser.email}
            role={oneUser.role}
            isMe={oneUser.id === currentUserId}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ManageUserTable;