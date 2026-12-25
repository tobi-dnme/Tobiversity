import { useAuth } from "../context/AuthContext";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import ManageUsers from "./ManageUsers";

function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  if (user.role === "admin") {
    return <ManageUsers />;
  } else if (user.role === "teacher") {
    return <TeacherDashboard />;
  } else {
    return <StudentDashboard />;
  }
}

export default DashboardPage;