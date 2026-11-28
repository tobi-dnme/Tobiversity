import "./page-styles/CourseForm.css";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import AreYouSure from "../components/AreYouSure";
import { useAuth } from "../context/AuthContext";
import { getCourse, createCourse, editCourse, deleteCourse } from "../api/courses";
import { getUsers } from "../api/users";
import { getErrorMessage } from "../api/errors";
import type { Course, User } from "../types";

type CourseFormProps = {
  mode: string;
};

function CourseForm({ mode }: CourseFormProps) {
  const { user } = useAuth();
  const { id } = useParams();

  const isEditing = mode !== "new";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [teachers, setTeachers] = useState<User[]>([]);
  const [course, setCourse] = useState<Course | null>(null);
  const [savedCourse, setSavedCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(mode === "delete");
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    if (user?.role !== "admin") return;

    async function loadTeachers() {
      try {
        const users = await getUsers();
        setTeachers(users.filter((user) => user.role === "teacher"));
      } catch (error) {
        setError(getErrorMessage(error));
      }
    }

    loadTeachers();
  }, [user?.role]);

  useEffect(() => {
    if (!id) return;

    const courseId = Number(id);

    async function loadCourse() {
      try {
        const courseData = await getCourse(courseId);
        setCourse(courseData);
        setTitle(courseData.title);
        setDescription(courseData.description);

        if (courseData.teacher !== null) {
          setTeacherId(String(courseData.teacher));
        }
      } catch (error) {
        setError(getErrorMessage(error));
      }
      setLoading(false);
    }

    loadCourse();
  }, [id]);

  const isAdmin = user?.role === "admin";
  const isTeacher = user?.role === "teacher";

  if (!isAdmin && !isTeacher) {
    return <p>You do not have permission to manage courses.</p>;
  }

  if (loading) {
    return <p>Loading course...</p>;
  }

  if (isEditing && !course) {
    return <p className="error-message">{error || "Course not found."}</p>;
  }

  if (isEditing && course && isTeacher && course.teacher !== user?.id) {
    return <p>You can only edit your own courses.</p>;
  }

  if (deleted) {
    return (
      <div>
        <p className="success-message">Course deleted.</p>
        <Link to="/courses">Back to All Courses</Link>
      </div>
    );
  }

  async function handleSave() {
    setError("");
    setSavedCourse(null);

    if (title.trim() === "") {
      setError("Please enter a course title.");
      return;
    }

    if (description.trim() === "") {
      setError("Please enter a description.");
      return;
    }

    if (isAdmin && teacherId === "") {
      setError("Please choose a teacher.");
      return;
    }

    setSaving(true);

    try {
      let ownerId: number | null = null;
      if (isAdmin) {
        ownerId = Number(teacherId);
      }

      if (isEditing && course) {
        const updated = await editCourse(
          course.id,
          title.trim(),
          description.trim(),
          ownerId
        );
        setCourse(updated);
        setSavedCourse(updated);
      } else {
        const newCourse = await createCourse(
          title.trim(),
          description.trim(),
          ownerId
        );
        setSavedCourse(newCourse);
        setTitle("");
        setDescription("");
        setTeacherId("");
      }
    } catch (error) {
      setError(getErrorMessage(error));
    }

    setSaving(false);
  }

  async function handleDelete() {
    if (!course) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      await deleteCourse(course.id);
      setDeleted(true);
    } catch (error) {
      setError(getErrorMessage(error));
    }

    setSaving(false);
    setShowDeleteConfirm(false);
  }

  function TextLimit(text: string, limit: number) {
  if (text.length > limit) {
    return text.slice(0, limit).trim() + "...";
  } else {
    return text;
  }
}

  let pageTitle = "New Course";
  let saveText = "Save Course";
  let savedText = "Course saved!";
  let cancelPath = "/courses";

  if (isEditing && course) {
    pageTitle = "Edit Course";
    saveText = "Save Changes";
    savedText = "Changes saved!";
    cancelPath = "/courses/" + course.id;
  }

  let previewTitle = "Course title appears here";
  if (title.trim() !== "") {
    previewTitle = TextLimit(title, 40);
  }

  let previewDescription = "Short description preview...";
  if (description.trim() !== "") {
    previewDescription = TextLimit(description, 90);
  }

  return (
    <div className="course-form-page">
      <div className="course-form-header">
        <h3>{pageTitle}</h3>
        <SearchBar />
      </div>

      <div className="course-form-columns">
        <div className="course-form-main">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
          >
            <label className="form-label" htmlFor="title">
              Course Title
            </label>
            <input
              className="form-input"
              id="title"
              type="text"
              placeholder="What's this course called?"
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="form-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="form-input form-textarea"
              id="description"
              placeholder="What will your students learn?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {isAdmin && (
              <div>
                <div className="teacher-row-header">
                  <label className="form-label" htmlFor="teacher">
                    Assign Teacher
                  </label>
                  <span className="admin-note">Admins only</span>
                </div>
                <select
                  className="form-input"
                  id="teacher"
                  value={teacherId}
                  onChange={(e) => setTeacherId(e.target.value)}
                >
                  <option value="">Select a teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.username}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {isTeacher && (
              <p className="form-note">
                Teachers are assigned automatically as the course owner.
              </p>
            )}

            {error && <p className="error-message">{error}</p>}
            {savedCourse && (
              <p className="success-message">
                {savedText}{":"}
                <Link to={"/courses/" + savedCourse.id}>
                  View {savedCourse.title}
                </Link>
              </p>
            )}

            <div className="form-buttons">
              <Link className="cancel-link" to={cancelPath}>
                Cancel
              </Link>
              <button className="primary-button" type="submit" disabled={saving}>
                {saving ? "Saving..." : saveText}
              </button>
            </div>
          </form>

          {isEditing && (
            <div className="delete-section">
              <button
                className="delete-button"
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
              >
                Delete course
              </button>
              <p className="form-note">Deleting a course cannot be undone.</p>
            </div>
          )}
        </div>

        <div className="course-form-side">
          <h3 className="preview-title">Live Preview</h3>
          <div className="all-course-card-image"></div>
          <h4 className="all-course-card-title">{previewTitle}</h4>
          <p className="all-course-card-description">{previewDescription}</p>
          <p className="preview-note">
            This is how your course will look in the course catalogue.
          </p>
        </div>
      </div>

      {showDeleteConfirm && course && (
        <AreYouSure
          message={"Are you sure you want to delete " + course.title + "?"}
          saving={saving}
          onYes={handleDelete}
          onNo={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
}

export default CourseForm;