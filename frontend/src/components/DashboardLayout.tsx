import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./comp-styles/DashboardLayout.css";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <Navbar />
      <main className="main-area">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;