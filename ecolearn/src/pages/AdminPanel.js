import React, { useEffect, useState } from "react";

function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem("ecolearn_lessons");
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: 1, title: "Renewable Energy 101", status: "Published", views: 1200, students: 45, difficulty: "Beginner", description: "Learn about solar, wind, and hydroelectric power" },
      { id: 2, title: "Waste Reduction Strategies", status: "Published", views: 890, students: 32, difficulty: "Intermediate", description: "Master recycling and waste management" },
      { id: 3, title: "Sustainable Agriculture", status: "Draft", views: 0, students: 0, difficulty: "Advanced", description: "Learn organic farming and permaculture" },
    ];
  });

  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@mail.com", role: "student", lessonsCompleted: 12, lastActive: "2 hours ago", points: 1250 },
    { id: 2, name: "Bob Smith", email: "bob@mail.com", role: "student", lessonsCompleted: 8, lastActive: "1 day ago", points: 980 },
    { id: 3, name: "Carol White", email: "carol@mail.com", role: "student", lessonsCompleted: 15, lastActive: "30 mins ago", points: 1580 },
    { id: 4, name: "David Brown", email: "david@mail.com", role: "student", lessonsCompleted: 5, lastActive: "3 days ago", points: 650 },
  ];

  const [newLesson, setNewLesson] = useState({
    title: "",
    description: "",
    difficulty: "Beginner",
    content: "",
    mediaType: "text",
    mediaFile: null,
    mediaUrl: ""
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("ecolearn_lessons", JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    console.log("AdminPanel component mounted");
  }, []);

  const handleAddLesson = (e) => {
    e.preventDefault();
    if (newLesson.title.trim() && newLesson.description.trim()) {
      const lesson = {
        id: lessons.length > 0 ? Math.max(...lessons.map(l => l.id)) + 1 : 1,
        title: newLesson.title,
        status: "Draft",
        views: 0,
        students: 0,
        description: newLesson.description,
        difficulty: newLesson.difficulty,
        mediaType: newLesson.mediaType,
        content: newLesson.description,
        mediaUrl: newLesson.mediaUrl || "https://via.placeholder.com/400x300?text=Lesson+Content"
      };
      setLessons([...lessons, lesson]);
      setNewLesson({ title: "", description: "", difficulty: "Beginner", content: "", mediaType: "text", mediaFile: null, mediaUrl: "" });
      setShowModal(true);
      setSuccessMessage(`✅ LESSON CREATED!\n\n"${lesson.title}" has been added as Draft.\nPublish to make it visible to students.`);
      setTimeout(() => {
        setShowModal(false);
        setSuccessMessage("");
      }, 4000);
    }
  };

  const removeLesson = (id) => {
    if (window.confirm("Are you sure you want to delete this lesson?")) {
      setLessons(lessons.filter((l) => l.id !== id));
      setSuccessMessage("Lesson removed successfully! ✓");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const publishLesson = (id) => {
    const lesson = lessons.find(l => l.id === id);
    setLessons(
      lessons.map((l) =>
        l.id === id ? { ...l, status: "Published", views: 150, students: 25 } : l
      )
    );
    setShowModal(true);
    setSuccessMessage(`🚀 LESSON PUBLISHED!\n\n"${lesson.title}" is now visible to students.`);
    setTimeout(() => {
      setShowModal(false);
      setSuccessMessage("");
    }, 3000);
  };

  const totalStudents = users.length;
  const totalPoints = users.reduce((sum, u) => sum + u.points, 0);
  const avgLessonsPerStudent = (lessons.reduce((sum, l) => sum + l.students, 0) / totalStudents).toFixed(1);

  return (
    <div className="container">
      {showModal && (
        <div style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          zIndex: 1000,
          textAlign: "center",
          maxWidth: "400px",
          animation: "slideInFromTop 0.4s ease"
        }}>
          <h2 style={{ color: "#2e7d32", fontSize: "1.8rem", marginBottom: "1rem" }}>{successMessage.split("\n")[0]}</h2>
          <p style={{ color: "#666", fontSize: "1rem", margin: "1rem 0", whiteSpace: "pre-line" }}>{successMessage}</p>
          <button
            onClick={() => {
              setShowModal(false);
              setSuccessMessage("");
            }}
            style={{
              background: "linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)",
              color: "white",
              padding: "0.8rem 2rem",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            ✓ Close
          </button>
        </div>
      )}
      {showModal && <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", zIndex: 999 }}></div>}
      
      <style>{`
        @keyframes slideInFromLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInFromTop {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInFromBottom {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      {/* Admin Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
          color: "white",
          padding: "2rem",
          borderRadius: "12px",
          marginBottom: "2rem",
          animation: "slideInFromTop 0.8s ease",
        }}
      >
        <h1 style={{ color: "white", marginTop: 0, fontSize: "2.5rem" }}>
          👨‍💼 Admin Control Panel
        </h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
          Manage lessons, track user progress, and upload educational content
        </p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div
          style={{
            background: "#4caf50",
            color: "white",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "1.5rem",
            animation: "slideInFromTop 0.4s ease",
            fontWeight: "bold",
          }}
        >
          {successMessage}
        </div>
      )}

      {/* Tab Navigation */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "2rem",
          borderBottom: "3px solid #e0e0e0",
          flexWrap: "wrap",
          animation: "slideInFromLeft 0.8s ease",
        }}
      >
        {["dashboard", "lessons", "users", "analytics"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "1rem 1.5rem",
              marginBottom: "1rem",
              background: activeTab === tab ? "linear-gradient(135deg, #2e7d32 0%, #388e3c 100%)" : "transparent",
              color: activeTab === tab ? "white" : "#666",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              borderRadius: "6px 6px 0 0",
              transition: "all 0.3s ease",
              textTransform: "uppercase",
              fontSize: "0.9rem",
            }}
            onMouseEnter={(e) =>
              (e.target.style.background = activeTab === tab ? e.target.style.background : "#f5f5f5")
            }
            onMouseLeave={(e) =>
              (e.target.style.background = activeTab === tab ? "linear-gradient(135deg, #2e7d32 0%, #388e3c 100%)" : "transparent")
            }
          >
            {tab === "dashboard" && "📊 Dashboard"}
            {tab === "lessons" && "📚 Lessons"}
            {tab === "users" && "👥 Users"}
            {tab === "analytics" && "📈 Analytics"}
          </button>
        ))}
      </div>

      {/* DASHBOARD TAB */}
      {activeTab === "dashboard" && (
        <div style={{ animation: "fadeIn 0.6s ease" }}>
          <h2 style={{ color: "#2e7d32", marginTop: 0 }}>📊 Platform Overview</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            <div
              className="card"
              style={{
                borderLeft: "5px solid #2e7d32",
                animation: "slideInFromLeft 0.5s ease",
              }}
            >
              <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#2e7d32" }}>
                {totalStudents}
              </div>
              <div style={{ color: "#666", fontWeight: "bold" }}>Total Students</div>
              <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.9rem", color: "#999" }}>
                Active learners on platform
              </p>
            </div>

            <div
              className="card"
              style={{
                borderLeft: "5px solid #ff9800",
                animation: "slideInFromLeft 0.6s ease",
              }}
            >
              <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#ff9800" }}>
                {lessons.length}
              </div>
              <div style={{ color: "#666", fontWeight: "bold" }}>Total Lessons</div>
              <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.9rem", color: "#999" }}>
                {lessons.filter((l) => l.status === "Published").length} published
              </p>
            </div>

            <div
              className="card"
              style={{
                borderLeft: "5px solid #1976d2",
                animation: "slideInFromLeft 0.7s ease",
              }}
            >
              <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#1976d2" }}>
                {avgLessonsPerStudent}
              </div>
              <div style={{ color: "#666", fontWeight: "bold" }}>Avg Lessons/Student</div>
              <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.9rem", color: "#999" }}>
                Average completion rate
              </p>
            </div>

            <div
              className="card"
              style={{
                borderLeft: "5px solid #4caf50",
                animation: "slideInFromLeft 0.8s ease",
              }}
            >
              <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#4caf50" }}>
                {totalPoints}
              </div>
              <div style={{ color: "#666", fontWeight: "bold" }}>Community Points</div>
              <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.9rem", color: "#999" }}>
                Total points earned by all
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card" style={{ animation: "slideInFromLeft 0.9s ease" }}>
            <h3 style={{ color: "#2e7d32", marginTop: 0 }}>🎯 Quick Statistics</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
              <div>
                <p style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>Lesson Status</p>
                <div style={{ marginBottom: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span>Published</span>
                    <strong>{lessons.filter((l) => l.status === "Published").length}</strong>
                  </div>
                  <div style={{ background: "#e0e0e0", borderRadius: "10px", height: "10px", overflow: "hidden" }}>
                    <div
                      style={{
                        background: "#4caf50",
                        height: "100%",
                        width: `${(lessons.filter((l) => l.status === "Published").length / lessons.length) * 100}%`,
                        animation: "slideInFromLeft 1s ease",
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span>Drafts</span>
                    <strong>{lessons.filter((l) => l.status === "Draft").length}</strong>
                  </div>
                  <div style={{ background: "#e0e0e0", borderRadius: "10px", height: "10px", overflow: "hidden" }}>
                    <div
                      style={{
                        background: "#ff9800",
                        height: "100%",
                        width: `${(lessons.filter((l) => l.status === "Draft").length / lessons.length) * 100}%`,
                        animation: "slideInFromLeft 1.1s ease",
                      }}
                    />
                  </div>
                </div>
              </div>
              <div>
                <p style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>Difficulty Breakdown</p>
                <div>
                  {["Beginner", "Intermediate", "Advanced"].map((level) => (
                    <div key={level} style={{ marginBottom: "0.8rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                        <span>{level}</span>
                        <strong>{lessons.filter((l) => l.difficulty === level).length}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LESSONS TAB */}
      {activeTab === "lessons" && (
        <div style={{ animation: "fadeIn 0.6s ease" }}>
          <h2 style={{ color: "#2e7d32", marginTop: 0 }}>📚 Manage Lessons</h2>

          {/* Add Lesson Form */}
          <div className="card" style={{ marginBottom: "2rem", animation: "slideInFromTop 0.8s ease" }}>
            <h3 style={{ color: "#2e7d32", marginTop: 0 }}>➕ Add New Lesson</h3>
            <form onSubmit={handleAddLesson}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div className="form-group">
                  <label>Lesson Title</label>
                  <input
                    type="text"
                    placeholder="e.g., Introduction to Solar Energy"
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                    style={{ transition: "all 0.3s ease" }}
                  />
                </div>

                <div className="form-group">
                  <label>Difficulty Level</label>
                  <select
                    value={newLesson.difficulty}
                    onChange={(e) => setNewLesson({ ...newLesson, difficulty: e.target.value })}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Enter lesson description..."
                  value={newLesson.description}
                  onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                  rows="4"
                  style={{ transition: "all 0.3s ease" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div className="form-group">
                  <label>Content Type</label>
                  <select
                    value={newLesson.mediaType}
                    onChange={(e) => setNewLesson({ ...newLesson, mediaType: e.target.value })}
                  >
                    <option value="text">📝 Text</option>
                    <option value="video">🎥 Video</option>
                    <option value="image">🖼️ Image</option>
                    <option value="pdf">📄 PDF</option>
                    <option value="interactive">⚡ Interactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Upload {newLesson.mediaType}</label>
                  <input
                    type="text"
                    placeholder="Paste image/video URL here"
                    value={newLesson.mediaUrl}
                    onChange={(e) => setNewLesson({ ...newLesson, mediaUrl: e.target.value })}
                    style={{ transition: "all 0.3s ease", width: "100%", padding: "0.5rem" }}
                  />
                  <small style={{ color: "#999", display: "block", marginTop: "0.5rem" }}>
                    💡 Example: https://example.com/image.jpg or https://example.com/video.mp4
                  </small>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: "100%",
                  padding: "1rem",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  animation: "slideInFromBottom 0.8s ease",
                }}
              >
                ✅ Create Lesson
              </button>
            </form>
          </div>

          {/* Lessons List */}
          <h3 style={{ color: "#2e7d32" }}>📋 Current Lessons</h3>
          <div style={{ display: "grid", gap: "1rem" }}>
            {lessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                className="card"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderLeft: "5px solid #ff9800",
                  animation: `slideInFromLeft ${0.6 + idx * 0.1}s ease`,
                }}
              >
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: "0 0 0.5rem 0", color: "#333" }}>
                    {lesson.id}. {lesson.title}
                  </h4>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", fontSize: "0.9rem", color: "#666" }}>
                    <span>
                      {lesson.status === "Published" ? "✅" : "📝"} {lesson.status}
                    </span>
                    <span>📊 {lesson.students} students</span>
                    <span>👁️ {lesson.views} views</span>
                    <span>
                      📚 {lesson.difficulty}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {lesson.status !== "Published" && (
                    <button
                      onClick={() => publishLesson(lesson.id)}
                      style={{
                        background: "#4caf50",
                        color: "white",
                        border: "none",
                        padding: "0.6rem 1rem",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    >
                      📤 Publish
                    </button>
                  )}
                  <button
                    onClick={() => removeLesson(lesson.id)}
                    style={{
                      background: "#f44336",
                      color: "white",
                      border: "none",
                      padding: "0.6rem 1rem",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "users" && (
        <div style={{ animation: "fadeIn 0.6s ease" }}>
          <h2 style={{ color: "#2e7d32", marginTop: 0 }}>👥 User Progress Tracking</h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "linear-gradient(135deg, #2e7d32 0%, #388e3c 100%)",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  <th style={{ padding: "1rem", textAlign: "left" }}>Name</th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "1rem", textAlign: "center" }}>Lessons Completed</th>
                  <th style={{ padding: "1rem", textAlign: "center" }}>Points</th>
                  <th style={{ padding: "1rem", textAlign: "center" }}>Last Active</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, idx) => (
                  <tr
                    key={user.id}
                    style={{
                      borderBottom: "1px solid #eee",
                      background: idx % 2 === 0 ? "#f9f9f9" : "white",
                      animation: `slideInFromLeft ${0.5 + idx * 0.1}s ease`,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f8f5")}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = idx % 2 === 0 ? "#f9f9f9" : "white")
                    }
                  >
                    <td style={{ padding: "1rem" }}>
                      <strong>{user.name}</strong>
                    </td>
                    <td style={{ padding: "1rem" }}>{user.email}</td>
                    <td
                      style={{
                        padding: "1rem",
                        textAlign: "center",
                        fontWeight: "bold",
                        color: "#2e7d32",
                      }}
                    >
                      {user.lessonsCompleted}
                    </td>
                    <td
                      style={{
                        padding: "1rem",
                        textAlign: "center",
                        fontWeight: "bold",
                        background: "#fff3e0",
                        color: "#ff9800",
                      }}
                    >
                      {user.points}
                    </td>
                    <td
                      style={{
                        padding: "1rem",
                        textAlign: "center",
                        color: "#999",
                        fontSize: "0.9rem",
                      }}
                    >
                      {user.lastActive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ANALYTICS TAB */}
      {activeTab === "analytics" && (
        <div style={{ animation: "fadeIn 0.6s ease" }}>
          <h2 style={{ color: "#2e7d32", marginTop: 0 }}>📈 Platform Analytics</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            <div className="card" style={{ animation: "slideInFromLeft 0.6s ease" }}>
              <h3 style={{ color: "#2e7d32", marginTop: 0 }}>📚 Lessons Popularity</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {lessons
                  .sort((a, b) => b.views - a.views)
                  .slice(0, 3)
                  .map((lesson) => (
                    <div key={lesson.id}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <span style={{ fontWeight: "bold", fontSize: "0.9rem" }}>
                          {lesson.title}
                        </span>
                        <span style={{ color: "#ff9800", fontWeight: "bold" }}>
                          {lesson.views} views
                        </span>
                      </div>
                      <div
                        style={{
                          background: "#e0e0e0",
                          borderRadius: "10px",
                          height: "8px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            background: "linear-gradient(90deg, #4caf50 0%, #66bb6a 100%)",
                            height: "100%",
                            width: `${(lesson.views / Math.max(...lessons.map((l) => l.views), 1)) * 100}%`,
                            animation: "slideInFromLeft 0.8s ease",
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="card" style={{ animation: "slideInFromLeft 0.7s ease" }}>
              <h3 style={{ color: "#2e7d32", marginTop: 0 }}>👥 Top Performers</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {users
                  .sort((a, b) => b.points - a.points)
                  .slice(0, 3)
                  .map((user, idx) => (
                    <div
                      key={user.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "0.75rem",
                        background: "#f5f5f5",
                        borderRadius: "6px",
                        animation: `slideInFromLeft ${0.7 + idx * 0.1}s ease`,
                      }}
                    >
                      <div style={{ fontWeight: "bold", fontSize: "0.9rem" }}>
                        {idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"} {user.name}
                      </div>
                      <div style={{ color: "#ff9800", fontWeight: "bold" }}>
                        {user.points} pts
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="card" style={{ animation: "slideInFromLeft 0.8s ease" }}>
              <h3 style={{ color: "#2e7d32", marginTop: 0 }}>🎯 Learning Path</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "0.3rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    <span>Beginner → Intermediate</span>
                    <strong>68%</strong>
                  </div>
                  <div style={{ background: "#e0e0e0", borderRadius: "10px", height: "10px", overflow: "hidden" }}>
                    <div
                      style={{
                        background: "linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)",
                        height: "100%",
                        width: "68%",
                        animation: "slideInFromLeft 0.9s ease",
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "0.3rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    <span>Intermediate → Advanced</span>
                    <strong>42%</strong>
                  </div>
                  <div style={{ background: "#e0e0e0", borderRadius: "10px", height: "10px", overflow: "hidden" }}>
                    <div
                      style={{
                        background: "linear-gradient(90deg, #ff9800 0%, #ffb74d 100%)",
                        height: "100%",
                        width: "42%",
                        animation: "slideInFromLeft 1s ease",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
