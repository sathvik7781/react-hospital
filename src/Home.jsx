import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const container = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "40px 20px",
  };

  const heading = {
    fontSize: "2rem",
    fontWeight: "600",
    color: "#007bff",
    marginBottom: "20px",
  };

  const description = {
    maxWidth: "700px",
    fontSize: "1.1rem",
    color: "#444",
    lineHeight: "1.6",
    marginBottom: "30px",
  };

  const imageContainer = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "40px",
  };

  const imageStyle = {
    width: "300px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid #ddd",
  };

  const buttonContainer = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  };

  return (
    <div style={container}>
      <h1 style={heading}>Welcome to Hospital Management System</h1>
      <p style={description}>
        This web app helps manage doctors and patients efficiently. You can add
        new doctors, view patient records, and see doctor details in an
        organized and responsive layout. Everything is built using React and
        integrated with a live backend API.
      </p>

      <div style={imageContainer}>
        <img
          src="https://img.freepik.com/free-photo/doctor-writing-medical-prescription_23-2148722442.jpg"
          alt="Doctor writing"
          style={imageStyle}
        />
        <img
          src="https://img.freepik.com/free-photo/team-young-specialist-doctors-standing-corridor-hospital_1303-21212.jpg"
          alt="Medical team"
          style={imageStyle}
        />
        <img
          src="https://img.freepik.com/free-photo/healthcare-workers-coronavirus-covid-19-concept-happy-smiling-male-doctor-nurse-wear-face-mask-medical-gloves-showing-thumbs-up-hospital-clinic-background_1258-57353.jpg"
          alt="Healthcare workers"
          style={imageStyle}
        />
      </div>

      <div style={buttonContainer}>
        <button style={buttonStyle} onClick={() => navigate("/doctors")}>
          View Doctors
        </button>
        <button style={buttonStyle} onClick={() => navigate("/patients")}>
          View Patients
        </button>
      </div>
    </div>
  );
}
