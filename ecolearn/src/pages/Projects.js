import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Build a Solar Panel Model",
      icon: "☀️",
      description: "Construct a working model of a solar panel to understand how solar energy is captured and converted.",
      difficulty: "Beginner",
      duration: "45 minutes",
      participants: 234,
      joined: false,
    },
    {
      id: 2,
      title: "Start a Home Compost System",
      icon: "♻️",
      description: "Learn to create and maintain an effective composting system for your household organic waste.",
      difficulty: "Beginner",
      duration: "30 minutes",
      participants: 456,
      joined: true,
    },
    {
      id: 3,
      title: "Plastic-Free Week Challenge",
      icon: "🚫",
      description: "Take the challenge to eliminate single-use plastics from your daily life for one week.",
      difficulty: "Intermediate",
      duration: "7 days",
      participants: 789,
      joined: false,
    },
    {
      id: 4,
      title: "Tree Plantation Drive",
      icon: "🌳",
      description: "Participate in community tree planting initiatives to combat deforestation and climate change.",
      difficulty: "Beginner",
      duration: "2 hours",
      participants: 345,
      joined: true,
    },
    {
      id: 5,
      title: "Water Harvesting System",
      icon: "💧",
      description: "Design and build a rainwater harvesting system for sustainable water management.",
      difficulty: "Advanced",
      duration: "3 hours",
      participants: 123,
      joined: false,
    },
    {
      id: 6,
      title: "Community Garden Setup",
      icon: "🌱",
      description: "Create a community garden to grow organic vegetables and promote sustainable food production.",
      difficulty: "Intermediate",
      duration: "4 hours",
      participants: 567,
      joined: false,
    },
  ]);

  useEffect(() => {
    console.log("Projects component mounted");
  }, []);

  const toggleJoin = (id) => {
    setProjects(
      projects.map((project) =>
        project.id === id ? { ...project, joined: !project.joined } : project
      )
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "#4caf50";
      case "Intermediate":
        return "#ff9800";
      case "Advanced":
        return "#f44336";
      default:
        return "#2e7d32";
    }
  };

  const joinedProjects = projects.filter((p) => p.joined).length;

  return (
    <div className="container">
      <h1>🎯 Eco-Friendly Project Ideas</h1>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{ fontSize: "1.1rem", color: "#666" }}>
          Join projects and make a tangible difference in the environment
        </p>
        <div style={{
          background: "#e8f5e9",
          padding: "1rem",
          borderRadius: "8px",
          display: "inline-block",
          marginTop: "1rem",
          borderLeft: "4px solid #4caf50"
        }}>
          <p><strong>Your Progress:</strong> Joined {joinedProjects} out of {projects.length} projects</p>
        </div>
      </div>

      <div className="card-grid">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem" }}>
              <div style={{ fontSize: "2.5rem" }}>{project.icon}</div>
              <span
                style={{
                  background: getDifficultyColor(project.difficulty),
                  color: "white",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  textTransform: "uppercase"
                }}
              >
                {project.difficulty}
              </span>
            </div>

            <h3 style={{ marginBottom: "0.5rem" }}>{project.title}</h3>
            <p style={{ color: "#666", marginBottom: "1rem" }}>{project.description}</p>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.9rem",
              color: "#999",
              marginBottom: "1rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid #e0e0e0"
            }}>
              <span>⏱️ {project.duration}</span>
              <span>👥 {project.participants} participants</span>
            </div>

            <button
              className={project.joined ? "btn-secondary" : "btn-primary"}
              onClick={() => toggleJoin(project.id)}
              style={{ width: "100%" }}
            >
              {project.joined ? "✓ Joined" : "Join Project"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;