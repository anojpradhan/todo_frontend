import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App: React.FC = () => {
  return (
    <TodoProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </TodoProvider>
  );
};

export default App;
