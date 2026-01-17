import React from 'react';
import "./home.css";
import { useNavigate } from "react-router-dom";

const Home = ({ todos = [] }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* ===== Existing Home Section (UNCHANGED) ===== */}
      <div className="home d-flex justify-content-center align-items-center">
        <div className="container d-flex justify-content-center align-items-center flex-column">
          <h1 className="text-center">
            organize the <b>app</b>
          </h1>
          <p>
            use the <b>todo app</b> to track progress
          </p>
          <button
            className="home-btn p-2"
            onClick={() => navigate("/todo")}
          >
            make to do list
          </button>
        </div>
      </div>

      {/* ===== Todo List Section (NEW, BELOW) ===== */}
      <div className="container mt-5">
        <h3 className="text-center mb-3">Your Todos</h3>

        {todos.length === 0 ? (
          <p className="text-center text-muted">No todos added yet</p>
        ) : (
          <ul className="list-group">
            {todos.map((todo, index) => (
              <li key={index} className="list-group-item">
                {todo}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default Home;

