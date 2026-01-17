import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Todo.css";

const Todo = ({ todos = [], setTodos }) => {
  const [task, setTask] = useState("");
  const navigate = useNavigate();

  const addTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    // ✅ UPDATE APP STATE
    setTodos(prevTodos => [...prevTodos, task]);

    setTask("");
    navigate("/");
  };

  return (
    <div className="todo-container">
      <h2>Add Todo</h2>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter todo..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button>Add Todo</button>
      </form>
    </div>
  );
};

export default Todo;
