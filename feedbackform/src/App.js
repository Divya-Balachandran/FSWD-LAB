
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  const [submittedData, setSubmittedData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFeedback = {
      name: name,
      email: email,
      feedback: feedback
    };

    setSubmittedData([...submittedData, newFeedback]);

    setName("");
    setEmail("");
    setFeedback("");
  };

  return (
    <div className="container">
      <div className="feedback-box">

        <h1>Feedback Form</h1>
        <p className="subtitle">
          Share your valuable feedback with us
        </p>

        <form onSubmit={handleSubmit}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Feedback</label>
          <textarea
            placeholder="Write your feedback here"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            required
          />

          <button type="submit">
            Submit Feedback
          </button>

        </form>

        <div className="submitted">
          <h2>Submitted Feedback</h2>

          {submittedData.length === 0 ? (
            <p>No feedback submitted yet.</p>
          ) : (
            submittedData.map((item, index) => (
              <div className="feedback-item" key={index}>
                <h3>{item.name}</h3>
                <p>Email: {item.email}</p>
                <p>Feedback: {item.feedback}</p>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
