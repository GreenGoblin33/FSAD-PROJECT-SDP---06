import React, { useState } from "react";

function AdminPanel({ lessons = [], onAddLesson }) {
  // lesson form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("draft");
  const [contents, setContents] = useState([]);
  const [textContent, setTextContent] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const handleAddText = () => {
    if (!textContent.trim()) return;
    setContents((prev) => [
      ...prev,
      { id: Date.now(), type: "text", value: textContent.trim() },
    ]);
    setTextContent("");
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result;
      const type = f.type.startsWith("image") ? "image" : "video";
      setContents((prev) => [
        ...prev,
        { id: Date.now(), type, src, name: f.name },
      ]);
    };
    reader.readAsDataURL(f);
    e.target.value = "";
  };

  const handleAddLink = () => {
    if (!linkUrl.trim()) return;
    setContents((prev) => [
      ...prev,
      { id: Date.now(), type: "link", href: linkUrl.trim() },
    ]);
    setLinkUrl("");
  };

  const handleLessonSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const lesson = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      contents,
      status,
    };
    onAddLesson(lesson);
    // reset form
    setTitle("");
    setDescription("");
    setStatus("draft");
    setContents([]);
    setTextContent("");
    setLinkUrl("");
  };

  return (
    <div className="container">
      <h2>Admin panel</h2>

      <section className="new-lesson" style={{ marginBottom: "2rem" }}>
        <h3>Add new lesson</h3>
        <form onSubmit={handleLessonSubmit}>
          <div className="form-group">
            <label>
              Title:
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              Description:
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              Status:
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>

          <div style={{ marginTop: "1em" }}>
            <h4>Lesson contents</h4>
            <div className="form-group">
              <textarea
                placeholder="Add a text block"
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
              />
              <button type="button" onClick={handleAddText}>
                Add text
              </button>
            </div>
            <div className="form-group">
              <label>
                Add image/video:
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Add external URL"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
              />
              <button type="button" onClick={handleAddLink}>
                Add link
              </button>
            </div>

            {contents.length > 0 && (
              <ul className="preview-list">
                {contents.map((item) => (
                  <li key={item.id}>
                    {item.type === "text" && <p>{item.value}</p>}
                    {item.type === "image" && (
                      <img
                        src={item.src}
                        alt={item.name || ""}
                        style={{ maxWidth: "120px" }}
                      />
                    )}
                    {item.type === "video" && (
                      <video
                        src={item.src}
                        controls
                        style={{ maxWidth: "120px" }}
                      />
                    )}
                    {item.type === "link" && (
                      <p>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.href}
                        </a>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="submit">Save lesson</button>
        </form>
      </section>

      <section className="existing-lessons">
        <h3>Existing lessons</h3>
        {lessons.length === 0 && <p>No lessons created yet.</p>}
        <ul>
          {lessons.map((l) => (
            <li key={l.id}>
              {l.title} – <em>{l.status}</em>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AdminPanel;
