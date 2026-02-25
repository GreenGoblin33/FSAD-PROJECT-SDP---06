import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

// fixed word list for CAPTCHA (moved outside to keep hooks stable)
const wordList = ["SUNNY", "GREEN", "EARTH", "CLEAN", "OCEAN", "FOREST", "SOLAR", "PLANT"];

function Login({ onLogin, user, onLogout, isAdmin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState({});
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const canvasRef = useRef(null);

  // Demo credentials
  const VALID_CREDENTIALS = {
    user: { username: "student", password: "eco123", role: "user" },
    admin: { username: "admin", password: "admin123", role: "admin" },
  };


  const drawCaptcha = useCallback((text) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas with light background
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0, 0, width, height);

    // Draw noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(200, 200, 200, ${Math.random() * 0.5})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Draw noise dots
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(150, 150, 150, ${Math.random() * 0.5})`;
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw text with distortion
    ctx.font = "bold 48px Arial";
    ctx.fillStyle = "#2e7d32";
    ctx.textBaseline = "middle";
    
    const charWidth = width / (text.length + 1);
    for (let i = 0; i < text.length; i++) {
      ctx.save();
      ctx.translate(charWidth * (i + 0.5), height / 2);
      ctx.rotate((Math.random() - 0.5) * 0.3);
      ctx.scale(1 + (Math.random() - 0.5) * 0.3, 1 + (Math.random() - 0.5) * 0.3);
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
  }, []);

  const generateCaptcha = useCallback(() => {
    const randomWord = wordList[Math.floor(Math.random() * wordList.length)];
    setCaptchaQuestion({ question: randomWord, answer: randomWord });
    setCaptchaAnswer("");
    setCaptchaVerified(false);
    
    // Draw on canvas after a small delay to ensure canvas is rendered
    setTimeout(() => {
      drawCaptcha(randomWord);
    }, 100);
  }, [drawCaptcha]);


  // on component mount generate initial captcha
  useEffect(() => {
    generateCaptcha();

    // auto-refresh every 60 seconds to keep things easy for users
    const timer = setInterval(() => {
      generateCaptcha();
    }, 60000); // 1 minute

    return () => clearInterval(timer);
  }, [generateCaptcha]);

  const verifyCaptcha = () => {
    if (captchaAnswer.toUpperCase() === captchaQuestion.answer) {
      setCaptchaVerified(true);
      setError("");
    } else {
      setError("❌ Incorrect word. Please try again.");
      // regenerate on failure so user gets a new challenge immediately
      generateCaptcha();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!captchaVerified) {
      setError("Please verify the CAPTCHA first");
      return;
    }

    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    // Simple validation
    const validCreds = VALID_CREDENTIALS[role];
    if (username === validCreds.username && password === validCreds.password) {
      onLogin(username, password, role);
    } else {
      setError(`Invalid credentials. Use demo: ${validCreds.username} / ${validCreds.password}`);
    }
  };

  const fillDemoCredentials = () => {
    const creds = VALID_CREDENTIALS[role];
    setUsername(creds.username);
    setPassword(creds.password);
    setError("");
  };

  // allow clicking captcha or using the reload link to get a new one
  const handleCaptchaClick = () => {
    generateCaptcha();
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%, #e8f5e9 100%)", minHeight: "100vh" }}>
      {/* Animated Background */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(46, 125, 50, 0.1)",
          borderRadius: "50%",
          top: "-100px",
          left: "-100px",
          animation: "float 20s infinite ease-in-out"
        }}></div>
        <div style={{
          position: "absolute",
          width: "250px",
          height: "250px",
          background: "rgba(255, 152, 0, 0.08)",
          borderRadius: "50%",
          bottom: "-50px",
          right: "-50px",
          animation: "float 25s infinite ease-in-out"
        }}></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(30px, -50px); }
          66% { transform: translate(-20px, 50px); }
        }
      `}</style>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", padding: "2rem", animation: "slideInFromTop 0.8s ease" }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem", color: "#2e7d32" }}>🌱 EcoLearn</h1>
          <p style={{ fontSize: "1.1rem", color: "#666" }}>
            Learn Sustainable Living Practices
          </p>
        </div>

        <div className="login-container" style={{ animation: "slideInFromTop 1s ease" }}>
          {user ? (
            // Show user info and logout when already logged in
            <div style={{ textAlign: "center", animation: "fadeIn 0.6s ease" }}>
              <h2 style={{ color: "#2e7d32", marginBottom: "2rem" }}>👤 Session Active</h2>
              <div style={{
                background: "#f0f8f5",
                border: "2px solid #e8f5e9",
                borderRadius: "12px",
                padding: "2rem",
                marginBottom: "2rem",
                animation: "slideInFromTop 0.8s ease"
              }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "0.5rem" }}>Currently Logged In As:</p>
                  <h3 style={{ fontSize: "1.8rem", color: "#2e7d32", margin: "0" }}>
                    {isAdmin ? "👨‍💼" : "👨‍🎓"} {user.username}
                  </h3>
                </div>
                <div style={{
                  background: "white",
                  padding: "1rem",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                  border: "1px solid #e8f5e9"
                }}>
                  <p style={{ margin: "0.5rem 0", color: "#555" }}>
                    <strong>Role:</strong> {isAdmin ? "Administrator 🔑" : "Student 📚"}
                  </p>
                  <p style={{ margin: "0.5rem 0", color: "#555" }}>
                    <strong>Access Level:</strong> {isAdmin ? "Full Admin Access" : "Standard Student Access"}
                  </p>
                </div>
                <p style={{ fontSize: "0.85rem", color: "#999", margin: "1rem 0 0 0" }}>
                  Use the navigation menu above to explore the platform.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  navigate("/");
                }}
                style={{
                  background: "linear-gradient(135deg, #f44336 0%, #ef5350 100%)",
                  color: "white",
                  padding: "0.8rem 2rem",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  boxShadow: "0 4px 8px rgba(244, 67, 54, 0.3)"
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 6px 16px rgba(244, 67, 54, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 4px 8px rgba(244, 67, 54, 0.3)";
                }}
              >
                🚪 Logout Now
              </button>
            </div>
          ) : (
            // Show login form when not logged in
            <div>
              <h2 style={{ color: "#2e7d32" }}>Welcome Back! 👋</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="role">Login As</label>
              <select
                id="role"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setError("");
                }}
                style={{ transition: "all 0.3s ease" }}
              >
                <option value="user">👨‍🎓 Student</option>
                <option value="admin">👨‍💼 Administrator</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder={role === "user" ? "student" : "admin"}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                style={{ transition: "all 0.3s ease" }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder={role === "user" ? "eco123" : "admin123"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                style={{ transition: "all 0.3s ease" }}
              />
            </div>

            {/* CAPTCHA Section */}
            <div className="form-group" style={{
              background: "#f5f5f5",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "2px solid #4caf50"
            }}>
              <label style={{ fontWeight: "bold", marginBottom: "1rem", display: "block", color: "#2e7d32", fontSize: "1.1rem" }}>
                🔐 Image CAPTCHA - Type the word you see
              </label>
              
              {/* clickable captcha canvas with reload button */}
              <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={120}
                  style={{
                    border: "2px solid #ddd",
                    borderRadius: "8px",
                    display: "inline-block",
                    background: "#fff",
                    cursor: "pointer"
                  }}
                  onClick={handleCaptchaClick}
                  title="Click to reload CAPTCHA"
                />
                <button
                  type="button"
                  onClick={handleCaptchaClick}
                  style={{
                    marginLeft: "8px",
                    padding: "6px 10px",
                    fontSize: "1rem",
                    cursor: "pointer"
                  }}
                >
                  🔄
                </button>
                <div style={{ fontSize: "0.85rem", color: "#555", marginTop: "0.25rem" }}>
                  click image or button to refresh
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <input
                  type="text"
                  placeholder="Enter the text above"
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value.toUpperCase())}
                  onKeyPress={(e) => e.key === "Enter" && verifyCaptcha()}
                  disabled={captchaVerified}
                  style={{ 
                    flex: 1,
                    textTransform: "uppercase",
                    fontWeight: "bold",
                    letterSpacing: "1px",
                    fontSize: "1rem"
                  }}
                />
                <button
                  type="button"
                  onClick={verifyCaptcha}
                  disabled={captchaVerified || !captchaAnswer}
                  style={{
                    background: captchaVerified ? "#4caf50" : "#ff9800",
                    color: "white",
                    border: "none",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "6px",
                    cursor: captchaVerified ? "default" : "pointer",
                    fontWeight: "bold",
                    transition: "all 0.3s ease",
                    opacity: captchaVerified || !captchaAnswer ? 0.7 : 1
                  }}
                >
                  {captchaVerified ? "✓ Verified" : "Verify"}
                </button>
              </div>
              {captchaVerified && (
                <p style={{ color: "#4caf50", fontWeight: "bold", marginTop: "0.5rem", animation: "fadeIn 0.5s ease" }}>
                  ✓ CAPTCHA verified successfully!
                </p>
              )}
            </div>

            {error && (
              <div
                style={{
                  background: "#ffebee",
                  color: "#c62828",
                  padding: "1rem",
                  borderRadius: "6px",
                  marginBottom: "1rem",
                  borderLeft: "4px solid #c62828",
                  animation: "slideInFromLeft 0.4s ease"
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={!captchaVerified}
              style={{
                opacity: captchaVerified ? 1 : 0.5,
                cursor: captchaVerified ? "pointer" : "not-allowed",
                transition: "all 0.3s ease"
              }}
            >
              Login
            </button>
          </form>

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <button
              type="button"
              className="btn-secondary btn-small"
              onClick={fillDemoCredentials}
            >
              Use Demo {role === "user" ? "Student" : "Admin"} Credentials
            </button>
          </div>

          <div
            style={{
              marginTop: "2rem",
              padding: "1.5rem",
              background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)",
              borderRadius: "8px",
              borderLeft: "4px solid #4caf50",
              animation: "slideInFromBottom 0.8s ease"
            }}
          >
            <h3 style={{ marginTop: 0, color: "#2e7d32" }}>📋 Demo Credentials</h3>
            <div style={{ fontSize: "0.95rem", lineHeight: "1.8" }}>
              <p>
                <strong>👨‍🎓 Student:</strong>
              </p>
              <p>
                Username: <code style={{ background: "#fff9c4", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>student</code>
              </p>
              <p>
                Password: <code style={{ background: "#fff9c4", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>eco123</code>
              </p>

              <p style={{ marginTop: "1rem" }}>
                <strong>👨‍💼 Admin:</strong>
              </p>
              <p>
                Username: <code style={{ background: "#fff9c4", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>admin</code>
              </p>
              <p>
                Password: <code style={{ background: "#fff9c4", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>admin123</code>
              </p>
            </div>
          </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;