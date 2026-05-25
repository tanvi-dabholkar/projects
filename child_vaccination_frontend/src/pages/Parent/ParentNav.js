import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

import LOGO from "../../assets/logo.png";

const ParentNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <nav className="navbar">
      <div className="brand">
        <img src={LOGO} alt="Toddler Vacc" />
      </div>

      <div className="nav-links">
        <button
          className={`menus ${isActive("/parent/add-child") ? "active" : ""}`}
          onClick={() => navigate("/parent/add-child")}
        >
          Add Child
        </button>

        <button
          className={`menus ${
            isActive("/parent/vaccination-history") ? "active" : ""
          }`}
          onClick={() => navigate("/parent/vaccination-history")}
        >
          Vaccination History
        </button>

        <button
          className={`menus ${isActive("/") ? "active" : ""}`}
          onClick={() => navigate("/")}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default ParentNav;
