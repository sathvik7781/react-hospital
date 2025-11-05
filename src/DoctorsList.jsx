import React, { useState, useEffect } from "react";
import axios from "axios";
export default function Doctors() {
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
  };
  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    // console.log("from use effect");
    loaddoctors();
  }, []);
  function loaddoctors() {
    axios.get("https://doc-back.onrender.com/doctors").then((res) => {
      //   console.log(res);
      setDoctors(res.data);
    });
  }
  return (
    <div style={container}>
      {doctors.map((i) => (
        <div key={i.id} style={cardStyle}>
          <p>Name: {i.name}</p>
          <p>Salary: {i.salary}</p>
          <p>Age: {i.age}</p>
          <p>Speacialization: {i.specialization}</p>
        </div>
      ))}
    </div>
  );
}
