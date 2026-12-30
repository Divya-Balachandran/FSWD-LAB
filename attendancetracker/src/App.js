import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState([]);

  const markAttendance = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter student name");
      return;
    }

    setAttendance([
      ...attendance,
      { name: name, status: "Present" }
    ]);

    setName("");
  };

  return (
    <div className="container">
      <h1>Attendance Tracker</h1>

      <form onSubmit={markAttendance}>
        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Mark Attendance</button>
      </form>

      <h2>Attendance List</h2>

      {attendance.map((student, index) => (
        <div className="student" key={index}>
          <span>{student.name}</span>
          <span className="present">{student.status}</span>
        </div>
      ))}

      <h3>Total Present: {attendance.length}</h3>
    </div>
  );
}

export default App;