
import React, { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      question: "1. Which language is used to create web pages?",
      options: ["Python", "HTML", "Java", "C++"],
      answer: "HTML"
    },
    {
      question: "2. Which language is used for styling web pages?",
      options: ["CSS", "Java", "Python", "C"],
      answer: "CSS"
    },
    {
      question: "3. Which language makes websites interactive?",
      options: ["HTML", "SQL", "JavaScript", "CSS"],
      answer: "JavaScript"
    },
    {
      question: "4. What does CSS stand for?",
      options: [
        "Computer Style Sheet",
        "Cascading Style Sheets",
        "Creative Style System",
        "Colorful Style Sheet"
      ],
      answer: "Cascading Style Sheets"
    },
    {
      question: "5. Which tag is used to create a paragraph in HTML?",
      options: ["<h1>", "<p>", "<br>", "<div>"],
      answer: "<p>"
    }
  ];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (index, selectedOption) => {
    setAnswers({
      ...answers,
      [index]: selectedOption
    });
  };

  const handleSubmit = () => {
    let total = 0;

    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        total++;
      }
    });

    setScore(total);
    setSubmitted(true);
  };

  const resetQuiz = () => {
    setAnswers({});
    setScore(0);
    setSubmitted(false);
  };

  return (
    <div className="container">
      <div className="quiz-box">

        <h1>Online Quiz</h1>
        <p className="subtitle">Test Your Knowledge</p>

        {questions.map((q, index) => (
          <div className="question" key={index}>

            <h3>{q.question}</h3>

            {q.options.map((option, i) => (
              <label className="option" key={i}>
                <input
                  type="radio"
                  name={"question" + index}
                  value={option}
                  checked={answers[index] === option}
                  disabled={submitted}
                  onChange={() => handleAnswer(index, option)}
                />

                {option}
              </label>
            ))}

          </div>
        ))}

        {!submitted ? (
          <button onClick={handleSubmit}>
            Submit Quiz
          </button>
        ) : (
          <div className="result">
            <h2>Quiz Completed!</h2>
            <h3>Your Score: {score} / {questions.length}</h3>

            <button onClick={resetQuiz}>
              Try Again
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
