import { Link } from "react-router-dom";

type ManageUserRowProps = {
  id: number;
  username: string;
  email: string;
  role: string;
  isMe: boolean;
};

function ManageUserRow({ id, username, email, role, isMe }: ManageUserRowProps) {
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <tr>
      <td className="table-cell">{username}</td>
      <td className="table-cell">{email === "" ? "No email" : email}</td>
      <td className="table-cell">
        <span className="role-pill">{roleLabel}</span>
      </td>
      <td className="table-cell">
        <Link to={`/admin/users/${id}/edit`} className="row-button">
          Edit
        </Link>
        {isMe === false && (
          <Link to={`/admin/users/${id}/delete`} className="row-button">
            Delete
          </Link>
        )}
      </td>
    </tr>
  );
}

export default ManageUserRow;