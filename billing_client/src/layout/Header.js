import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { clearSession } from "../Redux/Slice";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/add-user": "Add New User",
  "/attendance": "Attendance Management",
};

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const title = pageTitles[location.pathname] || "Employee Management";
  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    dispatch(clearSession());
    navigate("/login");
  };

  return (
    <header className="header-bar">
      <div>
        <span className="eyebrow">
          {isAdmin ? "Admin Panel" : "Employee Portal"}
        </span>
        <h2>{title}</h2>
      </div>

      <div className="header-bar__actions">
        <div className="profile-pill">
          <div className="profile-pill__avatar">
            {user?.name?.slice(0, 1) || "U"}
          </div>
          <div>
            <strong>{user?.name || "User"}</strong>
            <p>{user?.roleLabel || "Employee"}</p>
          </div>
        </div>

        <button type="button" className="button button--ghost" onClick={handleLogout}>
          Sign out
        </button>
      </div>
    </header>
  );
};

export default Header;
