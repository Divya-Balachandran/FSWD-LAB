import React, { useState } from "react";
import "./App.css";

function App() {
  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState("");
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (studentName === "" || course === "") {
      alert("Please fill all fields");
      return;
    }

    const newEnrollment = {
      studentName: studentName,
      course: course
    };

    setEnrolledCourses([...enrolledCourses, newEnrollment]);

    setStudentName("");
    setCourse("");
  };

  return (
    <div className="container">
      <h1>Course Enrollment Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">Select Course</option>
          <option value="Full Stack Development">
            Full Stack Development
          </option>
          <option value="Python Programming">
            Python Programming
          </option>
          <option value="Java Programming">
            Java Programming
          </option>
          <option value="Data Science">Data Science</option>
          <option value="Web Development">Web Development</option>
        </select>

        <button type="submit">Enroll Course</button>
      </form>

      <h2>Enrolled Course List</h2>

      {enrolledCourses.map((item, index) => (
        <div className="course" key={index}>
          <p><b>Student:</b> {item.studentName}</p>
          <p><b>Course:</b> {item.course}</p>
        </div>
      ))}
    </div>
  );
}

export default App;