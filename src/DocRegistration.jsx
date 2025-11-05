import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Registration() {
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [age, setAge] = useState("");
  const [specialization, setSpecialization] = useState("");
  const navigate = useNavigate();

  const formContainer = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "50px",
    padding: "20px",
  };

  const card = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "30px 40px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #aaa",
    fontSize: "16px",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  function handleSubmit() {
    const newUser = { name, salary, age, specialization };
    axios
      .post("https://doc-back.onrender.com/doctors", newUser)
      .then((res) => {
        console.log("Doctor added:", res.data);
        setName("");
        setSalary("");
        setAge("");
        setSpecialization("");
        navigate("/doctors");
      })
      .catch((err) => console.error("Error adding doctor:", err));
  }

  return (
    <div style={formContainer}>
      <div style={card}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#007bff",
          }}
        >
          Doctor Registration
        </h2>

        <input
          type="text"
          name="name"
          value={name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          name="salary"
          value={salary}
          placeholder="Enter your salary"
          onChange={(e) => setSalary(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          name="age"
          value={age}
          placeholder="Enter your age"
          onChange={(e) => setAge(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          name="specialization"
          value={specialization}
          placeholder="Enter your specialization"
          onChange={(e) => setSpecialization(e.target.value)}
          style={inputStyle}
        />

        <button style={buttonStyle} onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
}
