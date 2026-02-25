import React, { useState } from "react";

function Leaderboard() {
  const [leaderboardData] = useState([
    {
      rank: 1,
      username: "EcoChampion99",
      points: 4850,
      lessonsCompleted: 15,
      projectsJoined: 5,
      badges: ["🌱", "👑", "🏆"],
      streak: 12
    },
    {
      rank: 2,
      username: "GreenLearner42",
      points: 4320,
      lessonsCompleted: 13,
      projectsJoined: 4,
      badges: ["🌱", "🏆"],
      streak: 9
    },
    {
      rank: 3,
      username: "SustainableMind",
      points: 3980,
      lessonsCompleted: 12,
      projectsJoined: 5,
      badges: ["🌱", "🏆"],
      streak: 7
    },
    {
      rank: 4,
      username: "EcoWarrior2024",
      points: 3650,
      lessonsCompleted: 11,
      projectsJoined: 3,
      badges: ["🌱"],
      streak: 5
    },
    {
      rank: 5,
      username: "PlanetSaver",
      points: 3420,
      lessonsCompleted: 10,
      projectsJoined: 4,
      badges: ["🌱"],
      streak: 8
    }
  ]);

  const [sortBy, setSortBy] = useState("points");

  const getRankColor = (rank) => {
    if (rank === 1) return "#ffd700";
    if (rank === 2) return "#e8e8e8";
    if (rank === 3) return "#cd7f32";
    return "#f5f5f5";
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return "👑";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return null;
  };

  const sortedData = [...leaderboardData].sort((a, b) => {
    if (sortBy === "points") return b.points - a.points;
    if (sortBy === "streak") return b.streak - a.streak;
    if (sortBy === "lessons") return b.lessonsCompleted - a.lessonsCompleted;
    return 0;
  });

  return (
    <div className="container">
      <h1 className="fade-in">🏆 Global Leaderboard</h1>
      <p style={{ textAlign: "center", color: "#666", marginBottom: "2rem" }}>
        Top environmental learners and eco-warriors
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "slideInFromTop 0.6s ease"
        }}
      >
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            border: "2px solid #2e7d32",
            background: "white",
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          <option value="points">Sort by Points</option>
          <option value="streak">Sort by Streak</option>
          <option value="lessons">Sort by Lessons</option>
        </select>
      </div>

      <div className="leaderboard-table" style={{ animation: "fadeInUp 0.8s ease" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                background: "linear-gradient(135deg, #2e7d32 0%, #388e3c 100%)",
                color: "white",
                fontWeight: "bold"
              }}
            >
              <th style={{ padding: "1rem", textAlign: "left", borderRadius: "8px 0 0 0" }}>
                Rank
              </th>
              <th style={{ padding: "1rem", textAlign: "left" }}>User</th>
              <th style={{ padding: "1rem", textAlign: "center" }}>Points</th>
              <th style={{ padding: "1rem", textAlign: "center" }}>Streak 🔥</th>
              <th style={{ padding: "1rem", textAlign: "center" }}>Lessons</th>
              <th
                style={{
                  padding: "1rem",
                  textAlign: "center",
                  borderRadius: "0 8px 0 0"
                }}
              >
                Badges
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((user, index) => (
              <tr
                key={user.rank}
                style={{
                  background: getRankColor(user.rank),
                  borderLeft: `5px solid ${getRankColor(user.rank)}`,
                  transition: "all 0.3s ease",
                  animation: `slideInFromLeft ${0.4 + index * 0.05}s ease`
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
              >
                <td style={{ padding: "1rem", fontWeight: "bold", fontSize: "1.1rem" }}>
                  {getRankBadge(user.rank) ? (
                    <span style={{ marginRight: "0.5rem" }}>{getRankBadge(user.rank)}</span>
                  ) : null}
                  #{user.rank}
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ fontWeight: "600" }}>{user.username}</span>
                </td>
                <td style={{ padding: "1rem", textAlign: "center", fontWeight: "bold" }}>
                  <span
                    style={{
                      background: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
                      color: "white",
                      padding: "0.5rem 1rem",
                      borderRadius: "20px",
                      display: "inline-block"
                    }}
                  >
                    {user.points}
                  </span>
                </td>
                <td style={{ padding: "1rem", textAlign: "center" }}>
                  <span>{user.streak}</span>
                </td>
                <td style={{ padding: "1rem", textAlign: "center" }}>
                  <span style={{ background: "#e3f2fd", padding: "0.5rem 0.75rem", borderRadius: "6px" }}>
                    {user.lessonsCompleted}
                  </span>
                </td>
                <td style={{ padding: "1rem", textAlign: "center", fontSize: "1.2rem" }}>
                  {user.badges.join(" ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "3rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
          🎖️ Top Achievements This Month
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            animation: "fadeInUp 1s ease"
          }}
        >
          <div className="card" style={{ textAlign: "center", borderTop: "4px solid #ff9800" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⚡</div>
            <h3>Most Consistent</h3>
            <p style={{ margin: 0, fontWeight: "bold", fontSize: "1.1rem", color: "#2e7d32" }}>
              EcoChampion99 (12 day streak)
            </p>
          </div>
          <div className="card" style={{ textAlign: "center", borderTop: "4px solid #ff9800" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>📚</div>
            <h3>Most Lessons</h3>
            <p style={{ margin: 0, fontWeight: "bold", fontSize: "1.1rem", color: "#2e7d32" }}>
              EcoChampion99 (15 lessons)
            </p>
          </div>
          <div className="card" style={{ textAlign: "center", borderTop: "4px solid #ff9800" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🚀</div>
            <h3>Fastest Climber</h3>
            <p style={{ margin: 0, fontWeight: "bold", fontSize: "1.1rem", color: "#2e7d32" }}>
              EcoChampion99 (+450 pts)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
