import React, { useState } from 'react';
import Navbar from "./components/navbar/Navbar";
import Home from "./components/home/Home";
import Footer from "./components/footer/Footer";
import About from "./components/about/About";
import Signup from './components/signup/Signup';
import Signin from './components/signup/Signin';
import Todo from "./components/todo/Todo";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {

  // ✅ SINGLE SOURCE OF TRUTH
  const [todos, setTodos] = useState([]);

  return (
    <div>
      <Router>
        <Navbar />

        <Routes>
          {/* ✅ PASS TODOS TO HOME */}
          <Route path="/" element={<Home todos={todos} />} />

          <Route path="/about" element={<About />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />

          {/* ✅ PASS SAME STATE TO TODO */}
          <Route
            path="/todo"
            element={<Todo todos={todos} setTodos={setTodos} />}
          />
        </Routes>
      </Router>

      <Footer />
    </div>
  );
};

export default App;
