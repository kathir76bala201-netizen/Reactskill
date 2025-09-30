import React, { useState } from "react";
import "./App.css";

export default function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  };

  return (
    <div className="out">
      <h2 className="h2">✨ My Task List ✨</h2>

      <div className="input-section">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="✍️ Add a new task..."
          className="ibut"
        />
        <button onClick={handleAddTodo} className="dbut">
          ➕ Add
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={`todo-item ${todo.completed ? "done" : ""}`}>
            <span onClick={() => toggleComplete(index)} className="task-text">
              {todo.text}
            </span>
            <button
              onClick={() => handleDeleteTodo(index)}
              className="rbut"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
