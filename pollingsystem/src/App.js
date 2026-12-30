
import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedOption, setSelectedOption] = useState("");
  const [votes, setVotes] = useState({
    Yes: 0,
    No: 0,
    Maybe: 0
  });

  const [voted, setVoted] = useState(false);

  const handleVote = () => {
    if (selectedOption === "") {
      alert("Please select an option!");
      return;
    }

    setVotes({
      ...votes,
      [selectedOption]: votes[selectedOption] + 1
    });

    setVoted(true);
  };

  const resetPoll = () => {
    setVotes({
      Yes: 0,
      No: 0,
      Maybe: 0
    });

    setSelectedOption("");
    setVoted(false);
  };

  const totalVotes = votes.Yes + votes.No + votes.Maybe;

  return (
    <div className="container">
      <div className="poll-box">

        <h1>Classroom Polling System</h1>

        <h3>Do you like online classes?</h3>

        <div className="options">
          {["Yes", "No", "Maybe"].map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="poll"
                value={option}
                checked={selectedOption === option}
                disabled={voted}
                onChange={(e) =>
                  setSelectedOption(e.target.value)
                }
              />
              {option}
            </label>
          ))}
        </div>

        {!voted && (
          <button onClick={handleVote}>
            Submit Vote
          </button>
        )}

        {voted && (
          <div className="results">
            <h2>Poll Results</h2>

            <p>Yes: {votes.Yes} votes</p>
            <p>No: {votes.No} votes</p>
            <p>Maybe: {votes.Maybe} votes</p>

            <h3>Total Votes: {totalVotes}</h3>

            <button onClick={resetPoll}>
              Reset Poll
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
