import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";     
import "./theme.css";           // C
import "./global.css";          // CSS global

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
