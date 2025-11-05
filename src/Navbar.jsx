import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const navbarStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    padding: "15px 20px",
    backgroundColor: "#007bff",
    flexWrap: "wrap",
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500",
    padding: "8px 15px",
    borderRadius: "6px",
  };

  return (
    <div style={navbarStyle}>
      <Link to="/" style={linkStyle}>
        Home
      </Link>
      <Link to="/doctors" style={linkStyle}>
        Doctors
      </Link>
      <Link to="/patients" style={linkStyle}>
        Patients
      </Link>
      <Link to="/registration" style={linkStyle}>
        Registration
      </Link>
    </div>
  );
}
