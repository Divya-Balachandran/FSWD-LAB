import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, { name: task, completed: false }]);
    setTask("");
  };

  const completeTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Task List Dashboard</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <h2>My Tasks</h2>

      {tasks.map((item, index) => (
        <div className="task" key={index}>
          <span
            className={item.completed ? "completed" : ""}
            onClick={() => completeTask(index)}
          >
            {item.name}
          </span>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>
        </div>
      ))}

      <h3>Total Tasks: {tasks.length}</h3>
      <h3>
        Completed Tasks: {tasks.filter((t) => t.completed).length}
      </h3>
    </div>
  );
}

export default App;