import React, { useEffect } from "react";

function Dashboard({ user }) {
  const progress = 60;
  const achievements = [
    { id: 1, name: "First Step", icon: "🌱", description: "Completed first lesson" },
    { id: 2, name: "Energy Expert", icon: "⚡", description: "Completed renewable energy course" },
  ];

  useEffect(() => {
    console.log("Dashboard component mounted");
  }, []);

  return (
    <div className="container">
      <div className="welcome-card">
        <h2>Welcome, {user?.username}! 👋</h2>
        <p>Keep progressing on your sustainability journey</p>
      </div>

      <h2 style={{ marginTop: "2rem" }}>Your Progress</h2>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Overall Sustainability Progress</h3>
          <div className="progress-label">
            <span>Level Progress</span>
            <span style={{ color: "#2e7d32", fontWeight: "bold" }}>{progress}%</span>
          </div>
          <progress value={progress} max="100"></progress>
          <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>
            Great work! You're on track to becoming an eco-champion.
          </p>
        </div>

        <div className="card">
          <h3>🎯 Goals</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #eee" }}>
              ✓ Complete 5 lessons
            </li>
            <li style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #eee" }}>
              ⏳ Finish 3 projects
            </li>
            <li>
              ⏳ Reduce plastic usage by 50%
            </li>
          </ul>
        </div>

        <div className="card">
          <h3>📊 Statistics</h3>
          <div style={{ marginBottom: "1rem" }}>
            <p><strong>Lessons Completed:</strong> 12</p>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <p><strong>Projects Participated:</strong> 5</p>
          </div>
          <div>
            <p><strong>Days Active:</strong> 28</p>
          </div>
        </div>
      </div>

      <h2>🏆 Your Achievements</h2>
      <div className="card-grid">
        {achievements.map((achievement) => (
          <div key={achievement.id} className="card">
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
              {achievement.icon}
            </div>
            <h3>{achievement.name}</h3>
            <p>{achievement.description}</p>
          </div>
        ))}
      </div>

      <h2>Recent Activity</h2>
      <div className="card">
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #eee" }}>
            <strong>Today</strong> - Completed "Renewable Energy Basics" lesson
          </li>
          <li style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #eee" }}>
            <strong>Yesterday</strong> - Started Solar Panel Model project
          </li>
          <li>
            <strong>2 days ago</strong> - Joined Plastic-Free Week challenge
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "2rem", textAlign: "center", padding: "2rem" }}>
        <h3>Keep Going! 💪</h3>
        <p>You're making a real difference in protecting our planet.</p>
      </div>
    </div>
  );
}

export default Dashboard;