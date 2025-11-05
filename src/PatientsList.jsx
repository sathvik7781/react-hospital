import React, { useState, useEffect } from "react";
import axios from "axios";
export default function PatientsList() {
  const container = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "20px",
  };

  const cardStyle = {
    border: "1px solid #000",
    borderRadius: "10px",
    padding: "15px",
    width: "280px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
    transition: "transform 0.2s",
  };
  const [patients, setPatients] = useState([]);
  useEffect(() => {
    // console.log("from use effect");
    loadpatients();
  }, []);
  function loadpatients() {
    axios.get("https://doc-back.onrender.com/patients").then((res) => {
      //   console.log(res);
      setPatients(res.data);
    });
  }
  return (
    <div style={container}>
      {patients.map((i) => (
        <div key={i.id} style={cardStyle}>
          <p>Name: {i.name}</p>
          <p>Weight: {i.weight}</p>
          <p>Gender: {i.gender}</p>
          <p>Age: {i.age}</p>
          <p>Disease: {i.disease}</p>
          <p>Doctor's Name: {i.doctor.name}</p>
          <p>Doctor's Specialization: {i.doctor.specialization}</p>
        </div>
      ))}
    </div>
  );
}
