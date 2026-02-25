import React, { useState } from "react";

function Certifications() {
  const [certifications] = useState([
    {
      id: 1,
      name: "Renewable Energy Fundamentals",
      issuer: "EcoLearn Academy",
      dateEarned: "March 15, 2024",
      credentialUrl: "ecolearn.org/certs/REF-001",
      points: 500,
      description: "Completed course on solar, wind, and hydroelectric energy.",
      level: "Beginner",
      icon: "☀️"
    },
    {
      id: 2,
      name: "Sustainable Agriculture Master",
      issuer: "EcoLearn Academy",
      dateEarned: "February 28, 2024",
      credentialUrl: "ecolearn.org/certs/SAM-002",
      points: 750,
      description: "Advanced certification in organic and sustainable farming practices.",
      level: "Advanced",
      icon: "🌱"
    },
    {
      id: 3,
      name: "Carbon Footprint Reduction Specialist",
      issuer: "Global Climate Initiative",
      dateEarned: "January 10, 2024",
      credentialUrl: "ecolearn.org/certs/CFR-003",
      points: 600,
      description: "Expert certification in calculating and reducing carbon emissions.",
      level: "Intermediate",
      icon: "🌍"
    }
  ]);

  const [earnedBadges] = useState([
    { name: "Eco Starter", description: "Complete first 3 lessons", earned: true },
    { name: "Green Champion", description: "Earn 1000 points", earned: true },
    {
      name: "Sustainability Master",
      description: "Complete all beginner courses",
      earned: true
    },
    { name: "Climate Hero", description: "Complete 5 projects", earned: false },
    { name: "Planet Protector", description: "Achieve 30-day streak", earned: false },
    { name: "Global Influencer", description: "Share 10 lessons", earned: false }
  ]);

  const totalPoints = certifications.reduce((sum, cert) => sum + cert.points, 0);

  return (
    <div className="container">
      <h1 className="fade-in">🎓 My Certifications & Achievements</h1>
      <p style={{ textAlign: "center", color: "#666", marginBottom: "2rem" }}>
        Showcase your environmental learning credentials
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
          animation: "slideInFromTop 0.6s ease"
        }}
      >
        <div className="card" style={{ textAlign: "center", borderTop: "4px solid #2e7d32" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🏆</div>
          <h3 style={{ margin: "0.5rem 0" }}>Certifications</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0, color: "#2e7d32" }}>
            {certifications.length}
          </p>
        </div>
        <div className="card" style={{ textAlign: "center", borderTop: "4px solid #ff9800" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⭐</div>
          <h3 style={{ margin: "0.5rem 0" }}>Badges Earned</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0, color: "#ff9800" }}>
            {earnedBadges.filter((b) => b.earned).length}/{earnedBadges.length}
          </p>
        </div>
        <div className="card" style={{ textAlign: "center", borderTop: "4px solid #1976d2" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>💎</div>
          <h3 style={{ margin: "0.5rem 0" }}>Total Points</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0, color: "#1976d2" }}>
            {totalPoints}
          </p>
        </div>
      </div>

      <div style={{ marginBottom: "3rem", animation: "fadeInUp 0.8s ease" }}>
        <h2
          style={{
            borderBottom: "3px solid #2e7d32",
            paddingBottom: "1rem",
            marginBottom: "2rem"
          }}
        >
          📜 Earned Certifications
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
            gap: "2rem"
          }}
        >
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="card"
              style={{
                borderLeft: "5px solid #ff9800",
                animation: `slideInFromLeft ${0.5 + index * 0.1}s ease`,
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start"
                }}
              >
                <div>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                    {cert.icon}
                  </div>
                  <h3 style={{ margin: "0.5rem 0", fontSize: "1.3rem" }}>{cert.name}</h3>
                </div>
                <span
                  style={{
                    background:
                      cert.level === "Beginner"
                        ? "#e8f5e9"
                        : cert.level === "Intermediate"
                        ? "#fff3e0"
                        : "#e3f2fd",
                    color:
                      cert.level === "Beginner"
                        ? "#2e7d32"
                        : cert.level === "Intermediate"
                        ? "#ff9800"
                        : "#1976d2",
                    padding: "0.5rem 1rem",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    whiteSpace: "nowrap"
                  }}
                >
                  {cert.level}
                </span>
              </div>

              <p style={{ margin: "1rem 0", color: "#666" }}>{cert.description}</p>

              <div
                style={{
                  background: "#f5f5f5",
                  padding: "1rem",
                  borderRadius: "6px",
                  marginBottom: "1rem",
                  fontSize: "0.9rem"
                }}
              >
                <p style={{ margin: "0.5rem 0", fontWeight: "bold" }}>🏢 {cert.issuer}</p>
                <p style={{ margin: "0.5rem 0" }}>📅 Earned: {cert.dateEarned}</p>
                <p style={{ margin: "0.5rem 0" }}>
                  🔗{" "}
                  <a
                    href={cert.credentialUrl}
                    style={{ color: "#2e7d32", textDecoration: "none" }}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Credential
                  </a>
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "1rem",
                  borderTop: "1px solid #eee"
                }}
              >
                <span style={{ fontWeight: "bold", color: "#ff9800" }}>+{cert.points} points</span>
                <button
                  style={{
                    background: "linear-gradient(135deg, #2e7d32 0%, #388e3c 100%)",
                    color: "white",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    transition: "transform 0.2s ease"
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Share 🔗
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ animation: "fadeInUp 1s ease" }}>
        <h2
          style={{
            borderBottom: "3px solid #ff9800",
            paddingBottom: "1rem",
            marginBottom: "2rem"
          }}
        >
          🎖️ Badges
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "1.5rem"
          }}
        >
          {earnedBadges.map((badge, index) => (
            <div
              key={index}
              className="card"
              style={{
                textAlign: "center",
                opacity: badge.earned ? 1 : 0.6,
                borderTop: `4px solid ${badge.earned ? "#ffd700" : "#ddd"}`,
                animation: `slideInFromLeft ${0.6 + index * 0.08}s ease`,
                transform: badge.earned ? "scale(1)" : "scale(0.95)"
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
                {badge.earned ? "⭐" : "🔒"}
              </div>
              <h3 style={{ margin: "0.5rem 0" }}>{badge.name}</h3>
              <p style={{ margin: "0.5rem 0", color: "#666", fontSize: "0.9rem" }}>
                {badge.description}
              </p>
              {!badge.earned && (
                <div
                  style={{
                    background: "#fff3e0",
                    color: "#ff9800",
                    padding: "0.5rem",
                    borderRadius: "6px",
                    marginTop: "1rem",
                    fontSize: "0.85rem",
                    fontWeight: "bold"
                  }}
                >
                  Locked 🔓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: "3rem",
          padding: "2rem",
          background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)",
          borderRadius: "12px",
          animation: "fadeIn 1.2s ease"
        }}
      >
        <h2 style={{ textAlign: "center", margin: "0 0 1.5rem 0", color: "#2e7d32" }}>
          📈 Your Achievement Progress
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem"
          }}
        >
          <div>
            <p style={{ margin: "0 0 0.5rem 0", fontWeight: "bold" }}>Total Learning Hours</p>
            <div
              style={{
                background: "white",
                borderRadius: "6px",
                overflow: "hidden",
                height: "10px"
              }}
            >
              <div
                style={{
                  background: "linear-gradient(90deg, #4caf50 0%, #66bb6a 100%)",
                  height: "100%",
                  width: "75%",
                  animation: "slideInFromLeft 1s ease"
                }}
              />
            </div>
            <p style={{ fontSize: "0.9rem", margin: "0.5rem 0 0 0", color: "#2e7d32", fontWeight: "bold" }}>
              75/100 hours
            </p>
          </div>
          <div>
            <p style={{ margin: "0 0 0.5rem 0", fontWeight: "bold" }}>Challenge Completion</p>
            <div
              style={{
                background: "white",
                borderRadius: "6px",
                overflow: "hidden",
                height: "10px"
              }}
            >
              <div
                style={{
                  background: "linear-gradient(90deg, #ff9800 0%, #ffb74d 100%)",
                  height: "100%",
                  width: "60%",
                  animation: "slideInFromLeft 1.2s ease"
                }}
              />
            </div>
            <p style={{ fontSize: "0.9rem", margin: "0.5rem 0 0 0", color: "#ff9800", fontWeight: "bold" }}>
              12/20 challenges
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Certifications;
