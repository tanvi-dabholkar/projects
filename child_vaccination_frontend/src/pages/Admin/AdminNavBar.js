import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import LOGO from "../../assets/logo.png";
import { FaChevronDown } from 'react-icons/fa';

const AdminNavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="brand"><img src={LOGO} alt="Toddler Vacc" /></div>
      <div className="nav-links">
        <button
          className={`menus ${isActive("/users") ? "active" : ""}`}
          onClick={() => navigate("/users")}
        >
          Users
        </button>

        <div className="dropdown">
          <button
            className={`dropbtn menus ${
              location.pathname === "/add-child" || location.pathname === "/view-child"
                ? "active"
                : ""
            }`}
          >
            Children <span className="arrowDown"><FaChevronDown /></span>
          </button>
          <div className="dropdown-content">
            <button
              className={isActive("/add-child") ? "active" : ""}
              onClick={() => navigate("/add-child")}
            >
              Add Child
            </button>
            <button
              className={isActive("/view-child") ? "active" : ""}
              onClick={() => navigate("/view-child")}
            >
              View Child
            </button>
          </div>
        </div>

        <button
          className={`menus ${isActive("/add-schedule") ? "active" : ""}`}
          onClick={() => navigate("/add-schedule")}
        >
          Add Schedule
        </button>

        <button
          className={`menus ${isActive("/schedule-list") ? "active" : ""}`}
          onClick={() => navigate("/schedule-list")}
        >
          View Schedule
        </button>

        <button
          className={`menus ${isActive("/admin/view-vaccines") ? "active" : ""}`}
          onClick={() => navigate("/admin/view-vaccines")}
        >
          View Vaccines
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

export default AdminNavBar;
