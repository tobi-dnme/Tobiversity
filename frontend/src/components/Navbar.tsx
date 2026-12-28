// Adapted from LogRocket's Guide to React Router Navigation by Aman Mittal
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./comp-styles/Navbar.css";

type NavType = {
  label: string,
  path: string
}

const studentLinks: NavType[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "My Courses", path: "/my-courses" },
  { label: "All Courses", path: "/courses" },
];
const studentDisplayOnly = ["Notifications", "Downloads", "Settings"];


const teacherLinks: NavType[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "My Courses", path: "/my-courses" },
  { label: "New Course", path: "/courses/new" },
  { label: "All Courses", path: "/courses" },
];
const teacherDisplayOnly = ["Notifications", "Settings"];


const adminLinks: NavType[] = [
  { label: "Manage Users", path: "/admin/users" },
  { label: "All Courses", path: "/courses" },
  { label: "New Course", path: "/courses/new" },
];
const adminDisplayOnly = ["Settings"];


function Navbar() {
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  let links = studentLinks;
  let displayOnly = studentDisplayOnly;

  if (user?.role === "teacher") {
    links = teacherLinks;
    displayOnly = teacherDisplayOnly;
  } else if (user?.role === "admin") {
    links = adminLinks;
    displayOnly = adminDisplayOnly;
  }

  return (
    <nav className="navbar" aria-label="Mobile">
      <div className="navbar-top">
        <Link to="/dashboard" className="navbar-logo">
          Tob!vers!ty
        </Link>
        <button
          type="button"
          className="hamburger-button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="navbar-menu">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className="sidebar-link sidebar-button"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          {displayOnly.map((label) => (
            <span key={label} className="sidebar-link display-only">
              {label}
            </span>
          ))}

          <button type="button" className="sidebar-link sidebar-button" onClick={signOut}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
