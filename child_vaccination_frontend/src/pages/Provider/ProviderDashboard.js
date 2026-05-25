import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProviderDashboard.css"; // Custom CSS for background etc.
import VaccinesPage from "./VaccinesPage";

import LOGO from "../../assets/logo.png";

const ProviderDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <div className="inerPageManu">
        <nav className="navbar">
          <div className="brand">
            <img src={LOGO} alt="Toddler Vacc" />
          </div>
          <div className="nav-links">
            {/* <button onClick={() => navigate("/provider/vaccines")}>Vaccines</button> */}

            <button className="menus" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>
      </div>

      <div className="provider-dashboard">
        <h2
          style={{
            display: "flex",
            justifyContent: " space-between",
            alignItems: "center",
            background: "#2e4364",
            color: "white",
            padding: "1rem 2rem",
          }}
        >
          Provider Panel
        </h2>
        <VaccinesPage />
      </div>
    </>
  );
};

export default ProviderDashboard;
