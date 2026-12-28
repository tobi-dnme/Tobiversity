import { Outlet } from "react-router-dom";
import "./comp-styles/AuthLayout.css";

function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className="auth-logo">Tob!vers!ty</div>
        <br></br>
        <div className="auth-image"></div>
        <br></br>
        <p>Your courses, all in one place.</p>
      </div>
      <main className="auth-right">
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
