import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUser, updateUser, deleteUser } from "../api/users";
import { getCourses } from "../api/courses";
import { getErrorMessage } from "../api/errors";
import { useAuth } from "../context/AuthContext";
import AreYouSure from "../components/AreYouSure";
import type { Course } from "../types";
import "./page-styles/CourseForm.css";
import "./page-styles/UserForm.css";

type UserFormProps = {
  mode: string;
};

function UserForm({ mode }: UserFormProps) {
  const { id } = useParams();
  const userId = Number(id);
  const { user } = useAuth();
  const isMe = user?.id === userId;

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const [selectedCourseIds, setSelectedCourseIds] = useState<number[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(
    mode === "delete" && isMe === false
  );

    useEffect(() => {
    async function loadData() {
      try {
        const userData = await getUser(userId);
        const courseData = await getCourses();
        setUsername(userData.username);
        setEmail(userData.email);
        setRole(userData.role);
        setSelectedCourseIds(userData.courses);
        setAllCourses(courseData);
      } catch (err) {
        setLoadError(getErrorMessage(err));
      }
      setLoading(false);
    }
    loadData();
  }, [userId]);

  if (user?.role !== "admin") {
    return <p className="error-message">Only admins can manage users.</p>;
  }

  function toggleCourse(courseId: number) {
    if (selectedCourseIds.includes(courseId)) {
      setSelectedCourseIds(selectedCourseIds.filter((oneId) => oneId !== courseId));
    } else {
      setSelectedCourseIds([...selectedCourseIds, courseId]);
    }
  }

  async function handleSave() {
    if (username.trim() === "") {
      setError("Username is required.");
      return;
    }

    setSaving(true);
    setError("");
    setSaved(false);

    try {
      await updateUser(userId, username, email, role, selectedCourseIds);
      setSaved(true);
    } catch (err) {
      setError(getErrorMessage(err));
    }

    setSaving(false);
  }

  async function handleDelete() {
    setSaving(true);
    setError("");

    try {
      await deleteUser(userId);
      setDeleted(true);
    } catch (err) {
      setError(getErrorMessage(err));
    }

    setShowDeleteConfirm(false);
    setSaving(false);
  }

    if (loading) {
    return <p>Loading user...</p>;
  }

  if (loadError !== "") {
    return (
      <div>
        <p className="error-message">{loadError}</p>
        <Link to="/admin/users" className="view-link">
          Back to all users
        </Link>
      </div>
    );
  }

  if (deleted) {
    return (
      <div>
        <p>User deleted.</p>
        <Link to="/admin/users" className="view-link">
          Back to all users
        </Link>
      </div>
    );
  }

  return (
    <div className="user-form">
      <div className="course-form-header">
        <h3 className="section-title">Edit User</h3>
        <Link to="/admin/users" className="view-link">
          Back to all users
        </Link>
      </div>

      {error !== "" && <p className="error-message">{error}</p>}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSave();
        }}
      >
        <div className="form-field">
          <label className="form-label" htmlFor="username">Username</label>
          <input
            className="form-input"
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="email">Email</label>
          <input
            className="form-input"
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="role">Role</label>
          <select
            className="form-input"
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            disabled={isMe}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          {isMe && <p className="form-note">You can't change your own role.</p>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="courses-button">Courses</label>
          <button
            id="courses"
            type="button"
            className="dropdown-button"
            onClick={() => setCoursesOpen(!coursesOpen)}
          >
            {selectedCourseIds.length} enrolled {coursesOpen ? "▲" : "▼"}
          </button>

          {coursesOpen && (
            <div className="dropdown-list">
              {allCourses.length === 0 && <p className="form-note">No courses yet.</p>}
              {allCourses.map((course) => (
                <label className="dropdown-option" key={course.id}>
                  <input
                    type="checkbox"
                    checked={selectedCourseIds.includes(course.id)}
                    onChange={() => toggleCourse(course.id)}
                  />
                  {course.title}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="form-buttons">
          <Link to="/admin/users" className="cancel-link">
            Cancel
          </Link>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>

        {saved && <p className="saved-message">User saved.</p>}
      </form>

      {isMe === false && (
        <div className="delete-section">
          <button
            type="button"
            className="delete-button"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete user
          </button>
        </div>
      )}

      {isMe && (
        <p className="form-note">Admins cannot delete their own account.</p>
      )}

      {showDeleteConfirm && (
        <AreYouSure
          message={`Are you sure you want to delete ${username}? This cannot be undone.`}
          saving={saving}
          onYes={handleDelete}
          onNo={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
}

export default UserForm;
