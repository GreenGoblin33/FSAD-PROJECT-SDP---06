import React, { useEffect, useState } from "react";

function Lessons() {
  const defaultLessons = [
    {
      id: 1,
      icon: "🌞",
      title: "Renewable Energy Basics",
      description: "Learn about solar, wind, and hydroelectric power",
      duration: "2 hours",
      level: "Beginner",
      expanded: false,
      content: "Renewable energy sources are energy resources that naturally regenerate. This lesson covers solar panels, wind turbines, and water power systems that help reduce carbon emissions."
    },
    {
      id: 2,
      icon: "♻️",
      title: "Waste Reduction Techniques",
      description: "Master recycling, composting, and waste management",
      duration: "1.5 hours",
      level: "Beginner",
      expanded: false,
      content: "Discover practical ways to reduce household waste through recycling programs, composting, and mindful consumption habits that minimize environmental impact."
    },
    {
      id: 3,
      icon: "💧",
      title: "Water Conservation",
      description: "Conserve water and protect aquatic ecosystems",
      duration: "2.5 hours",
      level: "Intermediate",
      expanded: false,
      content: "Learn water-saving techniques for homes, gardens, and businesses. Understand water cycles and the importance of preserving freshwater resources."
    },
    {
      id: 4,
      icon: "🌳",
      title: "Eco-Friendly Lifestyle",
      description: "Integrate sustainability into daily life",
      duration: "3 hours",
      level: "Beginner",
      expanded: false,
      content: "Transform your daily habits for environmental sustainability. From food choices to transportation, learn actionable steps towards a greener lifestyle."
    },
    {
      id: 5,
      icon: "🌛",
      title: "Climate Change Impact",
      description: "Understand global warming and solutions",
      duration: "2 hours",
      level: "Intermediate",
      expanded: false,
      content: "Explore the science of climate change and the role of carbon emissions. Discover individual and collective actions to mitigate climate impacts."
    },
    {
      id: 6,
      icon: "🌯",
      title: "Sustainable Agriculture",
      description: "Learn organic farming and permaculture",
      duration: "2.5 hours",
      level: "Advanced",
      expanded: false,
      content: "Understand sustainable farming practices including crop rotation, organic methods, and urban gardening that promote soil health and biodiversity."
    },
  ];

  const loadLessons = () => {
    const adminLessons = localStorage.getItem("ecolearn_lessons");
    if (adminLessons) {
      try {
        const parsedLessons = JSON.parse(adminLessons);
        const publishedAdmin = parsedLessons
          .filter(l => l.status === "Published")
          .map(l => ({
            id: l.id,
            icon: l.icon || "📚",
            title: l.title,
            description: l.description,
            duration: "2 hours",
            level: l.difficulty,
            expanded: false,
            content: l.content || l.description,
            mediaType: l.mediaType || "text",
            mediaUrl: l.mediaUrl || "https://via.placeholder.com/400x300?text=Lesson+Content"
          }));
        return publishedAdmin.length > 0 ? [...publishedAdmin, ...defaultLessons.filter(d => !publishedAdmin.find(p => p.id === d.id))] : defaultLessons;
      } catch (e) {
        return defaultLessons;
      }
    }
    return defaultLessons;
  };

  const [lessons, setLessons] = useState(loadLessons);
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      // Only add new lessons from admin, don't reset expanded states
      const newAdminLessons = localStorage.getItem("ecolearn_lessons");
      if (newAdminLessons) {
        try {
          const parsedLessons = JSON.parse(newAdminLessons);
          const publishedAdmin = parsedLessons
            .filter(l => l.status === "Published")
            .map(l => ({
              id: l.id,
              icon: l.icon || "📚",
              title: l.title,
              description: l.description,
              duration: "2 hours",
              level: l.difficulty,
              content: l.content || l.description
            }));
          
          setLessons((prevLessons) => {
            // Keep expanded states for existing lessons
            const newLessons = publishedAdmin.filter(newL => !prevLessons.find(p => p.id === newL.id));
            if (newLessons.length > 0) {
              // Add new lessons with expanded: false
              return [...prevLessons, ...newLessons.map(l => ({ ...l, expanded: false }))];
            }
            return prevLessons;
          });
        } catch (e) {
          console.error("Error loading lessons:", e);
        }
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const getLevelColor = (level) => {
    switch (level) {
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

  return (
    <div className="container">
      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "white",
            padding: "2.5rem",
            borderRadius: "16px",
            maxWidth: "600px",
            width: "90%",
            maxHeight: "80vh",
            overflowY: "auto",
            boxShadow: "0 10px 50px rgba(0,0,0,0.3)",
            animation: "slideInFromTop 0.4s ease"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1.5rem" }}>
              <div>
                <div style={{ fontSize: "3rem" }}>{selectedLesson.icon}</div>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                style={{
                  background: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                ✕
              </button>
            </div>

            <h2 style={{ color: "#2e7d32", marginBottom: "0.5rem" }}>{selectedLesson.title}</h2>
            
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
              <span style={{
                background: getLevelColor(selectedLesson.level),
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                fontSize: "0.9rem",
                fontWeight: "bold"
              }}>
                {selectedLesson.level}
              </span>
              <span style={{
                background: "#e8f5e9",
                color: "#2e7d32",
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                fontSize: "0.9rem",
                fontWeight: "bold"
              }}>
                ⏳ {selectedLesson.duration}
              </span>
            </div>

            {/* Media Display */}
            {selectedLesson.mediaUrl && (
              <div style={{
                background: "#f0f0f0",
                padding: "1rem",
                borderRadius: "12px",
                marginBottom: "1.5rem",
                textAlign: "center"
              }}>
                {selectedLesson.mediaType === "video" ? (
                  <video 
                    width="100%" 
                    height="300" 
                    controls 
                    style={{ borderRadius: "8px" }}
                  >
                    <source src={selectedLesson.mediaUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img 
                    src={selectedLesson.mediaUrl} 
                    alt={selectedLesson.title}
                    style={{ 
                      maxWidth: "100%", 
                      maxHeight: "400px", 
                      borderRadius: "8px",
                      border: "2px solid #e0e0e0"
                    }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x300?text=Media+Not+Available";
                    }}
                  />
                )}
              </div>
            )}

            {/* Lesson Content */}
            <div style={{
              background: "#f9f9f9",
              padding: "1.5rem",
              borderRadius: "12px",
              marginBottom: "1.5rem",
              borderLeft: "4px solid #4caf50"
            }}>
              <h3 style={{ marginTop: 0, color: "#2e7d32" }}>📚 Lesson Content</h3>
              <p style={{ lineHeight: "1.6", color: "#555", whiteSpace: "pre-wrap" }}>
                {selectedLesson.content}
              </p>
            </div>

            <div style={{
              background: "#e8f5e9",
              padding: "1rem",
              borderRadius: "12px",
              marginBottom: "1.5rem",
              border: "1px solid #c8e6c9"
            }}>
              <p style={{ margin: 0, color: "#2e7d32", fontWeight: "bold" }}>
                ✅ Start this lesson to begin learning and earn points!
              </p>
            </div>

            <button
              onClick={() => {
                alert(`🎓 You started "${selectedLesson.title}"!\n\nLesson content is being loaded. You'll earn points as you progress.`);
                setSelectedLesson(null);
              }}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)",
                color: "white",
                padding: "1rem",
                border: "none",
                borderRadius: "8px",
                fontSize: "1.1rem",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "transform 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            >
              🚀 START LEARNING
            </button>
          </div>
        </div>
      )}

      <h1>📑 Sustainable Living Lessons</h1>
      <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#666", marginBottom: "2rem" }}>
        Explore our comprehensive courses on sustainable living
      </p>

      <div style={{ display: "grid", gap: "1.5rem" }}>
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="card"
            style={{ cursor: "pointer", transition: "all 0.3s" }}
            onClick={() => {
              setLessons(
                lessons.map((l) =>
                  l.id === lesson.id ? { ...l, expanded: !l.expanded } : l
                )
              );
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div style={{ display: "flex", gap: "1rem", flex: 1 }}>
                <div style={{ fontSize: "2.5rem" }}>{lesson.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                    <h3 style={{ margin: 0 }}>{lesson.title}</h3>
                    <span
                      style={{
                        background: getLevelColor(lesson.level),
                        color: "white",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "20px",
                        fontSize: "0.75rem",
                        fontWeight: "bold",
                        textTransform: "uppercase"
                      }}
                    >
                      {lesson.level}
                    </span>
                  </div>
                  <p style={{ color: "#666", marginBottom: "0.5rem" }}>
                    {lesson.description}
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "#999" }}>
                    ⏳ {lesson.duration}
                  </p>
                </div>
              </div>
              <div style={{ fontSize: "1.5rem", color: "#2e7d32" }}>
                {lesson.expanded ? "▲" : "▼"}
              </div>
            </div>

            {lesson.expanded && (
              <div style={{
                marginTop: "1rem",
                paddingTop: "1rem",
                borderTop: "1px solid #e0e0e0",
                animation: "fadeInUp 0.3s ease"
              }}>
                <div style={{
                  background: "#f9f9f9",
                  padding: "1rem",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                  borderLeft: "4px solid #4caf50"
                }}>
                  <p style={{ color: "#555", lineHeight: "1.6", margin: "0.5rem 0", whiteSpace: "pre-wrap" }}>
                    {lesson.content}
                  </p>
                </div>
                <button 
                  className="btn-secondary btn-small"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLesson(lesson);
                  }}
                  style={{ 
                    marginTop: "1rem",
                    background: "linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)",
                    color: "white",
                    padding: "0.7rem 1.5rem",
                    fontWeight: "bold",
                    fontSize: "0.95rem"
                  }}
                >
                  ▶️ Start Lesson
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lessons;