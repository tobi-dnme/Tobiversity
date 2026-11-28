import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import AuthLayout from "./components/AuthLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MyCourses from "./pages/MyCourses";
import AllCourses from "./pages/AllCourses";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import PlaceHolder from "./pages/PlaceHolder";
import CourseForm from "./pages/CourseForm";

function App() {
  return (
    <main>
      <BrowserRouter> {/* From LogRocket Tutorial 'How to use React Router v7 in React apps' */}
        <AuthProvider>
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/my-courses" element={<MyCourses />} />
                <Route path="/courses" element={<AllCourses />} />
                <Route path="/courses/new" element={<CourseForm mode="new" />} />
                <Route path="/courses/:id/edit" element={<CourseForm mode="edit" />} />
                <Route path="/courses/:id/delete" element={<CourseForm mode="delete" />} />
                <Route path="/admin/users" element={<PlaceHolder title="Manage Users" />} />
                <Route path="/courses/:id" element={<CourseDetailsPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </main>
    
  );
}

export default App;