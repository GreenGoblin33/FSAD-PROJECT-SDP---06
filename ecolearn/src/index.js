import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// global error handler to display errors in the DOM
window.addEventListener("error", (e) => {
  console.error("Global error", e);
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `<div style="padding:2rem;color:red;"><h1>Runtime error</h1><pre>${e.message}</pre></div>`;
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);