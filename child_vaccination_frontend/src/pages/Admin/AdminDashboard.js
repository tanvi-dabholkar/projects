import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css"; // Custom CSS for background etc.

import AdminNavBar from "./AdminNavBar";


const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage and redirect to login
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      {}
      <AdminNavBar />
    </div>
  );
};

export default AdminDashboard;
