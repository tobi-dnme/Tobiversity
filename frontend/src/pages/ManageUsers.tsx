import { useEffect, useState } from "react";
import { getUsers } from "../api/users";
import { getErrorMessage } from "../api/errors";
import { useAuth } from "../context/AuthContext";
import ManageUserTable from "../components/ManageUserTable";
import type { User } from "../types";
import "./page-styles/ManageUsers.css";

function ManageUsers() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        setError(getErrorMessage(error));
      }
      setLoading(false);
    }
    loadUsers();
  }, []);

  if (user?.role !== "admin") {
    return <p className="error-message">Only admins can manage users.</p>;
  }

  function getVisibleUsers() {
    if (filter === "all") {
      return users;
    }
    return users.filter((oneUser) => oneUser.role === filter);
  }

  const visibleUsers = getVisibleUsers();

  return (
    <div>
      <div className="manage-users-header">
        <h1 className="section-title">Manage Users</h1>
      </div>

      <div className="user-filters">
        <button
          type="button"
          className={filter === "all" ? "user-filter user-filter-active" : "user-filter"}
          onClick={() => setFilter("all")}>
            All ({users.length})
        </button>

        <button
          type="button"
          className={filter === "student" ? "user-filter user-filter-active" : "user-filter"}
          onClick={() => setFilter("student")}>
            Students
        </button>

        <button
          type="button"
          className={filter === "teacher" ? "user-filter user-filter-active" : "user-filter"}
          onClick={() => setFilter("teacher")}>
            Teachers
        </button>

        <button
          type="button"
          className={filter === "admin" ? "user-filter user-filter-active" : "user-filter"}
          onClick={() => setFilter("admin")}>
           Admins
        </button>
      </div>

      {loading && <p>Loading users...</p>}
      {error !== "" && <p className="error-message">{error}</p>}

      {loading === false && error === "" && (
        <div>
          <ManageUserTable users={visibleUsers} currentUserId={user.id} />

          {visibleUsers.length === 0 && <p className="table-note">No users found.</p>}

        </div>
      )}
    </div>
  );
}

export default ManageUsers;
