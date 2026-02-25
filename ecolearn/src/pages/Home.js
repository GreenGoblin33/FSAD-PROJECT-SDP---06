import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const start = () => navigate("/lessons");

  useEffect(() => {
    console.log("Home component mounted");
  }, []);

  return (
    <div>
      <div className="hero">
        <h1>🌿 Welcome to EcoLearn</h1>
        <p>
          Discover the power of sustainable living. Learn renewable energy, waste reduction,
          and eco-friendly lifestyle choices to build a more sustainable future.
        </p>
        <button className="start-button" onClick={start}>
          Start Learning
        </button>
      </div>

      <div className="container">
        <h2>Why EcoLearn?</h2>
        
        <div className="stats">
          <div className="stat-card">
            <div className="number">500+</div>
            <div className="label">Active Learners</div>
          </div>
          <div className="stat-card">
            <div className="number">50+</div>
            <div className="label">Expert Lessons</div>
          </div>
          <div className="stat-card">
            <div className="number">25+</div>
            <div className="label">Live Projects</div>
          </div>
          <div className="stat-card">
            <div className="number">100%</div>
            <div className="label">Free Access</div>
          </div>
        </div>

        <h2>Featured Topics</h2>
        <div className="card-grid">
          <Link to="/lessons" style={{ textDecoration: "none" }}>
            <div className="card-lesson">
              <div className="icon">🌞</div>
              <h3>Renewable Energy</h3>
              <p>Explore solar, wind, and hydroelectric power sources for a sustainable future.</p>
            </div>
          </Link>
          
          <Link to="/lessons" style={{ textDecoration: "none" }}>
            <div className="card-lesson">
              <div className="icon">♻️</div>
              <h3>Waste Reduction</h3>
              <p>Master the art of recycling, composting, and reducing household waste effectively.</p>
            </div>
          </Link>
          
          <Link to="/lessons" style={{ textDecoration: "none" }}>
            <div className="card-lesson">
              <div className="icon">💧</div>
              <h3>Water Conservation</h3>
              <p>Learn techniques to conserve water and reduce your environmental footprint.</p>
            </div>
          </Link>
          
          <Link to="/lessons" style={{ textDecoration: "none" }}>
            <div className="card-lesson">
              <div className="icon">🌳</div>
              <h3>Green Living</h3>
              <p>Discover eco-friendly lifestyle choices and sustainable practices for daily life.</p>
            </div>
          </Link>
        </div>

        <h2>How It Works</h2>
        <div style={{ display: "grid", gap: "2rem" }}>
          <div className="card">
            <h3>📑 Learn</h3>
            <p>Access professionally designed lessons on sustainability topics taught by experts.</p>
          </div>
          <div className="card">
            <h3>🙋 Practice</h3>
            <p>Participate in hands-on projects that help you apply sustainable practices immediately.</p>
          </div>
          <div className="card">
            <h3>🌟 Track Progress</h3>
            <p>Monitor your learning journey and track progress toward eco-friendly goals.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;