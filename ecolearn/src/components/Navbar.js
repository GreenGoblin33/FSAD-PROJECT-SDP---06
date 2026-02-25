import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>EcoLearn 🌱</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/lessons">Lessons</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
