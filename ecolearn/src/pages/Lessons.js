import React, { useState } from "react";

function Lessons({ lessons = [], isAdmin = false, onAddLesson }) {
  const published = lessons.filter((l) => l.status === "published");
  const [selected, setSelected] = useState(null);

  // admin form state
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
    onAddLesson && onAddLesson(lesson);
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
      <h1>Lessons</h1>

      {isAdmin && (
        <section className="new-lesson" style={{ marginBottom: "2rem" }}>
          <h2>Add new lesson</h2>
          <form onSubmit={handleLessonSubmit}>
            <div>
              <label>
                Title:
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </label>
            </div>
            <div>
              <label>
                Description:
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>
            </div>
            <div>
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
              <div>
                <textarea
                  placeholder="Add a text block"
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                />
                <button type="button" onClick={handleAddText}>
                  Add text
                </button>
              </div>
              <div>
                <label>
                  Add image/video:
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              <div>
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
                <ul>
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
      )}

      {published.length === 0 ? (
        <p>No lessons available.</p>
      ) : (
        <ul className="lesson-list">
          {published.map((l) => (
            <li key={l.id}>
              <button onClick={() => setSelected(l)}>{l.title}</button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div className="lesson-detail">
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          {selected.contents.map((item) => (
            <div key={item.id} style={{ marginBottom: "1em" }}>
              {item.type === "text" && <p>{item.value}</p>}
              {item.type === "image" && (
                <img
                  src={item.src}
                  alt={item.name || ""}
                  style={{ maxWidth: "100%" }}
                />
              )}
              {item.type === "video" && (
                <video src={item.src} controls style={{ maxWidth: "100%" }} />
              )}
              {item.type === "link" && (
                <div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.href}
                  </a>
                  <iframe
                    src={item.href}
                    title={item.href}
                    style={{ width: "100%", height: "300px", marginTop: "0.5em" }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Lessons;