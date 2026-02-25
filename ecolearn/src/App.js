import React, { Component, useEffect, useState } from "react";
import "./App.css"; // << added
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.js";
import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";
import Lessons from "./pages/Lessons.js";
import Projects from "./pages/Projects.js";
import Quiz from "./pages/Quiz.js";
import Leaderboard from "./pages/Leaderboard.js";
import Certifications from "./pages/Certifications.js";
import AdminPanel from "./pages/AdminPanel.js";
import Navbar from "./components/Navbar.js";

// simple error boundary to surface runtime exceptions
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught error", error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div className="container" style={{ color: "red" }}>
          <h1>Something went wrong</h1>
          <pre>{this.state.error.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // new state: array of lesson objects
  const [lessons, setLessons] = useState([]);

  // Load user + lessons from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("ecolearn_user");
    const savedIsAdmin = localStorage.getItem("ecolearn_isAdmin");
    const savedLessons = localStorage.getItem("ecolearn_lessons");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAdmin(savedIsAdmin === "true");
    }
    if (savedLessons) {
      try {
        setLessons(JSON.parse(savedLessons));
      } catch (e) {
        console.error("couldn't parse saved lessons", e);
      }
    }
    console.log("App mounted");
  }, []);

  const handleLogin = (username, password, role) => {
    // Simple auth - in production, validate against backend
    const isAdminRole = role === "admin";
    const userData = { username, role };
    
    setUser(userData);
    setIsAdmin(isAdminRole);
    localStorage.setItem("ecolearn_user", JSON.stringify(userData));
    localStorage.setItem("ecolearn_isAdmin", isAdminRole.toString());
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem("ecolearn_user");
    localStorage.removeItem("ecolearn_isAdmin");
  };

  // handler for admin panel to add a lesson
  const handleAddLesson = (lesson) => {
    setLessons((prev) => {
      const updated = [...prev, lesson];
      localStorage.setItem("ecolearn_lessons", JSON.stringify(updated));
      return updated;
    });
  };

  // Wrap entire app with Router to allow useNavigate() everywhere
  return (
    <ErrorBoundary>
      <Router>
        {user && <Navbar user={user} isAdmin={isAdmin} onLogout={handleLogout} />}
        <Routes>
          <Route
            path="/"
            element={
              !user ? (
                <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />
              ) : (
                <Home />
              )
            }
          />
          <Route
            path="/login"
            element={
              <Login
                onLogin={handleLogin}
                user={user}
                onLogout={handleLogout}
                isAdmin={isAdmin}
              />
            }
          />
          <Route
            path="/lessons"
            element={
              user ? (
                <Lessons
                  lessons={lessons}
                  isAdmin={isAdmin}
                  onAddLesson={handleAddLesson}
                />
              ) : (
                <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />
              )
            }
          />
          <Route path="/projects" element={user ? <Projects /> : <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />} />
          <Route path="/quiz" element={user ? <Quiz /> : <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />} />
          <Route path="/leaderboard" element={user ? <Leaderboard /> : <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />} />
          <Route path="/certifications" element={user ? <Certifications /> : <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />} />
          <Route
            path="/dashboard"
            element={user ? <Dashboard user={user} /> : <Login onLogin={handleLogin} user={null} onLogout={handleLogout} />}
          />
          {isAdmin && (
            <Route
              path="/admin"
              element={
                <AdminPanel
                  lessons={lessons}
                  onAddLesson={handleAddLesson}
                />
              }
            />
          )}
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;